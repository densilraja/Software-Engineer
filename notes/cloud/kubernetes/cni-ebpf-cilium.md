# CNI, NetworkPolicies & Cilium/eBPF

> **Level:** Advanced · CNI plugins wire pod IPs across nodes; NetworkPolicies act as pod firewalls; Cilium uses Linux eBPF to enforce both without slow iptables chains.

## In one line

CNI plugins wire pod IPs across nodes; NetworkPolicies act as pod firewalls; Cilium uses Linux eBPF to enforce both without slow iptables chains.

## Real-life analogy

By default, a Kubernetes cluster is an open hostel where every room door is unlocked. A **NetworkPolicy** puts a smart lock on the Payment room so only the Order room can knock.

## Why it exists

- **Without it:** Any compromised frontend pod can connect directly to your PostgreSQL or Payment pod across the cluster network.
- **With it:** Default-deny NetworkPolicies enforce zero-trust pod-to-pod traffic, and Cilium eBPF routes packets in the kernel at wire speed.

## How it works

Each numbered step below matches one move in the animation above.

1. **order-api** → **Cilium eBPF** (`TCP :5432`): order-api matches podSelector app=order-api.
2. **Cilium eBPF** → **postgres** (`forward`): eBPF forwards packet directly to postgres.
3. **promo-pod** → **Cilium eBPF** (`TCP :5432`): promo-pod tries to reach postgres — dropped at kernel level!

## Small example

```yaml
# Allow ONLY order-api pods to talk to postgres on port 5432
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata: { name: allow-orders-to-db, namespace: prod }
spec:
  podSelector:
    matchLabels: { app: postgres }
  policyTypes: [Ingress]
  ingress:
    - from:
        - podSelector:
            matchLabels: { app: order-api }
      ports:
        - protocol: TCP
          port: 5432
```

**Expected output:** Connections to `postgres:5432` from `order-api` succeed; connections from any other pod time out.

## Real project use

In a PCI/fintech cluster, a default-deny NetworkPolicy locks down the payments namespace so only the API gateway can call `payments-svc`, and Cilium Hubble visualizes every allowed/dropped flow live.

## Common mistakes

- Writing a NetworkPolicy without checking if your cluster's CNI actually enforces it (Flannel ignores NetworkPolicies; Calico and Cilium enforce them).
- Adding a default-deny egress policy and forgetting to allow UDP/TCP port 53 to `kube-dns`, breaking all DNS lookups!
- Assuming iptables scales linearly — at thousands of Services, O(n) iptables rules slow down; eBPF uses O(1) hash maps.

## Interview corner

<details><summary>What is a CNI plugin in Kubernetes?</summary>
Container Network Interface plugin (Calico, Cilium, AWS VPC CNI) responsible for assigning every pod its own IP and routing traffic between pods across nodes.
</details>

<details><summary>Why is Cilium (eBPF) faster than traditional kube-proxy iptables?</summary>
Traditional kube-proxy scans long sequential iptables lists (O(n)). Cilium runs verified eBPF programs directly in the Linux kernel using O(1) hash maps, plus adds L7 visibility (Hubble).
</details>

<details><summary>What breaks first if you apply a default-deny Egress NetworkPolicy?</summary>
DNS resolution — you must explicitly allow egress on port 53 (UDP/TCP) to CoreDNS.
</details>

## Quick revision

- **CNI plugin:** Assigns pod IPs and routes pod-to-pod traffic (AWS VPC CNI, Calico, Cilium).
- **Default open:** Without a NetworkPolicy, every pod in a cluster can reach every other pod.
- **NetworkPolicy:** Pod-level firewall rules matched by labels; requires a supporting CNI (Calico/Cilium).
- **Allow DNS:** Always allow UDP/TCP port 53 in default-deny egress policies so CoreDNS keeps working.
- **Cilium & eBPF:** Replaces O(n) iptables with O(1) in-kernel eBPF hash maps and L7 observability.
