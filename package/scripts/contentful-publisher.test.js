'use strict';

const assert = require('node:assert/strict');
const test = require('node:test');
const { URL } = require('node:url');
const { createApprovalHash, createSlug, markdownToRichText, publishContentfulBlog, validateDraft } = require('./contentful-publisher');

const draft = {
  slug: 'small-mumbai-home-design-a-practical-planning-guide',
  title: 'Small Mumbai Home Design: A Practical Planning Guide',
  description: 'Plan a small Mumbai home with practical layout, storage and lighting choices that make everyday use easier without relying on unsupported renovation claims.',
  markdown: '## Start with the layout\n\nUse **clear zones** and [measure the room](https://example.com/guide) before choosing furniture.\n\n- Keep paths open\n- Measure large pieces first'
};
const publicationDate = '2026-12-19';
const buildHookUrl = 'https://api.netlify.com/build_hooks/test-id';
const approvalHash = createApprovalHash(draft, publicationDate, { buildHookUrl });

function response(body, status = 200) {
  return {
    ok: status >= 200 && status < 300,
    status,
    json: async () => body
  };
}

test('creates Contentful Rich Text for headings, formatting, links, and lists', () => {
  const document = markdownToRichText(draft.markdown);

  assert.equal(document.nodeType, 'document');
  assert.equal(document.content[0].nodeType, 'heading-2');
  assert.equal(document.content[1].nodeType, 'paragraph');
  assert.equal(document.content[1].content[1].marks[0].type, 'bold');
  assert.equal(document.content[1].content[3].nodeType, 'hyperlink');
  assert.equal(document.content[2].nodeType, 'unordered-list');
  assert.equal(document.content[2].content.length, 2);
});

test('rejects markdown that cannot be represented safely by the supported Rich Text converter', () => {
  assert.throws(() => markdownToRichText('| a | b |\n|---|---|\n| 1 | 2 |'), /unsupported block/);
  assert.throws(() => markdownToRichText('# H1 in body'), /must not include an H1/);
});

test('derives slugs using the same rules as the React blog route', () => {
  assert.equal(createSlug(draft.title), draft.slug);
});

test('rejects invalid publication dates and nested lists before making API calls', () => {
  assert.throws(() => validateDraft(draft, '2026-02-31'), /YYYY-MM-DD/);
  assert.throws(() => markdownToRichText('- parent\n  - child'), /Nested Markdown lists/);
});

test('requires approval of the exact draft before making Contentful requests', async () => {
  let requestCount = 0;
  await assert.rejects(
    publishContentfulBlog({
      draft,
      publicationDate,
      token: 'test-token',
      buildHookUrl,
      fetchImpl: async () => {
        requestCount += 1;
        return response({});
      }
    }),
    /explicit approval of the exact draft/
  );
  assert.equal(requestCount, 0);
});

test('requires a configured Netlify build hook after the exact draft is approved', async () => {
  let requestCount = 0;
  await assert.rejects(
    publishContentfulBlog({
      draft,
      publicationDate,
      approvedDraftSha256: createApprovalHash(draft, publicationDate),
      token: 'test-token',
      fetchImpl: async () => {
        requestCount += 1;
        return response({});
      }
    }),
    /NETLIFY_BUILD_HOOK_URL is not configured/
  );
  assert.equal(requestCount, 0);
});

test('does not accept approval for a different version of the draft', async () => {
  let requestCount = 0;
  await assert.rejects(
    publishContentfulBlog({
      draft: { ...draft, description: `${draft.description} Updated.` },
      publicationDate,
      approvedDraftSha256: approvalHash,
      token: 'test-token',
      buildHookUrl,
      fetchImpl: async () => {
        requestCount += 1;
        return response({});
      }
    }),
    /explicit approval of the exact draft/
  );
  assert.equal(requestCount, 0);
});

test('publishes a validated entry and triggers the Netlify build hook', async () => {
  const calls = [];
  const fetchImpl = async (input, options = {}) => {
    const url = new URL(input);
    calls.push({ url, options });

    if (url.pathname.endsWith('/locales')) {
      return response({ items: [{ code: 'en-US', default: true }] });
    }
    if (url.hostname === 'api.netlify.com') {
      return response({});
    }
    if (options.method === 'POST' && url.pathname.endsWith('/entries')) {
      return response({ sys: { id: 'entry-123', version: 1 } }, 201);
    }
    if (options.method === 'PUT' && url.pathname.endsWith('/published')) {
      return response({ sys: { id: 'entry-123', version: 2 } });
    }
    if (url.pathname.endsWith('/entries')) {
      return response({ items: [] });
    }
    throw new Error('Unexpected mocked request.');
  };

  const result = await publishContentfulBlog({
    draft,
    publicationDate,
    approvedDraftSha256: approvalHash,
    token: 'test-token',
    buildHookUrl,
    fetchImpl
  });

  assert.equal(result.status, 'published');
  assert.equal(result.entryId, 'entry-123');
  assert.equal(calls.filter((call) => call.url.hostname === 'api.netlify.com').length, 1);
  assert.equal(calls.find((call) => call.options.method === 'POST' && call.url.hostname === 'api.contentful.com').options.headers['X-Contentful-Content-Type'], 'blogPost');
});

test('does not create or publish a duplicate title', async () => {
  const calls = [];
  const fetchImpl = async (input, options = {}) => {
    const url = new URL(input);
    calls.push({ url, options });

    if (url.pathname.endsWith('/locales')) {
      return response({ items: [{ code: 'en-US', default: true }] });
    }
    if (url.pathname.endsWith('/entries')) {
      return response({ items: [{ sys: { id: 'existing-entry' } }] });
    }
    throw new Error('Unexpected mocked request.');
  };

  const result = await publishContentfulBlog({
    draft,
    publicationDate,
    approvedDraftSha256: approvalHash,
    token: 'test-token',
    buildHookUrl,
    fetchImpl
  });

  assert.deepEqual(result, { status: 'duplicate', existingEntryId: 'existing-entry' });
  assert.equal(calls.length, 2);
});
