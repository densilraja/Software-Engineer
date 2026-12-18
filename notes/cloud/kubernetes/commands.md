# kubectl Commands Cheat Sheet

> Everyday `kubectl` and `helm` commands, grouped by task. Tip: `alias k=kubectl` and enable shell completion (`source <(kubectl completion bash)`).

## Context & config
```bash
kubectl config get-contexts
kubectl config use-context prod-cluster
kubectl config set-context --current --namespace=shop       # default namespace
aws eks update-kubeconfig --name shop --region ap-south-1   # EKS credentials
kubectl cluster-info
kubectl version
kubectl api-resources | grep -i ingress
kubectl explain deployment.spec.strategy                    # built-in field docs
```

## Look around
```bash
kubectl get nodes -o wide
kubectl get pods -n shop -o wide
kubectl get pods -A                                # all namespaces
kubectl get deploy,svc,ingress,cm,secret -n shop
kubectl get pods -l app=orders --show-labels
kubectl get pods -w                                # watch
kubectl get pod orders-7d9f8-x2k4p -o yaml
kubectl get pods -o jsonpath='{.items[*].status.podIP}'
kubectl get events --sort-by=.lastTimestamp -n shop
kubectl describe pod orders-7d9f8-x2k4p            # events: scheduling, probes, OOMKilled
kubectl top nodes && kubectl top pods -n shop      # needs metrics-server
```

## Create & change
```bash
kubectl apply -f k8s/                              # declarative (preferred)
kubectl apply -k overlays/prod                     # kustomize
kubectl diff -f k8s/                               # what would change
kubectl delete -f k8s/orders.yaml
kubectl create deployment web --image=nginx:1.27 --replicas=2 --dry-run=client -o yaml > web.yaml   # generate YAML
kubectl create configmap orders-config --from-file=application.yaml
kubectl create secret generic orders-db --from-literal=DB_PASSWORD=s3cr3t
kubectl edit deploy orders                         # live edit (avoid in GitOps)
kubectl label pod orders-x tier=backend
kubectl annotate deploy orders kubernetes.io/change-cause="v1.5.0"
```

## Deployments & rollouts
```bash
kubectl set image deploy/orders app=ghcr.io/acme/orders:1.5.0
kubectl rollout status deploy/orders
kubectl rollout history deploy/orders
kubectl rollout undo deploy/orders [--to-revision=3]
kubectl rollout restart deploy/orders              # recreate pods (e.g. after secret change)
kubectl rollout pause|resume deploy/orders
kubectl scale deploy/orders --replicas=5
kubectl autoscale deploy/orders --min=3 --max=10 --cpu-percent=70
```

## Debug
```bash
kubectl logs orders-x                              # current container logs
kubectl logs orders-x -c app --previous            # logs of the crashed instance
kubectl logs -f -l app=orders --max-log-requests=10 --tail=50
kubectl exec -it orders-x -- sh
kubectl exec orders-x -- env | grep SPRING
kubectl port-forward svc/orders 8080:80            # localhost:8080 → service
kubectl port-forward pod/postgres-0 5432:5432
kubectl debug -it orders-x --image=busybox:1.36 --target=app    # ephemeral debug container
kubectl run tmp --rm -it --image=curlimages/curl -- sh          # test from inside the cluster
  curl http://orders.shop.svc.cluster.local/actuator/health
kubectl cp orders-x:/tmp/heap.hprof ./heap.hprof
kubectl auth can-i list secrets --as=system:serviceaccount:shop:orders -n shop
```

## Nodes & maintenance
```bash
kubectl cordon node-1                  # no new pods
kubectl drain node-1 --ignore-daemonsets --delete-emptydir-data
kubectl uncordon node-1
kubectl taint nodes node-1 dedicated=db:NoSchedule
```

## Helm
```bash
helm repo add bitnami https://charts.bitnami.com/bitnami && helm repo update
helm search repo postgresql
helm install pg bitnami/postgresql -n shop --create-namespace -f values.yaml
helm upgrade --install orders ./charts/orders -n shop -f values-prod.yaml --set image.tag=1.5.0 --atomic
helm list -n shop
helm history orders -n shop
helm rollback orders 3 -n shop
helm get values orders -n shop
helm template ./charts/orders -f values-prod.yaml | less
helm uninstall orders -n shop
```

## Interview questions
<details><summary>A pod is CrashLoopBackOff. What do you run?</summary>kubectl describe pod (events, exit code, OOMKilled, probe failures), kubectl logs --previous for the crashed container, check config/secrets with kubectl get cm/secret, then exec or debug if it stays up long enough.</details>
<details><summary>How do you access a ClusterIP service from your laptop?</summary>kubectl port-forward svc/name localPort:servicePort.</details>

## Quick recap
get/describe/logs/exec to look; apply/diff for changes; rollout status/undo for deploys; port-forward and debug for troubleshooting; helm upgrade --install for packages.
