-- Both sites run this migration. Initialise only the new Webaby Apps selection.
begin;

alter table public.homepage_settings
  add column if not exists apps_carousel_product_slugs text[];

update public.homepage_settings
set apps_carousel_product_slugs = array(
      select slug
      from unnest(array['aideveloper', 'logopeda-assist', 'ai-cost']) as slug
      where slug <> all(carousel_product_slugs)
    ) || carousel_product_slugs
where apps_carousel_product_slugs is null;

alter table public.homepage_settings
  alter column apps_carousel_product_slugs set not null,
  alter column apps_carousel_product_slugs set default array[
    'aideveloper',
    'logopeda-assist',
    'ai-cost',
    'docuflow',
    'bubble-world',
    'basketball-shots',
    'system-of-equations',
    'abc-land',
    'lucky-draw',
    'bibble-echo',
    'socialmigrateai',
    'music-colours',
    'free-ride',
    'planetlingua'
  ]::text[];

commit;
