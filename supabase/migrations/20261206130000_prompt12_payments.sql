-- Prompt 12: private receipt storage and idempotent payment webhook processing.

insert into storage.buckets (id, name, public)
values ('payment-receipts', 'payment-receipts', false)
on conflict (id) do update set public = false;

create table public.payment_webhook_events (
  provider text not null check (provider in ('safepay', 'payfast')),
  event_id text not null,
  payload_hash text not null,
  processed_at timestamptz not null default now(),
  primary key (provider, event_id)
);

alter table public.payment_webhook_events enable row level security;
revoke all on public.payment_webhook_events from public, anon, authenticated;
grant all on public.payment_webhook_events to service_role;

create or replace function public.process_payment_webhook(
  p_provider text,
  p_event_id text,
  p_payload_hash text,
  p_order_id uuid,
  p_order_number text,
  p_status public.payment_status,
  p_amount_rupees integer
)
returns table (duplicate_event boolean, order_id uuid)
language plpgsql security definer set search_path = public
as $$
declare
  v_order_id uuid;
  v_amount integer;
begin
  if p_provider is null or p_provider not in ('safepay', 'payfast') then raise exception 'Invalid payment provider'; end if;
  if p_event_id is null or nullif(trim(p_event_id), '') is null or length(p_event_id) > 200 then raise exception 'Invalid payment event'; end if;
  if p_payload_hash is null or p_amount_rupees is null or p_amount_rupees < 0 then raise exception 'Invalid payment payload'; end if;
  if p_status not in ('verified', 'rejected') then raise exception 'Unsupported payment status'; end if;
  if p_order_id is null and (p_order_number is null or nullif(trim(p_order_number), '') is null) then raise exception 'Payment order reference is required'; end if;

  insert into public.payment_webhook_events(provider, event_id, payload_hash)
  values (p_provider, trim(p_event_id), p_payload_hash)
  on conflict (provider, event_id) do nothing;
  if not found then
    return query select true, coalesce(p_order_id, (select o.id from public.orders o where o.order_number = p_order_number));
    return;
  end if;

  select o.id, pay.amount_rupees
    into v_order_id, v_amount
    from public.orders o
    join public.payments pay on pay.order_id = o.id
   where (p_order_id is not null and o.id = p_order_id)
      or (p_order_id is null and o.order_number = p_order_number)
   for update;
  if not found then raise exception 'Payment order not found'; end if;
  if v_amount <> p_amount_rupees then raise exception 'Payment amount mismatch'; end if;

  update public.payments
     set status = p_status,
         verified_at = case when p_status = 'verified' then now() else null end,
         verified_by = null
   where order_id = v_order_id;
  update public.orders
     set status = case when p_status = 'verified' then 'confirmed'::public.order_status else status end
   where id = v_order_id;

  return query select false, v_order_id;
end;
$$;

revoke all on function public.process_payment_webhook(text, text, text, uuid, text, public.payment_status, integer) from public, anon, authenticated;
grant execute on function public.process_payment_webhook(text, text, text, uuid, text, public.payment_status, integer) to service_role;
