# Load Testing with k6 & JMeter

> **Level:** Beginner · Simulate hundreds of real users hitting your API with k6 (JavaScript) or JMeter to find your breaking point before launch day.

## In one line

Simulate hundreds of real users hitting your API with k6 (JavaScript) or JMeter to find your breaking point before launch day.

## Real-life analogy

Before opening a new bridge, engineers drive 20 loaded trucks across it while measuring how much it bends (`stress test`) so it never cracks during Monday rush hour.

## Why it exists

- **Without it:** You only find out your checkout API breaks at 400 req/s when 2,000 real shoppers arrive during a flash sale.
- **With it:** A 20-line k6 script runs in staging (or CI) and fails automatically if p95 latency crosses 250 ms or errors cross 1%.

## How it works

Each numbered step below matches one move in the animation above.

1. **k6 Runner** → **Staging API** (`100 VUs`): Warm-up traffic: p95 sits at 45ms.
2. **Staging API** → **Staging DB** (`350 VUs (knee)`): DB CPU hits 85%; p95 jumps to 420ms.
3. **k6 Runner** → **Staging API** (`500 VUs (fail)`): k6 threshold p(95)<250 fails cleanly before launch.

## Small example

```javascript
// load-test.js  ->  run with: k6 run load-test.js
import http from 'k6/http';
import { check, sleep } from 'k6';
export const options = {
  stages: [{ duration: '1m', target: 100 }, { duration: '2m', target: 100 }, { duration: '30s', target: 0 }],
  thresholds: { http_req_duration: ['p(95)<250'], http_req_failed: ['rate<0.01'] }
};
export default function () {
  const res = http.get('https://staging.api.example.com/v1/menu');
  check(res, { 'status 200': (r) => r.status === 200 });
  sleep(1);
}
```

**Expected output:** `http_req_duration: p(95)=84ms ✓` and `http_req_failed: 0.00% ✓` — exits `0` when budgets pass, `99` if a threshold fails.

## Real project use

We run a 3-minute k6 smoke + ramp test against staging before every major sale, checking `POST /orders` with randomized user IDs so Redis cache hit rates stay realistic.

## Common mistakes

- Requesting the exact same `GET /products/1` ID 10,000 times — Redis returns 100% cache hits and hides real database bottlenecks!
- Forgetting `sleep()` (think time) or realistic payloads, accidentally creating a tiny DDoS instead of realistic user traffic.
- Testing against an empty database with 50 rows instead of production-sized tables.

## Interview corner

<details><summary>What is the difference between Load, Stress, Spike, and Soak testing?</summary>
Load = expected normal/peak traffic. Stress = ramp up until it breaks (find ceiling). Spike = sudden 10× jump (flash sale). Soak = steady load for hours (catches memory/connection leaks).
</details>

<details><summary>Why do many modern teams prefer k6 over JMeter?</summary>
k6 scripts are clean version-controlled JS files, use far less RAM (Go runtime), and integrate effortlessly into GitHub Actions with built-in pass/fail thresholds.
</details>

<details><summary>What is the 'saturation knee' on a load test graph?</summary>
The throughput point where latency suddenly shoots up exponentially because a resource (CPU, DB pool, disk I/O) hit ~80%+ utilization and queues started backing up.
</details>

## Quick revision

- **4 test types:** Load (normal peak), Stress (find ceiling), Spike (flash sale), Soak (hours for leaks).
- **k6 thresholds:** Assert `p(95)<250` and `rate<0.01` to fail CI on performance regressions.
- **Realistic data:** Randomize IDs and seed production-sized DB rows so caches don't fake results.
- **Saturation knee:** Latency climbs sharply once any bottleneck crosses ~80% utilization.
- **Monitor server too:** Always watch Grafana (CPU, DB pool, GC) alongside k6 output.
