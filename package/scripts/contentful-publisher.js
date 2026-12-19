'use strict';

const fs = require('node:fs');
const crypto = require('node:crypto');
const { URL, URLSearchParams } = require('node:url');

const CONTENTFUL_API = 'https://api.contentful.com';
const DEFAULT_SPACE_ID = 'as5c0n8s85du';
const DEFAULT_ENVIRONMENT = 'master';
const CONTENT_TYPE = 'blogPost';

function createSlug(title) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function createApprovalHash(draft, publicationDate, {
  spaceId = DEFAULT_SPACE_ID,
  environment = DEFAULT_ENVIRONMENT,
  buildHookUrl = ''
} = {}) {
  const validated = validateDraft(draft, publicationDate);
  const approvalPayload = {
    title: validated.title,
    slug: validated.slug,
    description: validated.description,
    markdown: validated.markdown,
    publicationDate,
    spaceId,
    environment,
    buildHookUrl
  };
  return crypto.createHash('sha256').update(JSON.stringify(approvalPayload), 'utf8').digest('hex');
}

function textNode(value, marks = []) {
  return { nodeType: 'text', value, marks, data: {} };
}

function inlineContent(text) {
  const content = [];
  const pattern = /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)|\*\*([^*]+)\*\*|\*([^*]+)\*|`([^`]+)`/g;
  let cursor = 0;
  let match;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > cursor) {
      content.push(textNode(text.slice(cursor, match.index)));
    }

    if (match[1]) {
      const uri = new URL(match[2]);
      if (uri.protocol !== 'http:' && uri.protocol !== 'https:') {
        throw new Error('Blog links must use HTTP or HTTPS.');
      }
      content.push({
        nodeType: 'hyperlink',
        data: { uri: uri.href },
        content: [textNode(match[1])]
      });
    } else {
      const value = match[3] || match[4] || match[5];
      const type = match[3] ? 'bold' : match[4] ? 'italic' : 'code';
      content.push(textNode(value, [{ type }]));
    }

    cursor = pattern.lastIndex;
  }

  if (cursor < text.length) {
    content.push(textNode(text.slice(cursor)));
  }

  return content.length ? content : [textNode(text)];
}

function paragraph(text) {
  return { nodeType: 'paragraph', data: {}, content: inlineContent(text) };
}

function markdownToRichText(markdown) {
  if (typeof markdown !== 'string' || !markdown.trim()) {
    throw new Error('Blog Markdown is empty.');
  }
  if (markdown.length > 40000) {
    throw new Error('Blog Markdown exceeds the 40,000 character limit.');
  }
  if (/^\s*(?:```|~~~|>|!\[|\|)/m.test(markdown) || /<\s*\/?\s*[a-z][^>]*>/i.test(markdown)) {
    throw new Error('Blog Markdown contains an unsupported block (code, quote, image, table, or HTML).');
  }

  const lines = markdown.replace(/\r\n?/g, '\n').split('\n');
  const content = [];
  let index = 0;

  const isBlockStart = (line) =>
    /^#{1,3}\s/.test(line) ||
    /^(?:[-*+])\s+/.test(line) ||
    /^\d+\.\s+/.test(line);

  while (index < lines.length) {
    const line = lines[index].trim();
    if (!line) {
      index += 1;
      continue;
    }

    if (/^#\s/.test(line)) {
      throw new Error('Blog Markdown must not include an H1 title.');
    }

    const heading = /^(#{2,3})\s+(.+)$/.exec(line);
    if (heading) {
      content.push({
        nodeType: heading[1].length === 2 ? 'heading-2' : 'heading-3',
        data: {},
        content: inlineContent(heading[2].trim())
      });
      index += 1;
      continue;
    }

    if (/^\s{2,}(?:[-*+]|\d+\.)\s+/.test(lines[index])) {
      throw new Error('Nested Markdown lists are not supported.');
    }

    const unorderedItem = /^[-*+]\s+(.+)$/.exec(line);
    const orderedItem = /^\d+\.\s+(.+)$/.exec(line);
    if (unorderedItem || orderedItem) {
      const listType = unorderedItem ? 'unordered-list' : 'ordered-list';
      const itemPattern = unorderedItem ? /^[-*+]\s+(.+)$/ : /^\d+\.\s+(.+)$/;
      const items = [];

      while (index < lines.length) {
        if (/^\s{2,}(?:[-*+]|\d+\.)\s+/.test(lines[index])) {
          throw new Error('Nested Markdown lists are not supported.');
        }
        const itemLine = lines[index].trim();
        const item = itemPattern.exec(itemLine);
        if (!item) {
          break;
        }
        items.push({
          nodeType: 'list-item',
          data: {},
          content: [paragraph(item[1])]
        });
        index += 1;
      }

      content.push({ nodeType: listType, data: {}, content: items });
      continue;
    }

    const paragraphLines = [line];
    index += 1;
    while (index < lines.length && lines[index].trim() && !isBlockStart(lines[index].trim())) {
      paragraphLines.push(lines[index].trim());
      index += 1;
    }
    content.push(paragraph(paragraphLines.join(' ')));
  }

  if (!content.length) {
    throw new Error('Blog Markdown did not contain any publishable content.');
  }

  return { nodeType: 'document', data: {}, content };
}

