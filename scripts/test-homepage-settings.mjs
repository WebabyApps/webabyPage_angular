// Run after npm run build:ssr with node scripts/test-homepage-settings.mjs
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { mkdtemp, rmdir } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const originalDirectory = process.cwd();
const directory = await mkdtemp(join(tmpdir(), 'webaby-settings-'));
const admin = 'carousel-test@example.invalid';
let server;

try {
  process.chdir(directory);
  Object.assign(process.env, { ADMIN_EMAIL: admin, DATABASE_URL: '', WEBABY_PG_SOCKET: '', PORT: '0' });

  const { app } = await import('../dist/webaby-angular/server/server.mjs');
  server = app().listen(0, '127.0.0.1');
  await once(server, 'listening');

  const url = `http://127.0.0.1:${server.address().port}/api/homepage-settings`;
  async function request(settings, status = 200, email = admin) {
    const response = await fetch(url, settings && {
      method: 'PUT',
      headers: { 'content-type': 'application/json', 'x-admin-email': email },
      body: JSON.stringify(settings),
    });
    const body = await response.json();
    assert.equal(response.status, status, JSON.stringify(body));
    return body;
  }

  const main = [
    'docuflow', 'bubble-world', 'basketball-shots', 'system-of-equations', 'abc-land',
    'lucky-draw', 'bibble-echo', 'socialmigrateai', 'music-colours', 'free-ride', 'planetlingua',
  ];
  const initial = await request();
  assert.deepEqual(initial.carouselProductSlugs, main);
  assert.deepEqual(initial.appsCarouselProductSlugs, ['aiexamtutor', 'aideveloper', 'logopeda-assist', 'ai-cost', ...main]);

  const appsOnly = { ...initial, appsCarouselProductSlugs: ['logopeda-assist', 'docuflow'] };
  assert.deepEqual(await request(appsOnly), appsOnly);
  assert.deepEqual(await request(), appsOnly);
  const separate = { ...appsOnly, carouselProductSlugs: ['ai-cost'] };
  assert.deepEqual(await request(separate), separate);
  assert.deepEqual(await request(), separate);

  await request(initial, 403, 'visitor@example.invalid');
  for (const key of ['carouselProductSlugs', 'appsCarouselProductSlugs']) {
    for (const invalid of [[], ['docuflow', 'unknown-product'], null]) {
      await request({ ...initial, [key]: invalid }, 400);
    }
  }
  assert.deepEqual(await request(), separate);

  const legacy = { ...separate, carouselProductSlugs: ['abc-land'] };
  delete legacy.appsCarouselProductSlugs;
  const expected = { ...legacy, appsCarouselProductSlugs: separate.appsCarouselProductSlugs };
  assert.deepEqual(await request(legacy), expected);
  assert.deepEqual(await request(), expected);
  console.log('Homepage settings passed for webaby.io and webabyapps.webaby.io');
} finally {
  server?.close();
  process.chdir(originalDirectory);
  await rmdir(directory);
}
