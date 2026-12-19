# SEO operator brief — Shrishti Interiors

## Project facts observed in the repository

- **Owner-confirmed canonical domain:** `https://www.interiorsinmumbai.com/` (also used in site metadata, robots file, sitemap generator, and sitemap).
- **Known mismatch:** a generated blog-pipeline artifact uses `shrishtiinteriors.com`. Do not reuse those URLs; review any generated links before publication.
- **Local landing-page routes present:** Mira Road, Andheri, Bandra, Powai, and Thane. Treat these as website routes, not independent storefronts unless the owner verifies that.
- **Publishing system:** Contentful-backed React site.
- **Owner-confirmed service areas:** Andheri East; Dahisar East; Borivali East; Mira Road East; Nalasopara East; Bhayandar East; Kandivali/Kandivali East. These are service areas, not confirmed staffed offices.
- **Owner-selected conversion goal:** all lead actions (contact forms, phone calls, and WhatsApp enquiries). Confirm that GA4 events correctly represent each action before reporting counts.

## Access status

`opencode.json` includes the NotFair OAuth MCP. OpenCode OAuth sign-in succeeded, and project-run validation verified GA4 and Search Console reporting for the supplied properties. The user-confirmed GBP resource name matches the connected `Interiors In Mumbai` location; profile and review reads work. The production site and a Contentful-backed blog route load successfully. The replacement Contentful Delivery key passed a read check and is stored in the ignored local `.env.development.local`; the legacy Delivery key was revoked. The Windows user-level Management API token passed read-only locale/content-type/entry checks. `NETLIFY_BUILD_HOOK_URL` is present as a Windows user variable and its format is valid, but it has not been triggered. Netlify's dashboard currently reports a connection error, so masked variable values/scopes remain unverified. The publisher and runner integration are on the feature branch only; automated publishing is not yet active. The user-referenced `.claude/skills/shrishti-interiors-master/SKILL.md` path does not exist; `seo-blog-writer-claude/SKILL.md` is Knox Hub-specific and must not be used as Shrishti brand guidance. Use the project-specific `.opencode/skills/contentful-blog/SKILL.md`.

The upstream `claude-blog` v2.4.1 release was reviewed at pinned commit
`c513e548d083446c50807536ca6bdf907c127ce1`. Its full plugin was not installed:
it requires Claude Code, which is not present in this environment, and targets
Claude-specific user folders. Compatible research/review guidance was adapted
into `.opencode/skills/contentful-blog/SKILL.md`; no upstream code or dependencies
were added. The live Contentful content type and required fields were verified below.

| Source | Status | Needed for |
|---|---|---|
| GA4 | Read-only project OAuth verified for property `515549354`; measurement ID `G-CW4NTXNVXX` | Organic landing page, sessions, and lead/contact-event reporting |
| Google Search Console | Read-only project OAuth verified for `sc-domain:interiorsinmumbai.com` | Query, page, click, impression, and indexing analysis |
| Google Business Profile | Owner-confirmed listing `Interiors In Mumbai`; NotFair verified `accounts/116151150811682543068/locations/14540428750519926306`, matching the supplied share URL `https://share.google/3NbgSetH3UlINNv0q`. Location/review reads work. Profile updates, posts, and review replies are exposed, but the connector requires explicit confirmation for each exact write. | Target mapping is resolved. Reporting and draft preparation can be automated; unattended external writes are not supported by the current confirmation gate |
| Keyword data provider | Not verified | Search demand/competition estimates; use dated sourced data only |
| Contentful | Space `as5c0n8s85du`, environment `master`, and the live `blogPost` schema are verified. Schema fields: `title` (Symbol, optional), `featuredImage` (Asset link, optional), `description` (Text, optional), `date` (Date, required; an old static default exists), and `description_rich_text` (RichText, optional). The replacement Delivery key passed a read check and is stored in ignored local config; the legacy key was revoked. The Windows user-level CMA token passed read-only locale, content-type, and entry requests. No production write was performed | Use the exact field IDs/types, explicitly set the article date, and publish only through the validated server-side publisher |
| Netlify | Project `incredible-meringue-6506cd` (site ID `f8bd3642-ab35-49f3-a59a-c4eec9c6bbcf`) is linked to `Vendoraa/interiors_in_mumbai`; production branch is `master`; Deploy Previews and `master` auto-publishing are enabled. The live homepage and blog route return successfully. The Netlify dashboard currently reports a connection error, so masked variable values/scopes were not inspected. `NETLIFY_BUILD_HOOK_URL` is present in the Windows user environment and has the expected HTTPS hook format; it has not been triggered | Keep browser-facing `REACT_APP_CONTENTFUL_*` variables limited to Delivery access; keep CMA and the build-hook URL in protected server/local variables |
| GitHub | Public repository `Vendoraa/interiors_in_mumbai`; production branch is `master`. The legacy Delivery key is revoked and its local env file is staged for removal from the working tree/index. No cleanup commit/PR has been published in this task; historical Git objects and closed merged PR refs 15–17 may retain the revoked key. Do not claim GitHub-managed refs/caches are purged | Commit removal of the env file, rewrite writable branch history if safe, and do not claim GitHub-managed refs/caches are purged |
| Keyword research | Owner selected Search Console plus public search only; no paid volume provider | Use GSC queries and dated public SERP observations. Do not invent search-volume or difficulty estimates |
| Competitor candidates | Owner supplied `livspace.com`, `dlifeinteriors.com/mumbai`, `thedesigninteriors.com`, and `bhartikinteriors.com` | Verify each candidate's Mumbai service relevance before comparing; discovered SERP competitors remain candidates until validated |