function validateDraft(draft, publicationDate) {
  if (!draft || typeof draft !== 'object') {
    throw new Error('Blog draft is missing.');
  }
  const title = typeof draft.title === 'string' ? draft.title.trim() : '';
  const slug = typeof draft.slug === 'string' ? draft.slug.trim() : '';
  const description = typeof draft.description === 'string' ? draft.description.trim() : '';
  const markdown = typeof draft.markdown === 'string' ? draft.markdown.trim() : '';

  if (title.length < 20 || title.length > 100) {
    throw new Error('Blog title must be between 20 and 100 characters.');
  }
  if (!slug || slug.length > 80 || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    throw new Error('Blog slug is invalid.');
  }
  if (createSlug(title) !== slug) {
    throw new Error('Blog slug must match the site URL derived from its title.');
  }
  if (description.length < 80 || description.length > 180) {
    throw new Error('Blog excerpt must be between 80 and 180 characters.');
  }
  const parsedDate = /^\d{4}-\d{2}-\d{2}$/.test(publicationDate)
    ? new Date(`${publicationDate}T00:00:00Z`)
    : null;
  if (!parsedDate || Number.isNaN(parsedDate.getTime()) || parsedDate.toISOString().slice(0, 10) !== publicationDate) {
    throw new Error('Publication date must use YYYY-MM-DD.');
  }

  const richText = markdownToRichText(markdown);
  return { title, slug, description, markdown, richText };
}

async function contentfulRequest(fetchImpl, url, options, action) {
  let response;
  try {
    response = await fetchImpl(url, options);
  } catch {
    throw new Error(`Contentful ${action} request failed to connect.`);
  }
  if (!response.ok) {
    throw new Error(`Contentful ${action} request failed (HTTP ${response.status}).`);
  }
  return response.json();
}

