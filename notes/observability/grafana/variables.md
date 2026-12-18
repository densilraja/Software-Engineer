# Variables & Templating

> **Level:** Intermediate · Variables add dropdowns at the top of a dashboard.

## In one line

Variables add dropdowns at the top of a dashboard.

## Real-life analogy

Think of it like a printed birthday card template with blank lines for Name and Age: you reuse the same card and only swap the values per person.

## Why it exists

- **Without it:** Without **Variables & Templating**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Variables add dropdowns at the top of a dashboard.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

1. **$namespace** → **Prometheus** (`label_values(kube_pod_info, namespace)`): Options are loaded from metric labels.
2. **$service** → **Prometheus** (`…{namespace="$namespace"}`): Service options depend on the chosen namespace (chained).
3. **$pod** → **Prometheus** (`pods of $service`): Multi-value 'All' becomes a regex.
4. **$pod** → **Panels** (`pod=~"$pod"`): Panels substitute the selections into their queries.
5. **Panels** → **URL** (`state in URL`): Share or link from alerts to the exact view.

## Small example

```promql
// Minimal example: Variables & Templating
sum by (pod) (rate(http_server_requests_seconds_count{namespace="$namespace", application="$service", pod=~"$pod"}[$__rate_interval]))
```

**Expected output:** Runs cleanly and confirms the expected behaviour for Variables & Templating.

## Hands-on: more code and commands

### Chained variables

```
cluster   = label_values(kube_pod_info, cluster)
namespace = label_values(kube_pod_info{cluster="$cluster"}, namespace)
service   = label_values(http_server_requests_seconds_count{namespace="$namespace"}, application)
pod       = label_values(kube_pod_info{namespace="$namespace", pod=~"$service.*"}, pod)
```
Changing cluster refreshes namespace options, and so on.

## Real project use

Every **on-call engineer's war room** keeps Grafana open to watch live checkout health, latency, and error budgets.

## Common mistakes

- Skipping the basics of **Variables & Templating** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Variables & Templating** locally.
- Copying a snippet from the internet without checking how **Variables & Templating** behaves under real production load.

## Interview corner

<details><summary>Why use template variables?</summary>
To reuse one dashboard across environments, services and instances, reduce duplication, and let users drill down by selecting values.
</details>

<details><summary>Why =~ with multi-value variables?</summary>
Selecting several values produces a regex alternation like (a|b), which requires the regex matcher.
</details>

<details><summary>Explain Variables & Templating in simple words.</summary>
Variables add dropdowns at the top of a dashboard. Think of it like this: Think of it like a printed birthday card template with blank lines for Name and Age: you reuse the same card and only swap the values per person.
</details>

## Quick revision

- **What it is:** Variables add dropdowns at the top of a dashboard.
- **Multi-value / Include All** → Grafana renders `pod=~"(a|b|c)"`, so use `=~`.
- **Repeat panels/rows** by a variable → one panel per selected service.
- Built-ins: `$__interval`, `$__rate_interval`, `$__range`, `$__from/$__to`.
- **Watch out:** Skipping the basics of Variables & Templating and jumping straight into advanced tuning before measuring.

<details><summary>Quick comparison table (extra reference)</summary>

| Type | Example |
|---|---|
| **Query** | `label_values(up{job="kubernetes-pods"}, namespace)` |
| **Custom** | `dev,stage,prod` |
| **Interval** | `1m,5m,15m` |
| **Data source** | Switch between Prometheus clusters |
| **Text box / constant** | Free text filter |
| Ad hoc filters | Add any label=value filter on the fly |

</details>
