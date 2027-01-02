// Run after npm run build with node scripts/test-product-privacy.mjs
import assert from 'node:assert/strict';
import { once } from 'node:events';

Object.assign(process.env, { DATABASE_URL: '', WEBABY_PG_SOCKET: '' });
const { app } = await import('../dist/webaby-angular/server/server.mjs');
const server = app().listen(0, '127.0.0.1');
await once(server, 'listening');

async function render(path) {
  const response = await fetch(`http://127.0.0.1:${server.address().port}${path}`);
  assert.equal(response.status, 200, path);
  return response.text();
}

try {
  const products = {
    aiexamtutor: 'Egzaminy bez Spiny',
    aideveloper: 'AI Developer',
    'logopeda-assist': 'Miologopeda',
    'ai-cost': 'AIGateway-X',
  };
  const labels = { pl: 'Polityka prywatności', en: 'Privacy policy', de: 'Datenschutzerklärung' };
  for (const [lang, label] of Object.entries(labels)) {
    for (const [slug, name] of Object.entries(products)) {
      const path = `/${lang}/products/${slug}`;
      const product = await render(path);
      assert.ok(product.includes(`href="${path}/privacy-policy"`), path);
      if (slug === 'aiexamtutor') assert.ok(product.includes('aiexamtutor/graduate.svg'));
      const html = await render(path + '/privacy-policy');
      const body = html.match(/<article\b[^>]*>(.*?)<\/article>/s)?.[1];
      assert.ok(body?.includes(name) && body.includes(label), path);
      assert.ok(body.includes(`href="/${lang}#contact"`), path);
      assert.doesNotMatch(body, /{{|2024|slug:/);
      if (slug === 'aiexamtutor') {
        for (const text of ['mailto:contact@webaby.io', 'Webaby sp. z o.o.', 'OpenAI', 'Google Cloud', 'Usuń konto']) assert.ok(body.includes(text), `${path}: ${text}`);
      }
    }
  }
  assert.match(await render('/products/aiexamtutor/privacy-policy'), /<h1[^>]*>Privacy policy for Egzaminy bez Spiny/);
  assert.match(await render('/pl/products/music-colours/privacy-policy'), /Music Colours nie zbiera/);
  assert.match(await render('/pl/products/docuflow/privacy-policy'), /<h1[^>]*>Polityka Prywatności dla DocuFlow/);
  console.log('Product privacy links, translations, custom policies and fallback passed.');
} finally {
  server.close();
}
