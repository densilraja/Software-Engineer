# Project 8: Spring Boot on a kubeadm Cluster

> **Level:** Advanced · Deploy the containerised app to a self built Kubernetes cluster with three replicas and MySQL.

## In one line

Build a kubeadm cluster, push the app image to a registry, then apply a Secret, a MySQL StatefulSet, an app Deployment with probes, and a NodePort Service; Jenkins updates the image tag for each release.

## Real-life analogy

Kubernetes is a building manager: you say "I always want three cooks on duty", and it hires, replaces and moves them around without you asking.

## Why it exists

Self healing, rolling updates and scaling without writing that logic yourself.

## How it works

1. Cluster: one control plane and two workers (Kubernetes, Cluster Setup).
2. Push `example/webapp:1.0` to Docker Hub or your registry.
3. Manifests:

```yaml
apiVersion: apps/v1
kind: Deployment
metadata: { name: webapp }
spec:
  replicas: 3
  selector: { matchLabels: { app: webapp } }
  template:
    metadata: { labels: { app: webapp } }
    spec:
      containers:
        - name: webapp
          image: example/webapp:1.0
          ports: [{ containerPort: 8080 }]
          envFrom: [{ secretRef: { name: db-secret } }]
          readinessProbe: { httpGet: { path: /actuator/health/readiness, port: 8080 } }
          livenessProbe: { httpGet: { path: /actuator/health/liveness, port: 8080 }, initialDelaySeconds: 30 }
          resources: { requests: { cpu: 250m, memory: 512Mi }, limits: { memory: 768Mi } }
---
apiVersion: v1
kind: Service
metadata: { name: webapp }
spec:
  type: NodePort
  selector: { app: webapp }
  ports: [{ port: 80, targetPort: 8080, nodePort: 30080 }]
```

4. MySQL: a StatefulSet with a PersistentVolumeClaim (or use RDS and skip it). On bare kubeadm you need a storage class, for example local-path-provisioner.
5. Secret: `kubectl create secret generic db-secret --from-literal=SPRING_DATASOURCE_URL=jdbc:mysql://mysql:3306/appdb --from-literal=SPRING_DATASOURCE_USERNAME=app --from-literal=SPRING_DATASOURCE_PASSWORD=...`

## Small example

```bash
kubectl apply -f k8s/
kubectl get pods -l app=webapp -w
curl http://<any-node-ip>:30080/actuator/health
```

## Hands-on: more code and commands

```bash
kubectl set image deployment/webapp webapp=example/webapp:1.1
kubectl rollout status deployment/webapp
kubectl rollout undo deployment/webapp
kubectl scale deployment webapp --replicas=5
kubectl delete pod -l app=webapp --wait=false     # watch them come back
```

Jenkins: build and push `example/webapp:$BUILD_NUMBER`, then `kubectl set image ...` using a kubeconfig stored as a secret file credential.

## Real project use

Add an Ingress controller instead of NodePort, HPA for scaling, and Helm or Argo CD instead of raw kubectl.

## Common mistakes

- Pods Pending: no storage class for the MySQL PVC, or not enough CPU requested.
- CrashLoopBackOff because the DB is not ready yet; readiness probes and retries fix it.
- Forgetting to open 30080 in the node security group.

## Interview corner

<details><summary>How does a rolling update avoid downtime?</summary>

The Deployment creates new pods with the new image, waits for their readiness probes to pass, then removes old pods a few at a time, keeping enough ready pods behind the Service throughout.
</details>

## Quick revision

- Deployment (replicas, probes, resources) + Service + Secret.
- StatefulSet with PVC for MySQL, or RDS.
- set image, rollout status, rollout undo.
