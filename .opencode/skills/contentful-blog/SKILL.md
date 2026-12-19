---
name: contentful-blog
version: 1.0.0
description: |
  Turn verified research and approved business context into useful, original blog drafts for Contentful.
  Takes any input (URL, article text, notes, video transcript, competitor post,
  topic idea) and develops it into original content, then fills in
  all fields for the Contentful Blog Post content type: title, description (excerpt),
  date, featured image alt text, and full article content formatted for Contentful's
  Rich Text editor. This project authorizes autonomous publication after quality checks pass.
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

Uses verified research and approved business facts to produce a complete Contentful
blog entry. This project authorizes autonomous publishing after quality checks pass.

**The user provides a topic, source material, or notes. Return a factual, original draft.**

---

## STEP 1: Understand the Input

The user will send one or more of:
- A URL to rewrite/research
- Raw article text or notes
- A topic/idea to write about
- A competitor post to beat
- A video transcript
- A mix of the above

If a URL is provided, use it as research and verify material claims with primary or authoritative sources.
If it's a topic idea, research 2-3 authoritative sources first. Do not copy or closely paraphrase a source article.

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
Every post follows this flow:
1. **Hook** — counterintuitive claim, shocking stat, or relatable pain. No warm-up.
2. **Promise** — one sentence: what the reader walks away with
3. **Body** — 3-7 H2 sections, each with a point + actionable content
4. **Closing** — what to do next. Strong opinion or concrete first step.

### Length by category:
- **Article:** 800-1200 words
- **Guide:** 1500-2500 words (step-by-step, numbered lists, real examples)
- **Template:** 600-900 words (what it does + exactly how to use it)

---

## STEP 3: Output — All Fields for Contentful Blog Post

Output in this exact format, ready to copy-paste into Contentful:

---

## CONTENTFUL FIELDS

### `title` (Text)
```
[Clear, specific, benefit-driven title. 50-65 chars. No clickbait.]
```

### `description` (Text — short excerpt)
```
[2-3 sentences. What the post is about + what the reader gets. 120-160 chars.]
```

### `date` (Date)
```
[Today's date in YYYY-MM-DD format, or the date the user specifies.]
```

### `featuredImage` (Asset)
```
UPLOAD: [Describe what kind of featured image to upload]
ALT TEXT: [Descriptive alt text for the image. Include primary keyword naturally.]
```

---

## SEO RECOMMENDATIONS
_(Contentful doesn't have built-in SEO fields — use these for your SEO plugin or meta tags)_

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

## `description_rich_text` (Rich Text — Full Article Content)

Contentful Rich Text supports: headings (H1-H6), bold, italic, underline, code, superscript, subscript, strikethrough, ordered/unordered lists, horizontal rules, blockquotes, tables, hyperlinks (URL, entry, asset), embedded assets (inline/block), embedded entries (inline/block).

Paste the content below using this Markdown-like format — it maps directly to Contentful Rich Text nodes:

```
[Full article content.

Rules:
- Start directly — no "In this article we will..." intro
- H2 for main sections, H3 for subsections
- Use **bold** for key terms and important points
- Use bullet lists for steps, tool lists, comparisons
- Use numbered lists for sequential steps
- Include code blocks if the topic involves code/templates/workflows
- Add [internal link suggestions] in brackets where relevant posts exist
- No H1 in the content — the title field handles that
- End with a "Next Steps" or "What to Do Now" section
- Last paragraph: point to related content or a concrete action naturally

When pasting into Contentful Rich Text editor:
- Headings map to Heading nodes
- **bold** maps to Bold marks
- *italic* maps to Italic marks
- `code` maps to Code marks
- - bullet items map to Unordered List
- 1. numbered items map to Ordered List
- > blockquotes map to Quote nodes
- --- maps to Horizontal Rule
- Tables paste directly
- Links paste as Hyperlink nodes
- Images should be uploaded as Assets and embedded as Asset blocks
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

---

## STEP 5: End with

```
---
When the project brief authorizes publication and the Contentful write connection is available, publish the verified article without requesting per-article approval. Otherwise, save the draft locally and name the missing access or capability.

Suggested cover image prompt for generation:
[1-2 sentence prompt for creating a relevant cover image — describe the visual concept]

Want me to:
- Adjust the tone (more expert / more casual)
- Expand any section
- Write a shorter version
- Generate social media captions for this post
```