Never put tokens or credentials in this file. Use read-only scopes for analytics and search reporting where available.

The local site source now loads Google Analytics only after analytics consent and emits `contact_click` (phone/WhatsApp) and `generate_lead` (successful contact form) without sending contact/form details. This implementation has not been deployed or verified in live GA4. No GA4 key-event write capability surfaced through the connected reporting tools.

The Contentful `blogPost` model was inspected in the authenticated Contentful UI on 2026-12-19. Its Rich Text body field is `description_rich_text`; the plain-text excerpt is `description`. The `date` field is required and has a static 2024 default, so publishing workflows must provide an explicit date.

## Owner confirmations

- [x] Confirm canonical domain: `https://www.interiorsinmumbai.com/`.
- [x] Confirm public business/brand name as shown to customers: `Interiors In Mumbai`.
- [x] Provide GA4 property ID and Search Console domain property; read-only reporting access verified.
- [x] Provide and map the Google Business Profile share URL to `accounts/116151150811682543068/locations/14540428750519926306`; owner authorized profile-detail updates, posts, and review responses, subject to the connector's per-change confirmation requirement.
- [x] Select keyword research source: Search Console plus public search only; no fabricated volume estimates.
- [x] Provide competitor candidates: `livspace.com`, `dlifeinteriors.com/mumbai`, `thedesigninteriors.com`, and `bhartikinteriors.com`; validate local relevance before use.
- [x] Provide GitHub repository `Vendoraa/interiors_in_mumbai` and Netlify project `incredible-meringue-6506cd`; `master` remains the intended production branch.
- [x] Owner confirmed the credential from `package/.env.backup` has been rotated. Rewrote affected `master` and `deploy-build` history; no tags referenced the file. GitHub-managed PR refs 15–17 still point to old commits, so do not claim a complete purge or push old refs.
- [x] Provide service areas. Staffed office locations remain unconfirmed; do not infer them from this list.
- [x] Confirm daily SEO workflow at 9:00 AM Asia/Kolkata; weekly competitor/performance analysis on Mondays; monthly keyword/content review on the first Monday.
- [x] Select Windows Task Scheduler. The daily task is registered for 09:00 Asia/Kolkata and runs only while this Windows user is logged in; NotFair OAuth and a read-only GA4/GSC report run are validated.
- [x] Approve evidence-backed local SEO/code fixes on clean target files, with relevant tests/builds; site publication is handled through the separate preview-first rollout authorization below.
- [x] Owner requested autonomous public publishing and GBP updates. Current NotFair safety controls require explicit approval for each exact live change; this general authorization does not satisfy those per-change gates. Scheduled runs are therefore limited to read-only reporting and local drafts.
- [x] Select `master` as the production branch and authorize a sanitized feature branch from `master` containing only reviewed workflow/docs, metadata fixes, and consent-gated GA4 tracking; do not carry the full `deploy-build` history or generated artifacts.
- [x] Require a feature branch and a successful preview check before merging to `master`. The original local branch still has the old history; do not push it.
- [x] Authorize unlocking Netlify auto-publishing after checking plan/billing implications; production commit `b24dd3b` is published.
- [x] Authorize rotation of the exposed read-only Contentful Delivery token and removal of its file from public Git history; store the new site Delivery token in Netlify/local ignored config, and keep the Management API token server-side/local only.

## Operating defaults

- Daily: site/lead-path health, stable GA4/GSC signals, query opportunities, read-only GBP changes, AI-search crawlability/content-readiness, queue updates, and local blog/GBP drafts only when evidence supports them. No unattended live writes.
- Weekly: query/page opportunities and a small set of competitor checks.
- Monthly: deeper keyword research, competitor/content gaps, keyword-map updates, and content refresh/new-topic decisions.
- The Windows Task Scheduler task is registered for 09:00 Asia/Kolkata, but currently points to the original dirty worktree `C:\work\shrishti_interiors`; do not edit or push that worktree. The clean feature branch has a focused Contentful publisher and runner integration, but it is not yet merged or used by the scheduled task. The hook variable is configured, but no production Contentful write/build-hook test has been performed. Do not describe publishing as autonomous until the feature branch passes preview checks, the runner is safely moved, and a successful publish/rebuild is verified.
- Scheduled runs are read-only for external systems: they may analyze/report and save local drafts, but must not write to Contentful, GBP, Search Console, Analytics, GitHub production branches, or Netlify production. For any proposed live change, summarize the exact object, current/proposed state, expected visibility impact, risk, and rollback; wait for explicit approval of that change, then apply once and verify.
- Reports should be saved to `.agents/seo/reports/daily/`; justified local blog and GBP drafts to `.agents/seo/drafts/`. Actual AI-answer citations/mentions remain unmeasured unless captured from the named answer surface with reproducible prompt, date, and evidence.
