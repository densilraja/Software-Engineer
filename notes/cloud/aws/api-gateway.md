# API Gateway

> **Amazon API Gateway** is a managed front door for APIs. It handles routing, authentication, throttling, request validation, caching and stages, then forwards to Lambda, HTTP backends or AWS services.

## API types
| | HTTP API | REST API | WebSocket API |
|---|---|---|---|
| Cost / latency | Cheapest, fastest | Higher | Per message + connection minute |
| Auth | JWT (Cognito/OIDC), IAM, Lambda authorizer | + API keys, usage plans, Cognito, resource policies | IAM, Lambda authorizer |
| Extras | Simple proxy | Request validation, transformations, caching, WAF, private APIs | Persistent bi-directional connections |
| Use | Most new Lambda/HTTP APIs | Public APIs with plans/quotas | Chat, live dashboards |

## Request pipeline
```text
client → custom domain (ACM cert) → stage (prod)
      → authorizer (JWT / Lambda)  → throttling (rate + burst)
      → validation & mapping       → integration (Lambda / HTTP / AWS service)
      ← response mapping           ← backend
```

## Throttling
- Token-bucket based: **rate** (steady req/s) and **burst** (bucket size).
- Account-level default (10,000 rps, 5,000 burst), stage/route limits and **usage plans per API key** for customers.
- Over the limit → `429 Too Many Requests`.

## Integrations
| Integration | Example |
|---|---|
| Lambda proxy | Whole request passed as JSON event to a function |
| HTTP proxy | Forward to an ALB or external service |
| VPC Link | Reach private ALB/NLB in your VPC |
| AWS service | Put straight into SQS / DynamoDB without code |

## Example (SAM)
```yaml
Resources:
  OrdersApi:
    Type: AWS::Serverless::HttpApi
    Properties:
      Auth:
        DefaultAuthorizer: Cognito
        Authorizers:
          Cognito: { IdentitySource: $request.header.Authorization, JwtConfiguration: { issuer: !Sub https://cognito-idp.${AWS::Region}.amazonaws.com/${UserPool}, audience: [!Ref AppClient] } }
  CreateOrder:
    Type: AWS::Serverless::Function
    Properties:
      Handler: com.acme.CreateOrder::handleRequest
      Runtime: java21
      Events:
        Api: { Type: HttpApi, Properties: { ApiId: !Ref OrdersApi, Path: /orders, Method: POST } }
```

## Real-world view
A serverless backend: Cognito login → JWT → HTTP API → Lambda → DynamoDB. Partners get REST API keys with usage plans (1,000 req/day). Stages `dev`/`prod`, CloudWatch access logs and alarms on 5XX.

## Interview questions
<details><summary>HTTP API vs REST API?</summary>HTTP API is cheaper and faster with JWT auth; REST API adds API keys/usage plans, request validation, caching, WAF and private endpoints.</details>
<details><summary>How does API Gateway protect the backend?</summary>Authentication at the edge, throttling and quotas, request validation, WAF, and only forwarding valid traffic.</details>
<details><summary>What does a Lambda authorizer return?</summary>An IAM policy (allow/deny) plus optional context, which API Gateway can cache for a TTL keyed by the token.</details>

## Quick recap
- Managed API front door: auth, throttling, routing, stages.
- HTTP API for most cases, REST API for keys/plans/transforms, WebSocket for real-time.
- Integrates with Lambda, HTTP, VPC Link and AWS services.
