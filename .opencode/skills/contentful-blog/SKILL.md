---
name: contentful-blog
version: 1.0.0
description: |
  Turn verified research and approved business context into useful, original blog drafts for Contentful.
  Takes a topic, source material, or notes and develops them into a reviewed draft.
  Verify the live Contentful content type and required fields before mapping or
  publishing an entry. Every Contentful write and production rebuild requires
  explicit approval of the exact article and target.
  Use when asked to "write a post", "rewrite this", "create blog post", or any content creation task.
allowed-tools:
  - Bash
  - Read
  - Write
  - WebFetch
  - WebSearch
  - Glob
  - Grep
---

# /contentful-blog — Contentful Post Draft

Uses verified research and approved business facts to produce a local blog draft.
Any Contentful write or production rebuild requires explicit approval of the
exact article, date, Contentful target, and deployment effect.

This workflow adapts selected research and review practices from
[`claude-blog` v2.4.1](https://github.com/AgriciDaniel/claude-blog/tree/c513e548d083446c50807536ca6bdf907c127ce1),
pinned to commit `c513e548d083446c50807536ca6bdf907c127ce1`. The upstream Claude
Code plugin is not installed: this project runs OpenCode, and its commands and
agents are Claude Code-specific.

**The user provides a topic, source material, or notes. Return a factual, original draft.**

---

## STEP 1: Understand the Input

Before drafting:
- Read `.agents/seo/brief.md`, `.agents/seo/keyword-map.csv`, and the latest
  relevant report. Check the existing blog inventory when Contentful read access
  is available so the topic does not duplicate a published article.
- Match the topic to a supported reader need, search intent, business service,
  and confirmed service area. Do not create a post merely to meet a publishing
  cadence.
- Use the verified `blogPost` schema below. Re-check the live model if it
  changes; front-end field references alone are not proof of CMS requirements.
  The manual publisher uses the Windows user-level Management API credential
  and requires a configured Netlify production build hook; never place either
  credential in React variables or a committed file. The daily runner must
  never invoke the publisher.

The user will send one or more of:
- A URL to rewrite/research
- Raw article text or notes
- A topic/idea to write about
- A competitor post to beat
- A video transcript
- A mix of the above

If a URL is provided, use it as research and verify material claims with primary or authoritative sources.
If it's a topic idea, research 2-3 authoritative sources first. Do not copy or closely paraphrase a source article.
Record each source's title, publisher, URL, publication/update date when available,
and which claims it supports. Prefer primary or authoritative sources; disclose
when a claim cannot be verified.

Write a brief analysis (2-3 sentences):
```
Input type: [URL / text / topic / competitor]
Core topic: [what this is about]
Target audience: [who this is written for]
Angle: [useful, supportable perspective]
```

---

## STEP 2: Write Useful, Original Content

- Answer the reader's actual question with accurate, practical information.
- Use a natural, brand-appropriate voice; vary sentence structure only when it improves clarity.
- Treat source material as evidence, not copy to disguise. Summarize facts in your own structure and wording, and link or attribute sources where appropriate. Do not reproduce substantial copyrighted text.
- Do not write to evade AI detectors or claim that a detector score predicts ranking.
- Never invent first-person experience, project outcomes, client stories, credentials, prices, statistics, quotes, or product details. Ask for a real example or omit the claim.
- Keep claims about services, locations, timelines, and materials consistent with owner-confirmed business facts.
- Use specific numbers only when the source, date, and context can be stated.
- Use a clear hook, useful headings, actionable detail, and a relevant next step; do not force a fixed sentence rhythm or list length.

---

### Voice & Tone
- **First-person, direct.** Use the brand's first-person voice only for statements supported by owner-confirmed facts; never imply personal tool use, project experience, or direct customer experience unless verified.
- **Practical, not theoretical.** Every section must answer "so what do I do with this?"
- **Conversational but sharp.** Like explaining to a smart friend over coffee, not presenting a report.
- **Contrarian where true.** Challenge common advice when there's a better way.
- **Specifics only when sourced.** Identify the source and date for prices, counts, project outcomes, or other factual claims; otherwise omit them or request confirmation.

### Structure
Choose structure and length to satisfy the reader's intent. Lead with the answer
or a useful hook, organize the body into sections that clarify the task, and end
with a relevant next step. Do not force a fixed number of headings, word count,
FAQ, statistic, or visual.

---

## STEP 3: Output — Contentful Blog Draft

Use the verified Contentful field names and types below. Manual requests and
scheduled runs produce local drafts only; the daily runner saves a Markdown
draft and a JSON request for later review. Before a live write, present the
exact article and production rebuild effect and wait for an explicit yes. The
daily runner never calls the Contentful Management API or Netlify build hook.

---

## VERIFIED CONTENTFUL FIELDS

The live `blogPost` content type is in the `master` environment:

### `title` (Symbol, optional)
```
[Clear, specific, benefit-driven title. 50-65 chars. No clickbait.]
```

### `description` (Text, optional — excerpt)
```
[2-3 sentences. What the post is about + what the reader gets. 120-160 chars.]
```

### `date` (Date, required)
```
[Set the actual publication date explicitly. Do not rely on the model's stale default.]
```

### `featuredImage` (Asset link, optional)
```
UPLOAD: [Describe what kind of featured image to upload]
ALT TEXT: [Descriptive alt text for the image. Include primary keyword naturally.]
```
The current manual publisher does not upload or attach an image. Treat this as
a separate manual asset task; do not claim an image was published.

### `description_rich_text` (RichText, optional — article body)

Use the Contentful Rich Text document format supported by the model's validations.

---

## SEO RECOMMENDATIONS
_(These are suggestions, not confirmed Contentful fields. Map them only if the live schema supports them.)_

### SEO Title (max 60 chars)
```
[Optimized title for Google. Include primary keyword.]
```
_Character count: X/60_

### Meta Description (max 160 chars)
```
[Compelling description with primary keyword. Clear benefit. CTA if space allows.]
```
_Character count: X/160_

### Focus Keywords
```
[3-5 keywords: primary keyword, 2-3 long-tail variations. Comma separated.]
```

### Suggested URL Slug
```
[kebab-case-slug-based-on-title]
```

---

## FAQ (Optional — add as Rich Text at the end if relevant)
_(Add only when useful to readers. FAQ content in the article does not guarantee a Google rich result; use structured data only when eligible and accurately implemented.)_

**Q1:**
```
[Question — phrase as users actually search it]
```
**A1:**
```
[Answer — 2-4 sentences. Self-contained. Factual. 50-100 words. Directly answers the question.]
```

**Q2:**
```
[Question]
```
**A2:**
```
[Answer]
```

**Q3:**
```
[Question]
```
**A3:**
```
[Answer]
```

_(Add Q4, Q5 if the topic warrants it — max 5 FAQs)_

---

## Full article body — `description_rich_text`

The verified field is Contentful Rich Text. The current manual publisher
converts only H2/H3 headings, paragraphs, flat bullet/numbered lists, inline
bold/italic/code, and HTTP(S) Markdown links. It rejects H1 headings, tables,
block quotes, fenced code, images, HTML, and nested lists. Markdown is not
itself a Contentful Rich Text document; convert it to a valid Rich Text
document before writing through the Management API.

Prepare the body in this readable draft format, then convert it only after the field type and conversion method are confirmed:

```
[Full article content.

Rules:
- Start directly — no "In this article we will..." intro
- H2 for main sections, H3 for subsections
- Use **bold** for key terms and important points
- Use bullet lists for steps, tool lists, comparisons
- Use numbered lists for sequential steps
- Keep code or template examples as plain prose; fenced code blocks are not supported by the current publisher
- Add only verified HTTP(S) Markdown links for sources or existing internal pages
- No H1 in the content — the title field handles that
- End with a "Next Steps" or "What to Do Now" section
- Last paragraph: point to related content or a concrete action naturally

The broader Contentful Rich Text schema supports more node types than this
publisher's current Markdown converter. For the current publisher path:
- Headings map to Heading nodes
- **bold** maps to Bold marks
- *italic* maps to Italic marks
- `code` maps to Code marks
- - bullet items map to Unordered List
- 1. numbered items map to Ordered List
- Links paste as Hyperlink nodes
]
```

---

## STEP 4: Quality Check

Before presenting output, verify:

- [ ] Title is specific and benefit-driven (not generic)
- [ ] No AI filler phrases anywhere
- [ ] Every H2 section has a clear actionable point
- [ ] FAQs are phrased as real user search queries
- [ ] Meta description is under 160 chars and includes primary keyword
- [ ] SEO title is under 60 chars
- [ ] Claims are sourced or confirmed; no fabricated experience, data, or quotes
- [ ] Content is original and not written to evade AI detectors
- [ ] Content is useful, clear, and consistent with the brand
- [ ] Date is set correctly
- [ ] Topic is not duplicative of an existing post or mapped URL
- [ ] Important factual claims can be traced to a source or approved business fact
- [ ] A second-pass review checked evidence, intent fit, originality, and unsupported claims

Run a distinct reviewer pass after drafting. Report blockers and revise them
before delivery. Do not invent a numeric score or call the review independent
unless a separate reviewer agent actually performed it. If no separate reviewer
is available, perform a second-pass review yourself and describe it accurately.
An unresolved factual, duplication, or brand-claim blocker means the draft is
not ready to publish.

## Contentful Schema Gate

The live `blogPost` model was verified in Contentful on 2026-12-19:

| Field ID | Type | Required | Use |
|---|---|---:|---|
| `title` | Symbol | No | Article title; always provide it |
| `featuredImage` | Link to Asset | No | Optional cover image |
| `description` | Text | No | Plain-text excerpt |
| `date` | Date | Yes | Explicit publication date; do not rely on the stale static default |
| `description_rich_text` | RichText | No | Article body |

The Contentful Management API credential is configured as a Windows user
environment variable and passed read-only locale, content-type, and entry
checks. The replacement Delivery key passed an entry read and is stored in the
ignored local `.env.development.local`; the legacy Delivery key was revoked.
The publisher implementation is
`package/scripts/contentful-publisher.js`; it requires a SHA-256 approval hash
bound to the exact draft, date, and target, checks for an exact-title duplicate,
uses the default Contentful locale, converts the supported Markdown subset to
Rich Text, sets an explicit publication date, and triggers a Netlify rebuild.
The scheduled runner never invokes it. The hook variable is configured, but
production write and rebuild behavior still require verification. Never place
the Management API token or build-hook URL in a `REACT_APP_*` variable or a
committed file.

---

## STEP 5: End with

```
---
Show the exact article, date, Contentful target, and production rebuild effect. Wait for the user's explicit yes before invoking the publisher for that exact content. Otherwise, save the draft locally; never treat earlier general authorization or a scheduled run as approval.

Suggested cover image prompt for generation:
[1-2 sentence prompt for creating a relevant cover image — describe the visual concept]

Want me to:
- Adjust the tone (more expert / more casual)
- Expand any section
- Write a shorter version
- Generate social media captions for this post
```
