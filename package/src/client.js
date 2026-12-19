import { createClient } from 'contentful';

const space = process.env.REACT_APP_CONTENTFUL_SPACE;
const accessToken = process.env.REACT_APP_CONTENTFUL_ACCESS_TOKEN;
const environment = process.env.REACT_APP_CONTENTFUL_ENVIRONMENT || 'master';

if (!space || !accessToken) {
  throw new Error(
    'Contentful configuration is incomplete. Set REACT_APP_CONTENTFUL_SPACE and REACT_APP_CONTENTFUL_ACCESS_TOKEN.'
  );
}

export const client = createClient({
  space,
  accessToken,
  environment
});
