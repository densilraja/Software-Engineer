# Resume & Project Pitch

> **Level:** Beginner · What recruiters scan in 10 seconds, and how to talk about your Zepto clone so it sounds like real work.

## In one line

A one-page resume with impact bullets (action, what, number) and a project pitch that goes problem, architecture, your hardest decision, result, gets you shortlisted and carries the first 10 minutes of most interviews.

## Real-life analogy

A restaurant menu: the best dishes on top with one line each, photos where it matters, and nothing that isn't served. Nobody reads a 4-page menu.

## Why it exists

Recruiters spend seconds per resume and filter on keywords. Interviewers then pick one project and dig until they find the edge of what you know.

## How it works

Resume layout (one page):

1. Name, city, phone, email, LinkedIn, GitHub (pinned repos with READMEs).
2. Summary: 2 lines, role and stack ("Backend engineer, Java 21, Spring Boot, MySQL, Kafka, Docker, AWS").
3. Skills grouped: Languages, Frameworks, Data, DevOps/Cloud, Tools.
4. Experience or projects: 3 to 5 bullets each, newest first.
5. Education and certifications last.

Bullet formula: verb + what you built + how + measurable result.

- Weak: "Worked on payment module."
- Strong: "Built idempotent payment API with Razorpay webhooks and an outbox, removing duplicate charges during retries (0 duplicates in 3 months)."

Numbers you can use honestly: latency before/after, test coverage, number of endpoints, build time, rows processed, uptime, cost saved.

Project pitch (2 minutes):

1. Problem and scale (15 s): "A Zepto-style quick-commerce backend: catalog, cart, orders, payments, delivery tracking."
2. Architecture (30 s): services, data stores, messaging, deployment.
3. Hardest decision (45 s): one trade-off with reasons ("Redis Lua for stock reservation instead of DB row locks").
4. Result (15 s): numbers, tests, CI/CD.
5. What you'd change (15 s): shows maturity.

## Small example

"I built a Zepto-style backend in Spring Boot 3.5 and Java 21: products, cart, orders, payments and delivery. MySQL for orders, Redis for cart and rate limiting, JWT with rotating refresh cookies, Docker Compose locally and GitHub Actions with 80% coverage gates. The hardest part was stopping double payment on retries: I used idempotency keys with a unique constraint and verified Razorpay webhook signatures. If I did it again I'd move order events to an outbox relay instead of after-commit listeners."

## Hands-on: more code and commands

```text
SKILLS
Languages: Java 21, SQL, Python (scripting)
Backend:   Spring Boot 3, Spring Security (JWT), JPA/Hibernate, REST, Kafka
Data:      MySQL, PostgreSQL, Redis
DevOps:    Docker, GitHub Actions, AWS (EC2, RDS, S3), Nginx, Linux
Testing:   JUnit 5, Mockito, Testcontainers, JaCoCo

PROJECT: Quick-commerce backend (Zepto clone)            github.com/<you>/zepto-clone
- Designed 40+ REST endpoints across catalog, cart, orders and payments with OpenAPI docs.
- Prevented overselling with Redis Lua stock reservation and 10-minute holds.
- Added JWT auth with rotating refresh tokens; 90% coverage on security and payment code.
- Containerised with Docker Compose; CI runs tests, Checkstyle, SpotBugs and CodeQL on every PR.
```

## Real project use

- Tailor the summary and top skills to each job description (same facts, different order).
- Keep a "brag document" of numbers from work so bullets are easy to write.

## Common mistakes

- Two-column fancy templates that applicant tracking systems can't parse.
- Listing every technology you touched once.
- Bullets that describe duties, not results.
- Claiming something you can't explain for 5 minutes.
- No GitHub link, or repos with no README.

## Interview corner

<details><summary>Tell me about your project.</summary>

Problem and scale, architecture in one breath, the hardest decision with its trade-off, the result with numbers, and what you would change. About 2 minutes, then invite questions.
</details>

<details><summary>Why should we pick you?</summary>

Match two or three things from the job description to proof from your work, in one sentence each, and end with what you want to learn there.
</details>

## Quick revision

- One page, impact bullets with numbers.
- Skills grouped, keywords from the job description.
- Pitch: problem, architecture, hardest decision, result, change.
