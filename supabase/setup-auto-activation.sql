-- Automatic activation after PayPal payment. Run once in Supabase -> SQL Editor (after setup-payments.sql).
alter table public.payments add column if not exists verified boolean not null default false;
alter table public.payments add column if not exists claimed_by uuid references auth.users(id) on delete set null;
-- record_payment() from the website must never mark a payment as verified; only the server function does.
create index if not exists payments_email_idx on public.payments (email);

-- Manual activation in Admin removes any old automatic end date (so it never blocks a manual activation).
create or replace function public.admin_set_membership(target uuid, status text, start_date date default current_date)
returns void
language plpgsql
security definer
set search_path = public, auth
as $$
begin
  if not public.is_admin() then
    raise exception 'not allowed';
  end if;
  if status not in ('active', 'inactive') then
    raise exception 'invalid status';
  end if;
  update auth.users
     set raw_app_meta_data = (coalesce(raw_app_meta_data, '{}'::jsonb) - 'paid_until')
         || jsonb_build_object('membership', status, 'activated_at', start_date::text)
         || jsonb_build_object('paid_plan', coalesce(raw_user_meta_data ->> 'plan', 'Strong-and-Toned'))
   where id = target;
end;
$$;
revoke all on function public.admin_set_membership(uuid, text, date) from public, anon;
grant execute on function public.admin_set_membership(uuid, text, date) to authenticated;
