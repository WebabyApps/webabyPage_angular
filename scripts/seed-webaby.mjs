// Emit SQL for a new, empty Webaby database. Run with Node 22 and pipe to psql.
import { BLOG_POSTS, MEETUP_EVENTS } from "../src/app/content/content.seed.ts";
if (MEETUP_EVENTS.length) throw new Error('Review event imports before seeding.');
const data = Buffer.from(JSON.stringify(BLOG_POSTS)).toString('base64');
console.log(`
begin;
insert into public.blog_posts (slug, title, excerpt, body, category, tags, author_name, image_url, published_at)
select slug, title, excerpt, body, category, tags, author, "imageUrl", "publishedAt"
from jsonb_to_recordset(convert_from(decode('${data}', 'base64'), 'UTF8')::jsonb)
as posts(slug text, title text, excerpt text, body text[], category text, tags text[], author text, "imageUrl" text, "publishedAt" timestamptz)
on conflict (slug) do nothing;
insert into public.homepage_settings (id, hero_variant) values (1, 'apps') on conflict (id) do nothing;
commit;
select count(*) as posts from public.blog_posts;
select cardinality(carousel_product_slugs) as www, cardinality(apps_carousel_product_slugs) as apps from public.homepage_settings;
`);
