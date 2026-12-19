# Design: Web Crawler

> **Level:** Advanced · Fetch a billion pages a month without hammering any one site or fetching the same page twice.

## In one line

A URL frontier hands out URLs per host at a polite rate; fetcher workers download pages (respecting robots.txt), parsers extract links, a dedup step (Bloom filter plus content hash) drops repeats, and new URLs go back into the frontier.

## Real-life analogy

A team of surveyors visiting houses in a city. A dispatcher makes sure no one knocks on the same house twice in an hour, and every new street they discover is added to the list.

## Why it exists

Search engines, price comparison and SEO tools need fresh copies of the web. The hard parts are scale, politeness, avoiding duplicates and traps.

## How it works

- Seed URLs go into the frontier.
- Frontier: front queues by priority (news sites higher), back queues one per host, so each host is fetched by one worker with a delay (say 1 request per second).
- Fetcher: DNS cache, robots.txt cache, HTTP GET with timeouts, store raw HTML in object storage.
- Parser: extract links, normalise (lowercase host, strip fragments, resolve relative), filter by domain rules.
- URL dedup: Bloom filter of seen URLs (billions of entries in a few GB), then an exact check in a key-value store.
- Content dedup: hash (or SimHash for near duplicates) of page text.
- Recrawl scheduler: pages that change often are revisited sooner.
- Traps: limit URL length and depth per host, detect infinite calendars.

Numbers: 1B pages a month is about 400 pages per second; 100 KB each is about 100 TB a month of raw HTML.

## Small example

Crawling a restaurant directory: the frontier gives `foodguide.example/blr` to one worker; it finds 300 restaurant links, 40 already seen (Bloom filter says yes, store confirms), 260 new ones are queued in the same host queue and fetched one per second.

## Hands-on: more code and commands

```java
BloomFilter<String> seen = BloomFilter.create(Funnels.stringFunnel(UTF_8), 1_000_000_000L, 0.01);
for (String link : parser.links(html, baseUrl)) {
    String url = normaliser.normalise(link);
    if (seen.mightContain(url) && store.exists(url)) continue;   // already crawled
    seen.put(url);
    frontier.add(url, priorityOf(url));
}
```

## Real project use

- Price trackers and catalogue importers.
- Internal link checkers and site search indexing.

## Common mistakes

- One global queue, so a single host gets thousands of parallel requests.
- Ignoring robots.txt.
- Not normalising URLs, so the same page is crawled many times.
- No depth or length limits, falling into crawler traps.

## Interview corner

<details><summary>How do you stay polite?</summary>

One back queue per host, one worker per queue, a minimum delay between requests, and robots.txt rules cached and obeyed.
</details>

<details><summary>Why a Bloom filter?</summary>

It answers "seen before?" for billions of URLs in little memory. False positives are possible, so confirm with an exact store; false negatives are not.
</details>

## Quick revision

- Frontier with priority and per-host queues.
- Fetch, store, parse, normalise, dedup URL and content.
- Recrawl by change rate, trap limits.
