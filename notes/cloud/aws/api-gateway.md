# API Gateway

> **Level:** Intermediate · Amazon API Gateway is a managed front door for APIs.

## In one line

Amazon API Gateway is a managed front door for APIs.

## Real-life analogy

Think of it like a gated apartment colony with a public lobby (public subnet) for visitors, private flats behind a second gate, and a security guard checking every entry.

## Why it exists

- **Without it:** Without **API Gateway**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Amazon API Gateway is a managed front door for APIs.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Happy path**

1. **Cognito** → **Mobile app** (`id/access token`): The user signs in and receives a JWT.
2. **Mobile app** → **API Gateway** (`POST /orders`): The token goes in the Authorization header.
3. **API Gateway** → **JWT authorizer** (`verify signature & claims`): The JWT authorizer checks issuer, audience, expiry and scopes; no code needed.
4. **API Gateway** → **Throttling** (`token available?`): Rate and burst limits are checked per route/stage.
5. **API Gateway** → **Lambda** (`proxy event`): The whole request becomes a JSON event.
6. **Lambda** → **DynamoDB** (`PutItem`): Business logic runs.
7. **API Gateway** → **Mobile app** (`201 Created`): The response passes back through the gateway.

**Rejected**

8. **Mobile app** → **API Gateway** (`POST with expired JWT`): The token expired an hour ago.
9. **JWT authorizer** → **API Gateway** (`invalid`): The authorizer rejects it.
10. **API Gateway** → **Mobile app** (`401 Unauthorized`): Lambda is never invoked; you don't pay for it.
11. **Mobile app** → **API Gateway** (`500 req/s from a script`): A buggy client floods the API.
12. **Throttling** → **API Gateway** (`bucket empty`): Requests beyond rate + burst are refused.
13. **API Gateway** → **Mobile app** (`429 Too Many Requests`): The backend and database stay protected.

## Small example

```bash
API=$(aws apigatewayv2 create-api --name orders-api --protocol-type HTTP \
  --target arn:aws:lambda:ap-south-1:123456789012:function:orders-api \
  --query ApiId --output text)                # quick create: default route + stage + integration

aws lambda add-permission --function-name orders-api --statement-id apigw \
  --action lambda:InvokeFunction --principal apigateway.amazonaws.com \
  --source-arn "arn:aws:execute-api:ap-south-1:123456789012:$API/*"

aws apigatewayv2 get-api --api-id $API --query ApiEndpoint --output text
curl https://$API.execute-api.ap-south-1.amazonaws.com/orders/1001
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Hands-on: more code and commands

### Request pipeline

```text
client → custom domain (ACM cert) → stage (prod)
      → authorizer (JWT / Lambda)  → throttling (rate + burst)
      → validation & mapping       → integration (Lambda / HTTP / AWS service)
      ← response mapping           ← backend
```

### Example (SAM)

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

## Real project use

When deploying a **real startup or enterprise backend** to the cloud, this is one of the core building blocks in your AWS account.

## Common mistakes

- Skipping the basics of **API Gateway** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **API Gateway** locally.
- Copying a snippet from the internet without checking how **API Gateway** behaves under real production load.

## Interview corner

<details><summary>HTTP API vs REST API?</summary>
HTTP API is cheaper and faster with JWT auth; REST API adds API keys/usage plans, request validation, caching, WAF and private endpoints.
</details>

<details><summary>How does API Gateway protect the backend?</summary>
Authentication at the edge, throttling and quotas, request validation, WAF, and only forwarding valid traffic.
</details>

<details><summary>What does a Lambda authorizer return?</summary>
An IAM policy (allow/deny) plus optional context, which API Gateway can cache for a TTL keyed by the token.
</details>

## Quick revision

- **What it is:** Amazon API Gateway is a managed front door for APIs.
- Managed API front door: auth, throttling, routing, stages.
- HTTP API for most cases, REST API for keys/plans/transforms, WebSocket for real-time.
- Integrates with Lambda, HTTP, VPC Link and AWS services.
- Token-bucket based: **rate** (steady req/s) and **burst** (bucket size).

<details><summary>Quick comparison table (extra reference)</summary>

| | HTTP API | REST API | WebSocket API |
|---|---|---|---|
| Cost / latency | Cheapest, fastest | Higher | Per message + connection minute |
| Auth | JWT (Cognito/OIDC), IAM, Lambda authorizer | + API keys, usage plans, Cognito, resource policies | IAM, Lambda authorizer |
| Extras | Simple proxy | Request validation, transformations, caching, WAF, private APIs | Persistent bi-directional connections |
| Use | Most new Lambda/HTTP APIs | Public APIs with plans/quotas | Chat, live dashboards |

</details>
