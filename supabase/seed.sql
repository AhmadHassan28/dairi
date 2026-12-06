-- DEMO SEED ONLY. Replace prices, dates, codes, stock, claims and storage notes
-- with verified production records before launch.

insert into public.categories(slug, name, description, image_src, sort_order) values
  ('fresh-cream', 'Fresh Cream', 'Thick malai, Lahore morning drop.', '/images/stitch/fresh-cream.jpg', 1),
  ('artisan-butter', 'Artisan Butter', 'Unsalted or lightly salted butter in two pack sizes.', '/images/stitch/butter.jpg', 2),
  ('desi-ghee', 'Desi Ghee', 'Slow-simmered golden danedar in protective glass jars.', '/images/stitch/desi-ghee.jpg', 3),
  ('raw-honey', 'Raw Honey', 'Sidr and Wildflower harvests in three glass jar sizes.', '/images/stitch/sidr-honey.jpg', 4)
on conflict (slug) do update set name = excluded.name, description = excluded.description, image_src = excluded.image_src, sort_order = excluded.sort_order;

insert into public.products(category_id, slug, name, description, short_tagline, fulfillment_zone, image_src, image_alt, ingredients, origin_or_process_note, storage_short, shelf_life, infant_warning)
select c.id, x.slug, x.name, x.description, x.short_tagline, x.zone::public.fulfillment_zone, x.image_src, x.image_alt, x.ingredients, x.process_note, x.storage_note, x.shelf_life, x.infant_warning
from (values
  ('fresh-cream','Fresh Cream','DEMO: rich dairy cream packed cold for Lahore.','Thick malai, Lahore morning drop','lahore_cold_chain','/images/stitch/fresh-cream.jpg','Dairi Fresh Cream tub','DEMO: confirm ingredients. Contains milk.','DEMO: confirm production process.','DEMO: keep chilled at 2–4°C.','5 days chilled (demo)',null),
  ('artisan-butter','Butter','DEMO: unsalted or lightly salted butter packed cold for Lahore.','Unsalted or lightly salted block','lahore_cold_chain','/images/stitch/butter.jpg','Dairi Butter block','DEMO: confirm ingredients. Contains milk.','DEMO: confirm churn process.','DEMO: keep chilled at 2–4°C.','14 days chilled (demo)',null),
  ('desi-ghee','Pure Desi Ghee','DEMO: ghee packed in protective glass jars.','Slow-simmered golden danedar','nationwide','/images/stitch/desi-ghee.jpg','Dairi Pure Desi Ghee jar','DEMO: confirm ingredients. Contains milk.','DEMO: confirm origin and process.','DEMO: cool, dry place.','12 months (demo)',null),
  ('sidr-honey','Sidr Honey','DEMO: Sidr honey in protective glass jars.','Sidr seasonal harvest','nationwide','/images/stitch/sidr-honey.jpg','Dairi Sidr Honey jar','DEMO: confirm ingredient declaration.','DEMO: confirm harvest region and claims.','DEMO: away from direct sunlight.','24 months (demo)','Do not feed honey to infants under 12 months.'),
  ('wildflower-honey','Wildflower Honey','DEMO: Wildflower honey in protective glass jars.','Bright everyday wildflower harvest','nationwide','/images/stitch/wildflower-honey.jpg','Dairi Wildflower Honey jar','DEMO: confirm ingredient declaration.','DEMO: confirm harvest region and claims.','DEMO: away from direct sunlight.','24 months (demo)','Do not feed honey to infants under 12 months.')
) as x(slug,name,description,short_tagline,zone,image_src,image_alt,ingredients,process_note,storage_note,shelf_life,infant_warning)
join public.categories c on c.slug = case when x.slug in ('sidr-honey','wildflower-honey') then 'raw-honey' else x.slug end
on conflict (slug) do update set name=excluded.name, description=excluded.description, short_tagline=excluded.short_tagline, fulfillment_zone=excluded.fulfillment_zone, image_src=excluded.image_src, image_alt=excluded.image_alt, ingredients=excluded.ingredients, origin_or_process_note=excluded.origin_or_process_note, storage_short=excluded.storage_short, shelf_life=excluded.shelf_life, infant_warning=excluded.infant_warning;

insert into public.product_variants(product_id, size, option_label, option_value, price_rupees)
select p.id, x.size, x.option_label, x.option_value, x.price_rupees
from (values
  ('fresh-cream','250g',null,null,420), ('fresh-cream','500g',null,null,760),
  ('artisan-butter','250g','Style','Unsalted',680), ('artisan-butter','500g','Style','Unsalted',1250),
  ('artisan-butter','250g','Style','Lightly Salted',680), ('artisan-butter','500g','Style','Lightly Salted',1250),
  ('desi-ghee','500g',null,null,1850), ('desi-ghee','1kg',null,null,3400),
  ('sidr-honey','250g',null,null,1500), ('sidr-honey','500g',null,null,2750), ('sidr-honey','1kg',null,null,5100),
  ('wildflower-honey','250g',null,null,1150), ('wildflower-honey','500g',null,null,2100), ('wildflower-honey','1kg',null,null,3900)
) as x(product_slug,size,option_label,option_value,price_rupees)
join public.products p on p.slug = x.product_slug
on conflict do nothing;

insert into public.batches(variant_id, batch_code, production_or_harvest_date, expires_at, storage_note, stock_units)
select pv.id, 'DEMO-' || upper(replace(p.slug, '-', '_')) || '-' || replace(pv.size, 'kg', 'KG'),
  case when p.slug='fresh-cream' then date '2026-12-04' when p.slug='artisan-butter' then date '2026-12-03' when p.slug='desi-ghee' then date '2026-11-28' when p.slug='sidr-honey' then date '2026-11-20' else date '2026-11-22' end,
  case when p.slug='fresh-cream' then date '2026-12-09' when p.slug='artisan-butter' then date '2026-12-17' when p.slug='desi-ghee' then date '2028-11-28' when p.slug='sidr-honey' then date '2028-11-20' else date '2028-11-22' end,
  'DEMO: replace with verified storage guidance before launch.', 24
from public.product_variants pv join public.products p on p.id = pv.product_id
on conflict (variant_id, batch_code) do nothing;

select public.generate_upcoming_delivery_slots(7);
