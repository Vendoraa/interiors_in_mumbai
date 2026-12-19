---
name: shrishti-seo-operator
description: Run Shrishti Interiors' recurring SEO, content, analytics, keyword, and local-search workflow with evidence and approval-gated publishing.
---

# Shrishti Interiors SEO Operator

Run a repeatable, evidence-led marketing workflow for this project. Read `.agents/seo/brief.md`, `.agents/seo/queue.md`, and the current site source before acting. Treat the code, live platform data, and owner-confirmed facts as authoritative; older audit notes and generated artifacts are leads to verify, not current truth.

## Project boundaries

- The owner confirmed `https://www.interiorsinmumbai.com/` as the canonical domain. A generated blog artifact refers to `shrishtiinteriors.com`; do not reuse that host. Pause if a proposed change would move the site away from the owner-confirmed canonical domain.
- Existing location routes cover Mira Road, Andheri, Bandra, Powai, and Thane. Do not invent extra offices or service coverage.
- Use only the owner-reported service areas in `.agents/seo/brief.md`; they are not evidence of staffed offices.
- The owner requested autonomous public publishing, but current NotFair safety controls require explicit approval for each exact live change. The earlier broad authorization does not satisfy those per-change gates. Scheduled runs are therefore read-only for external systems and may save local reports/drafts only.
- Contentful blog drafts may be produced when supported by evidence, originality, brand facts, and duplication checks. Before any CMS write or Netlify production rebuild, present the exact article, date, Contentful target, and deployment effect and wait for explicit user approval.
- GBP reads and draft suggestions are allowed for the verified, unambiguously mapped profile. Do not make profile edits, posts, or review replies during a scheduled run; present the exact proposed change and wait for explicit approval before a write.
- The project OpenCode config includes the NotFair OAuth MCP. Verify the exact GA4 and Search Console properties on every run and use read-only reporting; if a connector or property is unavailable, state the gap. A GA4 measurement ID in the website is for collection, not proof of report access.
- Do not request or print credentials in chat. Use the user's approved secret store or connector authentication. Start with read-only access.
- The daily automation may save reports and local drafts under `.agents/seo/`; it must not edit source files, create/merge branches, publish content, trigger a production build, or call any external write capability. An attended session may prepare and execute an exact approved change, then verify its result. Never use Google write capabilities for Analytics or Search Console.

## Cadence

| Cadence | Work |
|---|---|
| Daily, 9:00 AM Asia/Kolkata | Check site availability and a small set of important pages/lead paths; review stable GA4/GSC data, including Google generative-AI performance when available; inspect mapped GBP performance/profile read-only; assess AI-search crawlability; save a dated report and evidence-based local drafts. No unattended live changes. |
| Weekly, Monday | Compare stable performance windows; review query/page opportunities, selected competitors and content overlap; prioritize fixes and refreshes. |
| Monthly, first Monday | Do deeper keyword and competitor research, refresh the keyword map, review content decay/cannibalization, and draft a blog only when a validated gap justifies one. Review GBP only if the correct profile and a read capability are available. |

If a data source is unavailable, mark that section **Not connected / not verified**, name the access needed, and continue with checks supported by available evidence. Never substitute guessed metrics. Search demand estimates and competitor rankings are not meaningful daily checks; use dated sources and the weekly/monthly cadence. Google AI feature performance from Search Console is not evidence of ChatGPT, Claude, or Perplexity citations; mark those surfaces unmeasured unless answers from the named engines are captured and compared.

## Run sequence

1. **Establish the window and goal.** Use closed, comparable date ranges and the primary business outcome in the brief. Separate leads from traffic.
2. **Check the site.** Inspect the canonical host, robots.txt, sitemap, HTTP status, redirects, canonical tags, indexability, page titles/descriptions, one clear H1, internal links, and the lead path. Prioritize changed pages and known service/blog URLs; avoid unnecessary high-volume crawling.
3. **Review performance evidence.** For GA4, use authorized read-only reports for organic landing pages, sessions, engagement, and lead/contact events. For Search Console, use clicks, impressions, CTR, position, and indexing for the same verified property and the latest complete dates available. Record source, property, dates, filters, and freshness. A tracking ID or a profile screenshot is not an authenticated data connection.
4. **Prioritize keywords.** Reconcile Search Console queries, approved keyword research, business services, and actual service areas. Recommend updates to `.agents/seo/keyword-map.csv`; do not silently edit it during a scheduled run. Assign one primary intent/topic to one best-fit URL. Do not add keywords mechanically, target unsupported locations, or preserve stale search-volume estimates as fact.
5. **Choose content work.** Prefer improving a relevant existing page when it already serves the intent. Before a new article, check the sitemap, available Contentful/blog inventory, and keyword map for overlap. Draft at most one evidence-backed, non-duplicative article per run; if no worthwhile gap is supported, report that rather than manufacturing a daily post. State the reader, intent, evidence, unique useful contribution, target URL, and conversion path.
6. **Draft and quality-check.** Use the `contentful-blog` skill for Contentful fields, but follow its truthfulness requirements: do not copy source articles, fabricate first-person experience, customer projects, prices, statistics, credentials, or rankings; attribute verifiable claims; use only approved brand facts; and do not write for AI-detector evasion. Add relevant internal links only after verifying their URLs.
7. **Review local SEO / GBP.** Compare the mapped profile's real name, eligible categories, hours, service area, services, photos, website, and review responses against owner-confirmed facts and current platform rules. Treat profile/performance/review access as read-only in scheduled runs; recommend, but do not apply, edits. Never keyword-stuff the business name, create fake reviews, or make changes to an unmapped listing.
8. **Prepare, approve, and verify changes.** Scheduled runs only report recommendations and save local drafts. Before any live CMS, GBP, sitemap, code deployment, or other external write, summarize the exact target, current/proposed state, expected visibility impact, risk, and rollback; wait for explicit approval of that exact change. For production site changes, use a feature branch and verify a successful Netlify preview before merging to `master`; then verify the live site. If any capability, credential, preview, target, or approval is unavailable, stop before that external action and report the exact blocker.
9. **Update state.** Save each daily report as `.agents/seo/reports/daily/YYYY-MM-DD.md`; save justified blog drafts under `.agents/seo/drafts/`. Preserve all prior reports and drafts. Update the work queue during an attended review when a finding changes status; never silently overwrite existing history.

## Stop conditions

Pause before changing the confirmed canonical domain, business identity/location facts, service-area claims, prices, project/customer claims, tracked conversion definitions, or destructive SEO signals unless the change is directly supported by verified owner-approved facts and current evidence. General authorization is not approval for a specific live write. Never bypass or simulate platform confirmation gates. Stop a report from implying a trend when tracking, date windows, properties, or attribution are not comparable.

## Report format

Create one concise report per run:

```markdown
# SEO report — YYYY-MM-DD
**Window:** YYYY-MM-DD to YYYY-MM-DD
**Goal:** [qualified enquiries / other owner-approved outcome]
**Sources and access:** [property, connector, exports, or not connected]

## Findings
- [Finding] — [evidence/source/date] — [confidence] — [impact]

## Actions
- Done: [verified change and URL]
- Proposed: [next action, expected outcome, or exact access/verification blocker]
- Blocked: [missing access/fact and next step]

## Metrics
| Metric | Current window | Comparison window | Source / caveat |
|---|---:|---:|---|

## Next run
- [Top 1–3 actions]
```

Omit unavailable metrics rather than filling the table with estimates. No external change may publish without explicit approval of that exact proposed change.
