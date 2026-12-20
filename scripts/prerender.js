// Static pre-rendering (SSG) for Nexivo.
// Runs after `vite build`. For every public route it writes dist/<route>/index.html
// with the page content and that page's own title, description, canonical and schema.
// It also writes dist/404.html (served for unknown URLs with a real 404 status)
// and dist/sitemap.xml, both built from the live service and blog data.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.resolve(rootDir, 'dist');
const HEAD_MARKER = '<!--page-head-->';
const ROOT_MARKER = '<div id="root"></div>';

function writePage(filePath, template, { html, head }) {
  const page = template
    .replace(HEAD_MARKER, head)
    .replace(ROOT_MARKER, `<div id="root">${html}</div>`);
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, page, 'utf-8');
}

async function prerender() {
  console.log('\nStarting Nexivo static pre-rendering...\n');

  const templatePath = path.resolve(distDir, 'index.html');
  if (!fs.existsSync(templatePath)) {
    console.error('dist/index.html not found. Run "vite build" first.');
    process.exit(1);
  }

  const template = fs.readFileSync(templatePath, 'utf-8');
  if (!template.includes(HEAD_MARKER) || !template.includes(ROOT_MARKER)) {
    console.error(`index.html must contain ${HEAD_MARKER} and ${ROOT_MARKER}.`);
    process.exit(1);
  }

  const vite = await createServer({
    root: rootDir,
    server: { middlewareMode: true },
    appType: 'custom',
    logLevel: 'error',
  });

  try {
    const { render, getPublicRoutes, generateSitemapXml } = await vite.ssrLoadModule('/src/entry-server.jsx');
    const routes = getPublicRoutes();

    for (const { url } of routes) {
      const filePath = url === '/'
        ? path.resolve(distDir, 'index.html')
        : path.resolve(distDir, url.slice(1), 'index.html');
      writePage(filePath, template, render(url));
      console.log(`  [SSG] ${url} -> ${path.relative(rootDir, filePath)}`);
    }

    // Admin shell: no pre-rendered content (the editor loads after the GitHub sign-in check).
    writePage(path.resolve(distDir, 'admin', 'index.html'), template, { html: '', head: render('/admin').head });
    console.log('  [SSG] /admin -> dist/admin/index.html (empty shell, noindex)');

    // 404 page: rendered from the NotFound route, marked noindex.
    writePage(path.resolve(distDir, '404.html'), template, render('/__not-found__'));
    console.log('  [SSG] 404 -> dist/404.html');

    fs.writeFileSync(path.resolve(distDir, 'sitemap.xml'), generateSitemapXml(), 'utf-8');
    console.log(`  [SSG] sitemap.xml (${routes.length} URLs)`);

    console.log(`\nPre-rendered ${routes.length} pages, a 404 page and the sitemap.`);
  } catch (err) {
    console.error('Error during pre-rendering:', err);
    process.exitCode = 1;
  } finally {
    await vite.close();
  }
}

prerender();
