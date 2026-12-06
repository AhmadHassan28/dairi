-- Optional future automation. Do not apply until pg_cron is enabled.
create extension if not exists pg_cron with schema extensions;

select cron.schedule(
  'dairi-generate-delivery-slots',
  '5 0 * * *',
  $$select public.generate_upcoming_delivery_slots(7);$$
)
where not exists (
  select 1 from cron.job where jobname = 'dairi-generate-delivery-slots'
);
