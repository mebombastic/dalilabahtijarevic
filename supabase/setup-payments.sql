-- Payments from the checkout page (PayPal). Works for people with or without an account.
-- Run once in Supabase -> SQL Editor (after admin.sql). Safe to run again.

create table if not exists public.payments (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  provider text not null default 'paypal',
  order_id text not null unique,
  email text not null,
  name text,
  plan text not null,
  amount numeric not null,
  currency text not null default 'EUR',
  status text,
  test boolean not null default false,
  user_id uuid references auth.users(id) on delete set null
);
alter table public.payments enable row level security;

-- Only admins read payments. Nobody writes directly; the website uses record_payment() below.
drop policy if exists "admin reads payments" on public.payments;
create policy "admin reads payments" on public.payments for select to authenticated using (public.is_admin());
revoke all on public.payments from anon, authenticated;
grant select on public.payments to authenticated;

-- Called by the checkout after PayPal confirms the payment.
create or replace function public.record_payment(
  p_order text, p_email text, p_name text, p_plan text,
  p_amount numeric, p_currency text, p_status text, p_test boolean)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if p_plan not in ('Strong-and-Toned', 'VIP-1-1') then raise exception 'invalid plan'; end if;
  if p_amount is null or p_amount <= 0 or p_amount > 1000 then raise exception 'invalid amount'; end if;
  if length(coalesce(p_order, '')) < 5 or length(p_order) > 64 then raise exception 'invalid order'; end if;
  if p_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' or length(p_email) > 200 then raise exception 'invalid email'; end if;
  insert into public.payments (order_id, email, name, plan, amount, currency, status, test, user_id)
  values (p_order, lower(trim(p_email)), left(p_name, 120), p_plan, p_amount, left(coalesce(p_currency, 'EUR'), 3), left(p_status, 30), coalesce(p_test, false), auth.uid())
  on conflict (order_id) do nothing;
end;
$$;
revoke all on function public.record_payment(text, text, text, text, numeric, text, text, boolean) from public;
grant execute on function public.record_payment(text, text, text, text, numeric, text, text, boolean) to anon, authenticated;
