# Burp Suite Basics

> **Level:** Intermediate · The standard tool for testing web app security by sitting between your browser and the app.

## In one line

Burp Suite is an intercepting proxy: your browser sends traffic through it, so you can see, change and replay every request to find security holes in apps you are allowed to test.

## Real-life analogy

A customs officer at the border who opens every parcel, reads it, can change the contents, and send it on, so you see what the app really accepts.

## Why it exists

The browser UI hides what really goes over the wire. Many bugs (broken access control, injection, weak sessions) only show when you change a request by hand.

Only test apps you own or have written permission to test. Testing other systems without permission is illegal in most countries.

## How it works

| Tool | What you use it for |
| --- | --- |
| Proxy | Intercept requests and responses, browse with the built in Chromium browser |
| Target / Site map | Everything discovered, with scope to limit noise |
| Repeater | Edit and resend one request again and again |
| Intruder | Send many variations (limited speed in Community edition) |
| Decoder / Comparer | Base64, URL, hex encode and decode; diff two responses |
| Scanner | Automatic scanning (Professional edition only) |

Setup:

1. Install Burp Suite Community Edition from PortSwigger.
2. Proxy, Intercept, "Open browser" (the built in browser is preconfigured), or set your browser proxy to `127.0.0.1:8080` and install Burp's CA certificate from `http://burp`.
3. Set Target scope to your test app only.

## Small example

Testing your own Spring Boot app:

1. Log in as user A, view `/api/orders/101` in the browser.
2. Send that request to Repeater, change the id to `102` (user B's order) and resend.
3. If you get B's order, that is broken access control (IDOR). Fix it by checking ownership in the service.

## Hands-on: more code and commands

Things to try against your own app in Repeater:

```text
- Remove the Authorization header: do you get 401?
- Change role or userId fields in a JSON body: does the server trust them?
- Send price or quantity values you should not be allowed to set (negative, huge)
- Replay an old JWT after logout
- Add ' OR '1'='1 to a search field and look for SQL errors
- Send <script>alert(1)</script> in a name field and see if it comes back unescaped
```

```bash
# Send curl through Burp to inspect it
curl -x http://127.0.0.1:8080 -k https://localhost:8443/api/health
```

Practice legally on PortSwigger Web Security Academy labs, OWASP Juice Shop or DVWA running locally.

## Real project use

- Before release, a quick manual pass on auth, access control and input handling.
- Pair with OWASP ZAP (free, scriptable) in CI for automated baseline scans.

## Common mistakes

- No scope set, so Burp records every site you browse.
- Forgetting to turn intercept off and thinking the browser is broken.
- Running Intruder against systems without permission.

## Interview corner

<details><summary>How would you test an API for IDOR with Burp?</summary>

Capture a request that fetches a resource by id while logged in as one user, send it to Repeater, swap in another user's id or token, and check whether the server returns data it should not. The fix is a server side ownership check.
</details>

## Quick revision

- Intercepting proxy on 127.0.0.1:8080 with its own CA cert.
- Proxy, Repeater, Intruder, Decoder; Scanner in Pro.
- Only test what you are authorised to test.
