# Cluster Setup: kubeadm, minikube, kind

> **Level:** Advanced · Build a one control plane, two worker cluster on Ubuntu with kubeadm, or spin up a local cluster in a minute.

## In one line

kubeadm bootstraps a real cluster on your own servers (container runtime, kubelet, control plane, a CNI plugin, then join workers); minikube and kind give you a throwaway cluster on one machine.

## Real-life analogy

kubeadm is building a real office: foundations, wiring, then hiring staff. minikube and kind are a model office on your desk for practice.

## Why it exists

Managed clusters (EKS, AKS) hide the control plane. Building one by hand teaches what each part does, and it is a common lab and interview task.

## How it works

Every node (control plane and workers), Ubuntu 24.04, 2 vCPU and 2 GB RAM or more:

```bash
sudo swapoff -a && sudo sed -i '/ swap / s/^/#/' /etc/fstab
printf "overlay\nbr_netfilter\n" | sudo tee /etc/modules-load.d/k8s.conf
sudo modprobe overlay && sudo modprobe br_netfilter
printf "net.bridge.bridge-nf-call-iptables=1\nnet.bridge.bridge-nf-call-ip6tables=1\nnet.ipv4.ip_forward=1\n" \
  | sudo tee /etc/sysctl.d/k8s.conf && sudo sysctl --system
sudo apt update && sudo apt install -y containerd apt-transport-https ca-certificates curl gpg
sudo mkdir -p /etc/containerd && containerd config default | sudo tee /etc/containerd/config.toml
sudo sed -i 's/SystemdCgroup = false/SystemdCgroup = true/' /etc/containerd/config.toml
sudo systemctl restart containerd
K8S=v1.3X    # pick the current minor from kubernetes.io
curl -fsSL https://pkgs.k8s.io/core:/stable:/$K8S/deb/Release.key | sudo gpg --dearmor -o /etc/apt/keyrings/kubernetes-apt-keyring.gpg
echo "deb [signed-by=/etc/apt/keyrings/kubernetes-apt-keyring.gpg] https://pkgs.k8s.io/core:/stable:/$K8S/deb/ /" \
  | sudo tee /etc/apt/sources.list.d/kubernetes.list
sudo apt update && sudo apt install -y kubelet kubeadm kubectl
sudo apt-mark hold kubelet kubeadm kubectl
```

Control plane only:

```bash
sudo kubeadm init --pod-network-cidr=192.168.0.0/16
mkdir -p $HOME/.kube && sudo cp /etc/kubernetes/admin.conf $HOME/.kube/config && sudo chown $(id -u):$(id -g) $HOME/.kube/config
kubectl apply -f <Calico or Flannel manifest URL from its docs>
kubeadm token create --print-join-command
```

Each worker: run the printed `sudo kubeadm join 10.0.1.10:6443 --token ... --discovery-token-ca-cert-hash sha256:...`.

Ports in the security group: 6443 (API), 2379 to 2380 (etcd), 10250 (kubelet), 10257 and 10259 (controller and scheduler, local), 30000 to 32767 (NodePorts), plus your CNI's ports.

## Small example

```bash
kubectl get nodes -o wide        # all Ready after the CNI is up
kubectl create deployment web --image=nginx --replicas=3
kubectl expose deployment web --type=NodePort --port=80
kubectl get svc web              # open http://<any-node-ip>:<nodeport>
```

## Hands-on: more code and commands

```bash
# minikube: one node in a VM or container
minikube start --driver=docker --cpus=2 --memory=4096
minikube dashboard
minikube service web --url
# kind: clusters as Docker containers, great in CI
cat > kind.yaml <<'EOF2'
kind: Cluster
apiVersion: kind.x-k8s.io/v1alpha4
nodes: [{ role: control-plane }, { role: worker }, { role: worker }]
EOF2
kind create cluster --name lab --config kind.yaml
kind delete cluster --name lab
# kubeadm housekeeping
sudo kubeadm reset -f
kubeadm certs check-expiration
```

## Real project use

- kind in GitHub Actions to test Helm charts.
- kubeadm for on premise clusters, or to understand EKS when debugging it.

## Common mistakes

- Swap still on, kubelet will not start.
- Forgetting `SystemdCgroup = true`, pods restart in loops.
- No CNI installed: nodes stay NotReady and CoreDNS stays Pending.
- Pod CIDR overlapping the VPC range.

## Interview corner

<details><summary>What does kubeadm init actually do?</summary>

Runs preflight checks, creates certificates, writes kubeconfig files, starts the API server, controller manager, scheduler and etcd as static pods from /etc/kubernetes/manifests, uploads config, adds CoreDNS and kube-proxy, and prints a join token.
</details>

<details><summary>Why are nodes NotReady right after init?</summary>

No pod network yet. The kubelet reports NotReady until a CNI plugin like Calico or Flannel is installed.
</details>

## Quick revision

- All nodes: swap off, modules, sysctl, containerd with systemd cgroup, kubelet kubeadm kubectl held.
- Control plane: kubeadm init, kubeconfig, CNI, join command.
- minikube and kind for local labs.
