# AKS and Container Registry

> **Level:** Advanced · Azure Kubernetes Service runs the control plane for you; Azure Container Registry stores your images.

## In one line

Push images to ACR, create an AKS cluster attached to that registry, then deploy with kubectl or Helm as on any Kubernetes.

## Real-life analogy

ACR is the warehouse of packed boxes (images), AKS is the delivery company with drivers (nodes) that Microsoft manages the head office (control plane) for.

## Why it exists

Running your own Kubernetes control plane is hard. AKS gives it free (you pay for nodes) and handles upgrades.

## How it works

- Node pools are VM Scale Sets. A system pool runs cluster add ons, user pools run your apps.
- `--attach-acr` gives the cluster's identity AcrPull on the registry, so no image pull secrets.
- Networking: Azure CNI (pods get VNet IPs) or kubenet / overlay.
- Ingress via Application Gateway Ingress Controller or ingress-nginx.
- Cluster autoscaler adds nodes; HPA adds pods.

## Small example

```bash
az acr create -g rg-demo -n acrshopdemo --sku Basic
az acr login -n acrshopdemo
docker tag shop-api:1.0 acrshopdemo.azurecr.io/shop-api:1.0
docker push acrshopdemo.azurecr.io/shop-api:1.0
az aks create -g rg-demo -n aks-shop --node-count 2 --node-vm-size Standard_B2s --attach-acr acrshopdemo --generate-ssh-keys
az aks get-credentials -g rg-demo -n aks-shop
kubectl create deployment shop --image=acrshopdemo.azurecr.io/shop-api:1.0
kubectl expose deployment shop --type=LoadBalancer --port=80 --target-port=8080
```

## Hands-on: more code and commands

```bash
kubectl get nodes -o wide
az aks nodepool add -g rg-demo --cluster-name aks-shop -n userpool --node-count 2
az aks update -g rg-demo -n aks-shop --enable-cluster-autoscaler --min-count 2 --max-count 5
az aks upgrade -g rg-demo -n aks-shop --kubernetes-version <ver>
az acr repository list -n acrshopdemo -o table
az aks stop -g rg-demo -n aks-shop     # save money in labs
```

## Real project use

Pipeline builds and pushes to ACR with a commit SHA tag, then Helm upgrades the release in AKS.

## Common mistakes

- ImagePullBackOff because ACR is not attached.
- Leaving a lab cluster running for a month.

## Interview corner

<details><summary>AKS vs EKS?</summary>

Both are managed Kubernetes. AKS has no control plane fee on the free tier and integrates with Entra ID and ACR. EKS charges for the control plane and integrates with IAM and ECR. kubectl work is the same.
</details>

## Quick revision

- ACR stores images, AKS runs them.
- --attach-acr for pulls, get-credentials for kubectl.
- Node pools are scale sets; cluster autoscaler plus HPA.