async function publishContentfulBlog({
  draft,
  publicationDate,
  approvedDraftSha256,
  token,
  buildHookUrl,
  spaceId = DEFAULT_SPACE_ID,
  environment = DEFAULT_ENVIRONMENT,
  fetchImpl = global.fetch
}) {
  const validated = validateDraft(draft, publicationDate);
  const expectedApprovalHash = createApprovalHash(draft, publicationDate, {
    spaceId,
    environment,
    buildHookUrl
  });
  if (approvedDraftSha256 !== expectedApprovalHash) {
    throw new Error('Publishing requires explicit approval of the exact draft, publication date, and configured target.');
  }
  if (!token) {
    throw new Error('CONTENTFUL_MANAGEMENT_ACCESS_TOKEN is not configured.');
  }
  if (!fetchImpl) {
    throw new Error('This Node.js runtime does not provide fetch.');
  }
  if (!buildHookUrl) {
    throw new Error('NETLIFY_BUILD_HOOK_URL is not configured; refusing to publish without a site rebuild path.');
  }

  let hook;
  try {
    hook = new URL(buildHookUrl);
  } catch {
    throw new Error('NETLIFY_BUILD_HOOK_URL is invalid.');
  }
  if (hook.protocol !== 'https:' || hook.hostname !== 'api.netlify.com' || !hook.pathname.startsWith('/build_hooks/')) {
    throw new Error('NETLIFY_BUILD_HOOK_URL must be an HTTPS Netlify build hook URL.');
  }

  const base = `${CONTENTFUL_API}/spaces/${encodeURIComponent(spaceId)}/environments/${encodeURIComponent(environment)}`;
  const headers = {
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/vnd.contentful.management.v1+json'
  };
  const locales = await contentfulRequest(
    fetchImpl,
    `${base}/locales`,
    { headers },
    'locale lookup'
  );
  const defaultLocale = Array.isArray(locales.items) && locales.items.find((locale) => locale.default);
  if (!defaultLocale || !defaultLocale.code) {
    throw new Error('Contentful did not return a default locale.');
  }
  const locale = defaultLocale.code;

  const query = new URLSearchParams({
    content_type: CONTENT_TYPE,
    'fields.title': validated.title,
    locale,
    limit: '1'
  });
  const existing = await contentfulRequest(
    fetchImpl,
    `${base}/entries?${query.toString()}`,
    { headers },
    'duplicate check'
  );
  if (Array.isArray(existing.items) && existing.items.length > 0) {
    return {
      status: 'duplicate',
      existingEntryId: existing.items[0].sys && existing.items[0].sys.id
    };
  }

  const entry = await contentfulRequest(
    fetchImpl,
    `${base}/entries`,
    {
      method: 'POST',
      headers: { ...headers, 'X-Contentful-Content-Type': CONTENT_TYPE },
      body: JSON.stringify({
        fields: {
          title: { [locale]: validated.title },
          description: { [locale]: validated.description },
          date: { [locale]: publicationDate },
          description_rich_text: { [locale]: validated.richText }
        }
      })
    },
    'entry creation'
  );
  const entryId = entry.sys && entry.sys.id;
  const version = entry.sys && entry.sys.version;
  if (!entryId || !version) {
    throw new Error('Contentful created an entry but returned no publishable version.');
  }

  await contentfulRequest(
    fetchImpl,
    `${base}/entries/${encodeURIComponent(entryId)}/published`,
    {
      method: 'PUT',
      headers: { ...headers, 'X-Contentful-Version': String(version) }
    },
    `publish for entry ${entryId}`
  );

  let buildResponse;
  try {
    buildResponse = await fetchImpl(buildHookUrl, { method: 'POST' });
  } catch {
    throw new Error(`Contentful entry ${entryId} was published, but the Netlify build hook could not be reached.`);
  }
  if (!buildResponse.ok) {
    throw new Error(`Contentful entry ${entryId} was published, but the Netlify build hook failed (HTTP ${buildResponse.status}).`);
  }

  return { status: 'published', entryId, title: validated.title, slug: validated.slug };
}

async function main() {
  if (process.argv[2] === '--hash') {
    const requestPath = process.argv[3];
    if (!requestPath) {
      throw new Error('A publish request JSON path is required after --hash.');
    }
    const request = JSON.parse(fs.readFileSync(requestPath, 'utf8'));
    const hash = createApprovalHash(request.draft, request.publicationDate, {
      spaceId: process.env.CONTENTFUL_SPACE_ID || DEFAULT_SPACE_ID,
      environment: process.env.CONTENTFUL_ENVIRONMENT || DEFAULT_ENVIRONMENT,
      buildHookUrl: process.env.NETLIFY_BUILD_HOOK_URL || ''
    });
    process.stdout.write(`${hash}\n`);
    return;
  }

  const requestPath = process.argv[2];
  const approvalFlag = process.argv[3];
  const approvedDraftSha256 = process.argv[4];
  if (!requestPath || approvalFlag !== '--approved-sha256' || !/^[\da-f]{64}$/.test(approvedDraftSha256 || '')) {
    throw new Error('Use <request.json> --approved-sha256 <hash> only after approving the exact article and production rebuild.');
  }
  const request = JSON.parse(fs.readFileSync(requestPath, 'utf8'));
  const result = await publishContentfulBlog({
    draft: request.draft,
    publicationDate: request.publicationDate,
    approvedDraftSha256,
    token: process.env.CONTENTFUL_MANAGEMENT_ACCESS_TOKEN,
    buildHookUrl: process.env.NETLIFY_BUILD_HOOK_URL,
    spaceId: process.env.CONTENTFUL_SPACE_ID || DEFAULT_SPACE_ID,
    environment: process.env.CONTENTFUL_ENVIRONMENT || DEFAULT_ENVIRONMENT
  });
  process.stdout.write(`${JSON.stringify(result)}\n`);
}

if (require.main === module) {
  main().catch((error) => {
    process.stderr.write(`${error.message}\n`);
    process.exitCode = 1;
  });
}

module.exports = { createApprovalHash, createSlug, markdownToRichText, publishContentfulBlog, validateDraft };
