import React from 'react';
import { renderToString } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import AppContent from './AppContent.jsx';
import { getPageMeta, renderHeadTags } from './seo/meta.js';
import { getPublicRoutes, generateSitemapXml } from './utils/seoStorage.js';

export function render(url) {
  const html = renderToString(
    <MemoryRouter initialEntries={[url]}>
      <AppContent />
    </MemoryRouter>
  );
  const head = renderHeadTags(getPageMeta(url));
  return { html, head };
}

export { getPublicRoutes, generateSitemapXml };
