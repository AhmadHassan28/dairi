create extension if not exists pgcrypto;

create type public.fulfillment_zone as enum ('lahore_cold_chain', 'nationwide');
create type public.supported_city as enum ('Lahore', 'Islamabad', 'Rawalpindi', 'Karachi');
create type public.order_status as enum (
  'pending_confirmation', 'pending_payment', 'confirmed', 'preparing',
  'out_for_delivery', 'delivered', 'cancelled', 'replacement_requested', 'replaced'
);
create type public.payment_method as enum ('cod', 'bank_transfer_raast');
create type public.payment_status as enum ('pending', 'submitted', 'verified', 'rejected', 'refunded');

create table public.store_settings (
  setting_key text primary key,
  integer_value integer,
  text_value text,
  updated_at timestamptz not null default now(),
  check (integer_value is not null or text_value is not null)
);

insert into public.store_settings(setting_key, integer_value) values
  ('delivery_fee_rupees', 300),
  ('perishable_min_shelf_life_days', 2);

create table public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  description text not null default '',
  image_src text,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references public.categories(id),
  slug text not null unique,
  name text not null,
  description text not null default '',
  short_tagline text not null default '',
  fulfillment_zone public.fulfillment_zone not null,
  image_src text,
  image_alt text not null default '',
  ingredients text not null default '',
  origin_or_process_note text not null default '',
  storage_short text not null default '',
  shelf_life text not null default '',
  infant_warning text,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.product_variants (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  size text not null,
  option_label text,
  option_value text,
  price_rupees integer not null check (price_rupees >= 0),
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create unique index product_variants_unique_options_idx
on public.product_variants(product_id, size, coalesce(option_value, ''));

create table public.batches (
  id uuid primary key default gen_random_uuid(),
  variant_id uuid not null references public.product_variants(id) on delete cascade,
  batch_code text not null,
  production_or_harvest_date date not null,
  expires_at date,
  storage_note text not null default '',
  stock_units integer not null default 0 check (stock_units >= 0),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (variant_id, batch_code)
);

create table public.addresses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  recipient_name text not null,
  phone text not null,
  city public.supported_city not null,
  area text not null,
  street text not null,
  house_number text not null,
  landmark text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.delivery_slot_templates (
  id uuid primary key default gen_random_uuid(),
  name text not null unique check (name in ('Morning', 'Evening')),
  starts_at time not null,
  ends_at time not null,
  cutoff_at time not null,
  capacity integer not null check (capacity > 0),
  is_active boolean not null default true
);

insert into public.delivery_slot_templates(name, starts_at, ends_at, cutoff_at, capacity) values
  -- DEMO VALUES: replace with approved operating cut-offs and capacities.
  ('Morning', '07:00', '10:00', '06:00', 20),
  ('Evening', '17:00', '20:00', '14:00', 20);

create table public.delivery_slots (
  id uuid primary key default gen_random_uuid(),
  city public.supported_city not null default 'Lahore',
  template_id uuid not null references public.delivery_slot_templates(id),
  slot_date date not null,
  booked_count integer not null default 0 check (booked_count >= 0),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  unique (city, template_id, slot_date)
);

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number text not null unique default ('DAI-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 10))),
  idempotency_key text not null unique,
  payload_hash text not null,
  user_id uuid references auth.users(id) on delete set null,
  recipient_name text not null,
  phone text not null,
  city public.supported_city not null,
  address_snapshot jsonb not null check (jsonb_typeof(address_snapshot) = 'object'),
  delivery_slot_id uuid references public.delivery_slots(id),
  payment_method public.payment_method not null,
  status public.order_status not null default 'pending_confirmation',
  subtotal_rupees integer not null check (subtotal_rupees >= 0),
  delivery_fee_rupees integer not null check (delivery_fee_rupees >= 0),
  total_rupees integer not null check (total_rupees = subtotal_rupees + delivery_fee_rupees),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid not null references public.products(id),
  variant_id uuid not null references public.product_variants(id),
  batch_id uuid not null references public.batches(id),
  product_name_snapshot text not null,
  size_snapshot text not null,
  option_snapshot text,
  unit_price_rupees integer not null check (unit_price_rupees >= 0),
  quantity integer not null check (quantity > 0),
  line_total_rupees integer not null check (line_total_rupees = unit_price_rupees * quantity),
  created_at timestamptz not null default now()
);

create table public.payments (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null unique references public.orders(id) on delete cascade,
  method public.payment_method not null,
  status public.payment_status not null default 'pending',
  amount_rupees integer not null check (amount_rupees >= 0),
  receipt_path text,
  verified_by uuid references auth.users(id),
  verified_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index batches_fifo_idx on public.batches(variant_id, expires_at, production_or_harvest_date);
create index orders_user_idx on public.orders(user_id, created_at desc);
create index order_items_order_idx on public.order_items(order_id);
create index delivery_slots_lookup_idx on public.delivery_slots(city, slot_date, is_active);

create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger categories_updated_at before update on public.categories for each row execute function public.set_updated_at();
create trigger products_updated_at before update on public.products for each row execute function public.set_updated_at();
create trigger batches_updated_at before update on public.batches for each row execute function public.set_updated_at();
create trigger addresses_updated_at before update on public.addresses for each row execute function public.set_updated_at();
create trigger orders_updated_at before update on public.orders for each row execute function public.set_updated_at();
create trigger payments_updated_at before update on public.payments for each row execute function public.set_updated_at();

-- SECURITY NOTE: these security-definer views expose only safe columns.
-- The Supabase advisor warning for these views is intentionally accepted.
create view public.catalog_batches with (security_barrier = true) as
select b.id, b.variant_id, b.batch_code, b.production_or_harvest_date, b.expires_at, b.storage_note
from public.batches b
where b.is_active
  and (b.expires_at is null or b.expires_at >= (now() at time zone 'Asia/Karachi')::date);

create view public.available_delivery_slots with (security_barrier = true) as
select ds.id, ds.city, ds.slot_date, t.name as template_name,
  t.starts_at, t.ends_at, t.cutoff_at, t.capacity, ds.booked_count,
  greatest(t.capacity - ds.booked_count, 0) as remaining_capacity,
  (ds.is_active and ds.slot_date >= (now() at time zone 'Asia/Karachi')::date
    and (ds.slot_date > (now() at time zone 'Asia/Karachi')::date
      or (now() at time zone 'Asia/Karachi')::time < t.cutoff_at)
    and ds.booked_count < t.capacity) as is_open
from public.delivery_slots ds
join public.delivery_slot_templates t on t.id = ds.template_id
where ds.city = 'Lahore' and ds.is_active
  and ds.slot_date >= (now() at time zone 'Asia/Karachi')::date;

create view public.variant_availability with (security_barrier = true) as
select pv.id as variant_id,
  exists (
    select 1 from public.batches b
    where b.variant_id = pv.id and b.is_active and b.stock_units > 0
      and (b.expires_at is null or b.expires_at >= (now() at time zone 'Asia/Karachi')::date)
  ) as in_stock,
  exists (
    select 1 from public.batches b
    where b.variant_id = pv.id and b.is_active and b.stock_units between 1 and 3
      and (b.expires_at is null or b.expires_at >= (now() at time zone 'Asia/Karachi')::date)
  ) as low_stock
from public.product_variants pv
where pv.is_active;

alter table public.store_settings enable row level security;
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.product_variants enable row level security;
alter table public.batches enable row level security;
alter table public.addresses enable row level security;
alter table public.delivery_slot_templates enable row level security;
alter table public.delivery_slots enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.payments enable row level security;

create policy "public can read active categories" on public.categories for select to anon, authenticated using (is_active);
create policy "public can read active products" on public.products for select to anon, authenticated using (is_active);
create policy "public can read active variants" on public.product_variants for select to anon, authenticated using (
  is_active and exists (select 1 from public.products p where p.id = product_variants.product_id and p.is_active)
);
create policy "users can read their own addresses" on public.addresses for select to authenticated using (user_id = (select auth.uid()));
create policy "users can insert their own addresses" on public.addresses for insert to authenticated with check (user_id = (select auth.uid()));
create policy "users can update their own addresses" on public.addresses for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy "users can delete their own addresses" on public.addresses for delete to authenticated using (user_id = (select auth.uid()));
create policy "users can read their own orders" on public.orders for select to authenticated using (
  user_id = (select auth.uid()) or (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
);
create policy "users can read their own order items" on public.order_items for select to authenticated using (
  exists (select 1 from public.orders o where o.id = order_items.order_id and (
    o.user_id = (select auth.uid()) or (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
  ))
);
create policy "admins can read payments" on public.payments for select to authenticated using (
  (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
);

-- Explicit revokes must occur before grants, including all views.
revoke all on public.categories, public.products, public.product_variants, public.addresses from anon, authenticated;
revoke all on public.catalog_batches, public.available_delivery_slots, public.variant_availability from anon, authenticated;
revoke all on public.store_settings, public.batches, public.delivery_slots, public.delivery_slot_templates,
  public.orders, public.order_items, public.payments from anon, authenticated;

grant select on public.categories, public.products, public.product_variants to anon, authenticated;
grant select on public.catalog_batches, public.available_delivery_slots, public.variant_availability to anon, authenticated;
grant select, insert, update, delete on public.addresses to authenticated;
grant select on public.orders, public.order_items, public.payments to authenticated;

alter default privileges in schema public revoke all on tables from anon, authenticated;
alter default privileges in schema public revoke all on functions from anon, authenticated;

create or replace function public.generate_upcoming_delivery_slots(p_days integer default 7)
returns integer language plpgsql security definer set search_path = public as $$
declare v_date date; v_inserted integer := 0; v_count integer;
begin
  if p_days is null or p_days < 1 or p_days > 14 then raise exception 'Invalid slot window'; end if;
  for v_date in select generate_series(
    (now() at time zone 'Asia/Karachi')::date,
    (now() at time zone 'Asia/Karachi')::date + p_days - 1,
    interval '1 day'
  )::date loop
    insert into public.delivery_slots(city, template_id, slot_date)
    select 'Lahore', t.id, v_date from public.delivery_slot_templates t where t.is_active
    on conflict (city, template_id, slot_date) do nothing;
    get diagnostics v_count = row_count;
    v_inserted := v_inserted + v_count;
  end loop;
  return v_inserted;
end;
$$;

revoke all on function public.generate_upcoming_delivery_slots(integer) from public, anon, authenticated;
grant execute on function public.generate_upcoming_delivery_slots(integer) to service_role;

create or replace function public.create_order(
  p_user_id uuid,
  p_idempotency_key text,
  p_recipient_name text,
  p_phone text,
  p_city text,
  p_address jsonb,
  p_payment_method public.payment_method,
  p_cart jsonb,
  p_delivery_slot_id uuid default null
)
returns table(result_order_id uuid, result_order_number text, result_subtotal_rupees integer, result_delivery_fee_rupees integer, result_total_rupees integer)
language plpgsql security definer set search_path = public as $$
declare
  v_city public.supported_city;
  v_order_id uuid; v_order_number text; v_existing_hash text;
  v_existing_subtotal integer; v_existing_fee integer; v_existing_total integer;
  v_subtotal integer := 0; v_delivery_fee integer; v_min_days integer;
  v_local_now timestamp; v_local_date date; v_local_time time;
  v_has_perishable boolean; v_slot_city public.supported_city; v_slot_date date;
  v_slot_cutoff time; v_slot_capacity integer; v_slot_booked integer;
  v_variant_id uuid; v_quantity integer; v_product_id uuid; v_product_name text;
  v_size text; v_option text; v_unit_price integer; v_batch_id uuid;
  v_batch_stock integer; v_allocated integer; v_remaining integer; v_payload_hash text;
begin
  if p_idempotency_key is null or nullif(trim(p_idempotency_key), '') is null or length(p_idempotency_key) > 128 then raise exception 'Invalid idempotency key'; end if;
  if p_phone is null or p_phone !~ '^\+92 3[0-9]{2} [0-9]{7}$' then raise exception 'Invalid Pakistani phone number'; end if;
  if p_city is null or nullif(trim(p_city), '') is null then raise exception 'Delivery city is required'; end if;
  if p_payment_method is null then raise exception 'Payment method is required'; end if;
  if p_address is null or jsonb_typeof(p_address) <> 'object' or octet_length(p_address::text) > 8000 then raise exception 'Invalid delivery address'; end if;
  if nullif(trim(p_address ->> 'area'), '') is null or nullif(trim(p_address ->> 'street'), '') is null or nullif(trim(p_address ->> 'house_number'), '') is null or nullif(trim(p_address ->> 'city'), '') is null then raise exception 'Address fields are required'; end if;
  if p_cart is null or jsonb_typeof(p_cart) <> 'array' then raise exception 'Cart is required and must be an array'; end if;
  if jsonb_array_length(p_cart) not between 1 and 20 then raise exception 'Cart must contain 1 to 20 lines'; end if;

  begin v_city := initcap(lower(trim(p_city)))::public.supported_city; exception when invalid_text_representation then raise exception 'Unsupported delivery city'; end;
  if initcap(lower(trim(p_address ->> 'city'))) <> v_city::text then raise exception 'Address city does not match delivery city'; end if;

  -- Validate before casts. The CASE prevents invalid text from reaching ::integer.
  if exists (select 1 from jsonb_array_elements(p_cart) raw(item) where jsonb_typeof(raw.item) <> 'object' or not (raw.item ? 'variant_id') or not (raw.item ? 'quantity') or lower(raw.item ->> 'variant_id') !~ '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$' or raw.item ->> 'quantity' !~ '^[0-9]{1,2}$' or case when raw.item ->> 'quantity' ~ '^[0-9]{1,2}$' then (raw.item ->> 'quantity')::integer not between 1 and 20 else true end) then raise exception 'Invalid cart line'; end if;
  if exists (select x.variant_id from jsonb_to_recordset(p_cart) as x(variant_id text, quantity text) group by lower(x.variant_id) having count(*) > 1) then raise exception 'Duplicate cart lines are not allowed'; end if;

  v_payload_hash := encode(digest(convert_to(jsonb_build_object('user_id', p_user_id, 'recipient_name', p_recipient_name, 'phone', p_phone, 'city', initcap(lower(trim(p_city))), 'address', p_address, 'payment_method', p_payment_method, 'cart', p_cart, 'delivery_slot_id', p_delivery_slot_id)::text, 'utf8'), 'sha256'), 'hex');
  perform pg_advisory_xact_lock(hashtextextended(p_idempotency_key, 0));
  select o.id, o.order_number, o.payload_hash, o.subtotal_rupees, o.delivery_fee_rupees, o.total_rupees into v_order_id, v_order_number, v_existing_hash, v_existing_subtotal, v_existing_fee, v_existing_total from public.orders o where o.idempotency_key = p_idempotency_key;
  if found then
    if v_existing_hash <> v_payload_hash then raise exception 'Idempotency key was already used for a different order'; end if;
    return query select v_order_id, v_order_number, v_existing_subtotal, v_existing_fee, v_existing_total; return;
  end if;
  v_subtotal := 0;

  select integer_value into v_delivery_fee from public.store_settings where setting_key = 'delivery_fee_rupees';
  select integer_value into v_min_days from public.store_settings where setting_key = 'perishable_min_shelf_life_days';
  if v_delivery_fee is null or v_min_days is null then raise exception 'Store settings are incomplete'; end if;
  v_local_now := now() at time zone 'Asia/Karachi'; v_local_date := v_local_now::date; v_local_time := v_local_now::time;

  select exists (select 1 from jsonb_to_recordset(p_cart) as x(variant_id text, quantity text) join public.product_variants pv on pv.id = lower(x.variant_id)::uuid join public.products p on p.id = pv.product_id where p.fulfillment_zone = 'lahore_cold_chain') into v_has_perishable;
  if v_has_perishable then
    if v_city <> 'Lahore' or p_delivery_slot_id is null then raise exception 'Chilled Lahore products require a Lahore delivery slot'; end if;
    select ds.city, ds.slot_date, t.cutoff_at, t.capacity, ds.booked_count into v_slot_city, v_slot_date, v_slot_cutoff, v_slot_capacity, v_slot_booked from public.delivery_slots ds join public.delivery_slot_templates t on t.id = ds.template_id where ds.id = p_delivery_slot_id and ds.is_active for update of ds;
    if not found or v_slot_city <> 'Lahore' or v_slot_date < v_local_date or (v_slot_date = v_local_date and v_local_time >= v_slot_cutoff) or v_slot_booked >= v_slot_capacity then raise exception 'The selected Lahore delivery slot is unavailable'; end if;
  elsif p_delivery_slot_id is not null then raise exception 'Delivery slots are only used for chilled Lahore orders'; end if;

  for v_variant_id, v_quantity in select lower(x.variant_id)::uuid, x.quantity::integer from jsonb_to_recordset(p_cart) as x(variant_id text, quantity text) order by x.variant_id loop
    select pv.product_id, p.name, pv.size, pv.option_value, pv.price_rupees into v_product_id, v_product_name, v_size, v_option, v_unit_price from public.product_variants pv join public.products p on p.id = pv.product_id where pv.id = v_variant_id and pv.is_active and p.is_active;
    if not found then raise exception 'Product variant is unavailable'; end if;
    v_subtotal := v_subtotal + v_unit_price * v_quantity;
  end loop;

  insert into public.orders(idempotency_key, payload_hash, user_id, recipient_name, phone, city, address_snapshot, delivery_slot_id, payment_method, status, subtotal_rupees, delivery_fee_rupees, total_rupees)
  values(p_idempotency_key, v_payload_hash, p_user_id, trim(p_recipient_name), p_phone, v_city, p_address, p_delivery_slot_id, p_payment_method, case when p_payment_method = 'cod' then 'pending_confirmation' else 'pending_payment' end, v_subtotal, v_delivery_fee, v_subtotal + v_delivery_fee)
  returning id, order_number into v_order_id, v_order_number;

  if v_has_perishable then
    update public.delivery_slots ds set booked_count = ds.booked_count + 1 where ds.id = p_delivery_slot_id and ds.is_active and ds.booked_count < v_slot_capacity;
    if not found then raise exception 'The selected Lahore delivery slot became full'; end if;
  end if;

  for v_variant_id, v_quantity in select lower(x.variant_id)::uuid, x.quantity::integer from jsonb_to_recordset(p_cart) as x(variant_id text, quantity text) order by x.variant_id loop
    select pv.product_id, p.name, pv.size, pv.option_value, pv.price_rupees into v_product_id, v_product_name, v_size, v_option, v_unit_price from public.product_variants pv join public.products p on p.id = pv.product_id where pv.id = v_variant_id and pv.is_active and p.is_active;
    v_remaining := v_quantity;
    for v_batch_id, v_batch_stock in select b.id, b.stock_units from public.batches b where b.variant_id = v_variant_id and b.is_active and b.stock_units > 0 and (b.expires_at is null or b.expires_at >= v_local_date + v_min_days) order by b.expires_at nulls last, b.production_or_harvest_date, b.created_at for update loop
      exit when v_remaining = 0;
      v_allocated := least(v_remaining, v_batch_stock);
      update public.batches set stock_units = stock_units - v_allocated where id = v_batch_id and stock_units >= v_allocated;
      insert into public.order_items(order_id, product_id, variant_id, batch_id, product_name_snapshot, size_snapshot, option_snapshot, unit_price_rupees, quantity, line_total_rupees) values(v_order_id, v_product_id, v_variant_id, v_batch_id, v_product_name, v_size, v_option, v_unit_price, v_allocated, v_unit_price * v_allocated);
      v_remaining := v_remaining - v_allocated;
    end loop;
    if v_remaining > 0 then raise exception 'Insufficient stock for the selected variant'; end if;
  end loop;

  insert into public.payments(order_id, method, status, amount_rupees) values(v_order_id, p_payment_method, 'pending', v_subtotal + v_delivery_fee);
  return query select v_order_id, v_order_number, v_subtotal, v_delivery_fee, v_subtotal + v_delivery_fee;
end;
$$;

revoke all on function public.create_order(uuid, text, text, text, text, jsonb, public.payment_method, jsonb, uuid) from public, anon, authenticated;
grant execute on function public.create_order(uuid, text, text, text, text, jsonb, public.payment_method, jsonb, uuid) to service_role;

create or replace function public.cancel_order(p_order_id uuid)
returns void language plpgsql security definer set search_path = public as $$
declare
  v_status public.order_status;
  v_slot_id uuid;
  v_batch_id uuid;
  v_quantity integer;
begin
  select o.status, o.delivery_slot_id into v_status, v_slot_id from public.orders o where o.id = p_order_id for update;
  if not found then raise exception 'Order not found'; end if;
  if v_status in ('cancelled', 'delivered', 'replaced') then raise exception 'Order cannot be cancelled'; end if;
  for v_batch_id, v_quantity in select oi.batch_id, oi.quantity from public.order_items oi where oi.order_id = p_order_id order by oi.batch_id for update loop
    update public.batches set stock_units = stock_units + v_quantity where id = v_batch_id;
  end loop;
  if v_slot_id is not null then update public.delivery_slots set booked_count = greatest(booked_count - 1, 0) where id = v_slot_id; end if;
  update public.payments set status = case when status in ('submitted', 'verified') then 'refunded' else 'rejected' end where order_id = p_order_id;
  update public.orders set status = 'cancelled' where id = p_order_id;
end;
$$;

revoke all on function public.cancel_order(uuid) from public, anon, authenticated;
grant execute on function public.cancel_order(uuid) to service_role;
