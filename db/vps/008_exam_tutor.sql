-- Apply once after both web services support the new product.
begin;
alter table public.homepage_settings
  alter column apps_carousel_product_slugs set default array[
    'aiexamtutor', 'aideveloper', 'logopeda-assist', 'ai-cost', 'docuflow',
    'bubble-world', 'basketball-shots', 'system-of-equations', 'abc-land',
    'lucky-draw', 'bibble-echo', 'socialmigrateai', 'music-colours',
    'free-ride', 'planetlingua'
  ]::text[];

update public.homepage_settings
set apps_carousel_product_slugs = array_prepend('aiexamtutor'::text, apps_carousel_product_slugs)
where id = 1 and not ('aiexamtutor' = any(apps_carousel_product_slugs))
returning cardinality(carousel_product_slugs) as www, cardinality(apps_carousel_product_slugs) as apps;
commit;
