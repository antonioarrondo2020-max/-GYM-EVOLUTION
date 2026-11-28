-- GYM EVOLUTION — Esquema inicial de permisos Gratis/Premium
-- BORRADOR: revisar y ejecutar manualmente en Supabase SQL Editor.
-- Este archivo NO se aplica automáticamente al publicarse GitHub.

begin;

create table if not exists public.user_entitlements (
  user_id uuid primary key references auth.users(id) on delete cascade,
  plan text not null default 'free' check (plan in ('free','premium')),
  status text not null default 'active' check (status in ('active','trialing','canceled','expired')),
  trial_started_at timestamptz,
  trial_ends_at timestamptz,
  current_period_ends_at timestamptz,
  source text not null default 'default' check (source in ('default','admin','payment_provider')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.user_entitlements enable row level security;

grant select on public.user_entitlements to authenticated;
revoke insert, update, delete on public.user_entitlements from anon, authenticated;

drop policy if exists "Users can read their own entitlement" on public.user_entitlements;
create policy "Users can read their own entitlement"
  on public.user_entitlements
  for select
  to authenticated
  using (auth.uid() = user_id);

create or replace function public.handle_new_user_entitlement()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.user_entitlements (user_id)
  values (new.id)
  on conflict (user_id) do nothing;
  return new;
end;
$$;

revoke all on function public.handle_new_user_entitlement() from public, anon, authenticated;

drop trigger if exists on_auth_user_created_entitlement on auth.users;
create trigger on_auth_user_created_entitlement
  after insert on auth.users
  for each row execute procedure public.handle_new_user_entitlement();

-- Los usuarios existentes también reciben Gratis por defecto.
insert into public.user_entitlements (user_id)
select id from auth.users
on conflict (user_id) do nothing;

commit;

-- IMPORTANTE:
-- 1) No hay ningún mecanismo de autoasignación Premium desde el navegador.
-- 2) Las pruebas de 7 días deberán iniciarse mediante una Edge Function segura
--    tras una acción voluntaria del usuario y con límites antiabuso.
-- 3) La expiración/renovación y cualquier cambio a Premium deben gestionarse
--    en servidor (Edge Functions/webhooks verificados), nunca desde localStorage.
-- 4) Esta migración no activa pagos ni inicia pruebas gratuitas.
