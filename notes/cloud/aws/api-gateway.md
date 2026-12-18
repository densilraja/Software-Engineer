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

## Hands-on: HTTP API in front of Lambda
**Console steps**
1. API Gateway → **Create API** → **HTTP API** → Build.
2. Integrations → *Lambda* → choose `orders-api` function.
3. Routes: `GET /orders/{id}`, `POST /orders` → same integration.
4. Stage `$default` with auto-deploy → Create → copy the **Invoke URL**.
5. Authorization → attach a **JWT authorizer** (issuer = Cognito user pool / Auth0, audience = client id).
6. Throttling: Stage → *Edit* → rate 100 req/s, burst 200. CORS: allow your web origin.
7. Custom domain `api.example.com` + ACM cert → API mapping → Route 53 alias.

**AWS CLI**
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
REST API (v1) is created with `aws apigateway create-rest-api`. Use it when you need usage plans/API keys, request validation or WAF on the API.

## Interview questions
<details><summary>HTTP API vs REST API?</summary>HTTP API is cheaper and faster with JWT auth; REST API adds API keys/usage plans, request validation, caching, WAF and private endpoints.</details>
<details><summary>How does API Gateway protect the backend?</summary>Authentication at the edge, throttling and quotas, request validation, WAF, and only forwarding valid traffic.</details>
<details><summary>What does a Lambda authorizer return?</summary>An IAM policy (allow/deny) plus optional context, which API Gateway can cache for a TTL keyed by the token.</details>

## Quick recap
- Managed API front door: auth, throttling, routing, stages.
- HTTP API for most cases, REST API for keys/plans/transforms, WebSocket for real-time.
- Integrates with Lambda, HTTP, VPC Link and AWS services.
