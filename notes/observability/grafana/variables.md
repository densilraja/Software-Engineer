# Variables & Templating

> **Variables** add dropdowns at the top of a dashboard. Queries reference them (`$env`, `$service`, `$pod`), so one dashboard works for every environment and service instead of copying it 50 times.

## Variable types
| Type | Example |
|---|---|
| **Query** | `label_values(up{job="kubernetes-pods"}, namespace)` |
| **Custom** | `dev,stage,prod` |
| **Interval** | `1m,5m,15m` |
| **Data source** | Switch between Prometheus clusters |
| **Text box / constant** | Free text filter |
| Ad hoc filters | Add any label=value filter on the fly |

## Chained variables
```
cluster   = label_values(kube_pod_info, cluster)
namespace = label_values(kube_pod_info{cluster="$cluster"}, namespace)
service   = label_values(http_server_requests_seconds_count{namespace="$namespace"}, application)
pod       = label_values(kube_pod_info{namespace="$namespace", pod=~"$service.*"}, pod)
```
Changing cluster refreshes namespace options, and so on.

## Using them in queries
```promql
sum by (pod) (rate(http_server_requests_seconds_count{namespace="$namespace", application="$service", pod=~"$pod"}[$__rate_interval]))
```
- **Multi-value / Include All** → Grafana renders `pod=~"(a|b|c)"`, so use `=~`.
- **Repeat panels/rows** by a variable → one panel per selected service.
- Built-ins: `$__interval`, `$__rate_interval`, `$__range`, `$__from/$__to`.

## URLs
Variables appear in the URL (`?var-namespace=shop&var-service=orders`), so alerts and runbooks can link to the exact view.

## Interview questions
<details><summary>Why use template variables?</summary>To reuse one dashboard across environments, services and instances, reduce duplication, and let users drill down by selecting values.</details>
<details><summary>Why =~ with multi-value variables?</summary>Selecting several values produces a regex alternation like (a|b), which requires the regex matcher.</details>

## Quick recap
Query variables from label_values, chain them, use =~ for multi-select, repeat panels, share via URL.
