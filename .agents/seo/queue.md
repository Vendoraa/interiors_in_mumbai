# SEO work queue

Update status and evidence during each run. Priorities are provisional until the owner confirms business facts and data access.

| Priority | Task | Status | Evidence / dependency |
|---|---|---|---|
| P0 | Keep canonical URLs on the confirmed `www.interiorsinmumbai.com` host | Confirmed; monitor mismatch | Read-only Google reporting access is verified; a generated blog artifact still uses `shrishtiinteriors.com` and must not be reused |
| P0 | Connect read-only GA4 and Search Console reporting | Done | Verified access to GA4 property `515549354` and Search Console `sc-domain:interiorsinmumbai.com`; baseline in `reports/2026-12-19.md` |
| P0 | Remove tracked credential material from remote history | Branch history rewritten; GitHub-managed refs remain | Removed `package/.env.backup` from affected `master` and `deploy-build` histories; no tags referenced it. Closed merged PR refs 15–17 still point to old commits, and clones/caches may retain them. Never push the original branch |
| P0 | Verify GA4 events for contact forms, phone calls, and WhatsApp enquiries | Implemented locally; live verification pending | Consent-gated `generate_lead` and `contact_click` tracking is in source; deploy and verify in GA4 before relying on counts. No key-event write capability surfaced |
| P1 | Remove duplicate rendered titles and descriptions | Fixed locally; rollout pending | Removed static fallback tags; production build has exactly one title and description on each of 31 prerendered pages. Live pages remain unchanged until the Netlify preview and production rollout are available |
| P1 | Reconcile sitemap reporting and Mira Road canonical variants | In progress | Sitemap reports 25 submitted / 0 indexed despite indexed page inspections; live non-www Mira URL redirects to www while older inspection reports conflicting canonical |
| P1 | Investigate high-impression, zero-click wallpaper blog page | Pending | 979 of 1,217 current GSC impressions, 0 clicks; inspect query mix and snippet before edits |
| P1 | Revalidate historical keyword targets with current evidence | Pending | `KEYWORD_STRATEGY.md` contains volume/CPC and traffic estimates without a dated provider export |
| P2 | Review local landing pages and GBP facts against confirmed service areas | GBP target mapped; writes gated | NotFair confirms `Interiors In Mumbai` at the owner-supplied location ID; profile/review reads work. Profile updates, GBP posts, and review replies are available, but each external write requires explicit confirmation in the connector |
| P2 | Configure the daily workflow | Scheduled reporting only; publishing setup incomplete | Daily Task Scheduler task is registered for 09:00 Asia/Kolkata while the user is logged in. The runner creates reports/local drafts only. GA4/GSC reads and GBP profile/review reads work; Contentful and Netlify environment tokens are missing, and no branch/PR/merge publishing path is configured |
| P2 | Enable preview-first public publishing | Blocked; fresh preview not verified | Netlify links the correct GitHub repo, uses `master` for production, and has PR Deploy Previews enabled. A clean branch can now be based on rewritten `master`, but no new PR preview has been verified. Contentful/Netlify tokens and write tooling are not configured; GBP writes require per-change connector confirmation |
