# Production Backend Patterns

> **Level:** Beginner · Six everyday patterns that separate toy Spring Boot projects from production systems: multi-pod cron locks, presigned file uploads, webhooks, feature flags, multi-tenancy, and virtual threads.

## In one line

Six everyday patterns that separate toy Spring Boot projects from production systems: multi-pod cron locks, presigned file uploads, webhooks, feature flags, multi-tenancy, and virtual threads.

## Real-life analogy

Knowing how to cook dal-rice is great, but running a real restaurant also needs a token board (`ShedLock`), a direct supplier dock (`Presigned URL`), and a switchboard (`Feature Flags`).

## Why it exists

- **Without it:** Scheduled billing runs 5 times across 5 pods, 200 MB file uploads OOM your API, and unverified webhooks let attackers mark unpaid orders as PAID.
- **With it:** Your backend handles real-world traffic, files, third-party callbacks, and safe launches calmly.

## How it works

Each numbered step below matches one move in the animation above.

1. **Client** → **Spring API** (`request upload URL`): API checks feature flag and signs a 5-minute S3 URL.
2. **Client** → **S3 Direct** (`PUT 100MB direct`): File bypasses API RAM completely.
3. **Spring API** → **ShedLock** (`acquire cron lock`): Only 1 of 5 pods runs the nightly invoice job.

## Small example

```text
Production problem                    -> Pattern
-------------------------------------------------------------
@Scheduled runs on 5 pods at once     -> ShedLock / K8s CronJob
Large video/image uploads OOM server  -> S3 Presigned URLs
Razorpay/Stripe async payment callback-> HMAC-verified Webhooks
Ship code without turning it on yet   -> Feature Flags
100 SaaS companies in one app         -> Multi-Tenancy (RLS)
High blocking I/O concurrency         -> Java 21 Virtual Threads
```

**Expected output:** Quickly maps each production requirement to the simplest proven backend pattern.

## Real project use

Every one of these six patterns appears directly in real food-delivery, fintech, and B2B SaaS backends.

## Common mistakes

- Reinventing custom DB locking for cron jobs instead of using ShedLock or a Kubernetes CronJob.
- Streaming large uploads through Spring Boot RAM instead of letting clients upload straight to S3.
- Skipping HMAC verification on payment webhooks.

## Interview corner

<details><summary>Why does `@Scheduled` break the moment you scale from 1 pod to 3 pods?</summary>
Every pod runs its own scheduler clock, so the job fires 3 times simultaneously — sending 3 reminder emails or charging 3 times! Fix it with ShedLock or a K8s CronJob.
</details>

<details><summary>What is the biggest benefit of S3 Presigned URLs?</summary>
The client uploads gigabytes directly to S3 over HTTPS; your API server only signs a tiny URL in 2 milliseconds and never buffers file bytes in RAM.
</details>

<details><summary>Why decouple deployment from feature release using feature flags?</summary>
You can merge and deploy code safely during the day with the flag OFF, enable it for 5% of users, and flip it OFF in 1 second if errors spike — without rolling back the whole build.
</details>

## Quick revision

- **ShedLock:** Guarantees a `@Scheduled` job runs on only 1 pod across a multi-pod cluster.
- **Presigned URLs:** Browser uploads straight to S3 so API servers never buffer large files.
- **Webhooks:** Always verify HMAC signatures, check timestamps, and process idempotently.
- **Feature flags:** Decouple code deployment from user-visible release with instant kill switches.
- **Virtual Threads:** Handle high blocking I/O cleanly in plain Spring MVC without WebFlux complexity.
