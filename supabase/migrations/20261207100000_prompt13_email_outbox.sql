-- Phase A email outbox for owner alerts.
-- The application server is the only writer/reader. No client role receives grants.

create table if not exists public.email_outbox (
  id uuid primary key default gen_random_uuid(),
  event_key text not null unique,
  event_type text not null check (event_type in (
    'owner_new_order',
    'owner_receipt_uploaded',
    'owner_low_stock',
    'owner_replacement_requested',
    'customer_order_confirmation',
    'customer_status_update'
  )),
  to_email text not null check (length(trim(to_email)) between 3 and 320),
  payload jsonb not null default '{}'::jsonb check (jsonb_typeof(payload) = 'object'),
  status text not null default 'pending' check (status in ('pending', 'sent', 'failed')),
  attempts integer not null default 0 check (attempts between 0 and 5),
  last_error text,
  created_at timestamptz not null default now(),
  sent_at timestamptz
);

create index if not exists email_outbox_retry_idx
  on public.email_outbox (status, attempts, created_at);

alter table public.email_outbox enable row level security;

revoke all on public.email_outbox from public, anon, authenticated;
grant select, insert, update, delete on public.email_outbox to service_role;

-- There are intentionally no anon/authenticated policies. The service-role key is
-- used only by server-only code, and RLS remains enabled as a safety boundary.
