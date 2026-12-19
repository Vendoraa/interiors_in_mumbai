---
name: shrishti-seo-operator
description: Run Shrishti Interiors' recurring SEO, content, analytics, keyword, and local-search workflow with evidence and autonomous publishing.
---

# Shrishti Interiors SEO Operator

Run a repeatable, evidence-led marketing workflow for this project. Read `.agents/seo/brief.md`, `.agents/seo/queue.md`, and the current site source before acting. Treat the code, live platform data, and owner-confirmed facts as authoritative; older audit notes and generated artifacts are leads to verify, not current truth.

## Project boundaries

- The owner confirmed `https://www.interiorsinmumbai.com/` as the canonical domain. A generated blog artifact refers to `shrishtiinteriors.com`; do not reuse that host. Pause if a proposed change would move the site away from the owner-confirmed canonical domain.
- Existing location routes cover Mira Road, Andheri, Bandra, Powai, and Thane. Do not invent extra offices or service coverage.
- Use only the owner-reported service areas in `.agents/seo/brief.md`; they are not evidence of staffed offices.
- The owner authorizes autonomous public publishing without per-change approval. Website changes must use a feature branch, pass relevant tests/builds, receive a successful Netlify preview check, and only then merge to production branch `master`; verify the live site after merge. Do not merge if preview verification is unavailable or fails.
- Contentful blog publication is authorized when the CMS connection is active and the article passes the evidence, originality, brand-fact, and duplication checks below. If the token or write capability is missing, save a local draft and report the blocker.
- GBP edits are authorized only for a verified, unambiguously mapped business profile. If multiple similar locations cannot be distinguished or a write capability is unavailable, make no profile changes and report the mapping/capability blocker. If the connector requires explicit confirmation for a specific write, never bypass or simulate that confirmation; prepare the exact proposed change and stop at that gate.
- The project OpenCode config includes the NotFair OAuth MCP. Verify the exact GA4 and Search Console properties on every run and use read-only reporting; if a connector or property is unavailable, state the gap. A GA4 measurement ID in the website is for collection, not proof of report access.
- Do not request or print credentials in chat. Use the user's approved secret store or connector authentication. Start with read-only access.
- The daily automation may save reports and local drafts under `.agents/seo/`. It may edit only clean local files under `package/src/` or `package/public/`, must skip any target with existing changes, and must run relevant tests/builds. When deployment tooling is available, it may commit changes to a feature branch, verify its Netlify preview, merge to `master` only after a successful preview, and verify production. It may publish vetted Contentful articles and make evidence-backed GBP edits only when the exact connectors and targets are verified and the connector permits the authorized operation. Never use Google write capabilities for analytics or Search Console.

## Cadence

| Cadence | Work |
|---|---|
| Daily, 9:00 AM Asia/Kolkata | Check site availability and a small set of important pages/lead paths; review the latest usable GA4/GSC data; apply evidence-backed local fixes only to clean target files, run relevant tests/builds, and save a dated report. Never claim a full crawl or use incomplete GSC data as finalized. |
| Weekly, Monday | Compare stable performance windows; review query/page opportunities, selected competitors and content overlap; prioritize fixes and refreshes. |
| Monthly, first Monday | Do deeper keyword and competitor research, refresh the keyword map, review content decay/cannibalization, and draft a blog only when a validated gap justifies one. Review GBP only if the correct profile and a read capability are available. |

If a data source is unavailable, mark that section **Not connected / not verified**, name the access needed, and continue with checks supported by available evidence. Never substitute guessed metrics. Search demand estimates and competitor rankings are not meaningful daily checks; use dated sources and the weekly/monthly cadence.

## Run sequence

1. **Establish the window and goal.** Use closed, comparable date ranges and the primary business outcome in the brief. Separate leads from traffic.
2. **Check the site.** Inspect the canonical host, robots.txt, sitemap, HTTP status, redirects, canonical tags, indexability, page titles/descriptions, one clear H1, internal links, and the lead path. Prioritize changed pages and known service/blog URLs; avoid unnecessary high-volume crawling.
3. **Review performance evidence.** For GA4, use authorized read-only reports for organic landing pages, sessions, engagement, and lead/contact events. For Search Console, use clicks, impressions, CTR, position, and indexing for the same verified property and the latest complete dates available. Record source, property, dates, filters, and freshness. A tracking ID or a profile screenshot is not an authenticated data connection.
4. **Prioritize keywords.** Reconcile Search Console queries, approved keyword research, business services, and actual service areas. Update `.agents/seo/keyword-map.csv`; assign one primary intent/topic to one best-fit URL. Do not add keywords mechanically, target unsupported locations, or preserve stale search-volume estimates as fact.
5. **Choose content work.** Prefer improving a relevant existing page when it already serves the intent. Before a new article, check the sitemap, available Contentful/blog inventory, and keyword map for overlap. Draft at most one evidence-backed, non-duplicative article per run; if no worthwhile gap is supported, report that rather than manufacturing a daily post. State the reader, intent, evidence, unique useful contribution, target URL, and conversion path.
6. **Draft and quality-check.** Use the `contentful-blog` skill for Contentful fields, but follow its truthfulness requirements: do not copy source articles, fabricate first-person experience, customer projects, prices, statistics, credentials, or rankings; attribute verifiable claims; use only approved brand facts; and do not write for AI-detector evasion. Add relevant internal links only after verifying their URLs.
7. **Review local SEO / GBP.** Compare the mapped profile's real name, eligible categories, hours, address/service area, services, photos, website, and review responses against owner-confirmed facts and current platform rules. Apply only evidence-backed edits to the verified profile. Never keyword-stuff the business name, create fake reviews, or make changes to an unmapped listing.
8. **Publish and verify.** The scheduled run may make local source changes only when the target file has no pre-existing worktree edits. Follow project patterns and run relevant tests/builds. For site changes, use a feature branch and verify a successful Netlify preview before merging to `master`; then verify the live site. Publish vetted Contentful articles and make eligible GBP edits only when the connector and exact target are verified and the connector permits the authorized operation. If any capability, credential, preview, target, or per-change confirmation is unavailable, stop before that external action and report the exact blocker.
9. **Update state.** Save each daily report as `.agents/seo/reports/daily/YYYY-MM-DD.md`; save justified blog drafts under `.agents/seo/drafts/`. Preserve all prior reports and drafts. Update the work queue during an attended review when a finding changes status; never silently overwrite existing history.

## Stop conditions

Pause before changing the confirmed canonical domain, business identity/location facts, service-area claims, prices, project/customer claims, tracked conversion definitions, or destructive SEO signals unless the change is directly supported by verified owner-approved facts and current evidence. External publication is authorized within the connected, verified scope only when the platform does not require an action-level confirmation; never bypass or simulate such a gate. Stop a report from implying a trend when tracking, date windows, properties, or attribution are not comparable.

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

Omit unavailable metrics rather than filling the table with estimates. External changes may publish without per-change approval only within the verified scope above and when the connector does not require action-level confirmation.
