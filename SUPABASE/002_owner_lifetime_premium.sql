-- GYM EVOLUTION — Asignación vitalicia de Premium al creador
-- BORRADOR: ejecutar manualmente en Supabase SQL Editor DESPUÉS de 001_user_entitlements.sql.
-- Sustituir únicamente el UUID de ejemplo por el ID real de auth.users del creador.
-- No usar correo ni valores enviados por el navegador. No contiene claves ni credenciales.

begin;

create table if not exists public.user_roles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null check (role in ('admin','user')),
  created_at timestamptz not null default now()
);

alter table public.user_roles enable row level security;
grant select on public.user_roles to authenticated;
revoke insert, update, delete on public.user_roles from anon, authenticated;

drop policy if exists "Users can read their own role" on public.user_roles;
create policy "Users can read their own role"
  on public.user_roles
  for select
  to authenticated
  using (auth.uid() = user_id);

do $$
declare
  -- En Supabase: Authentication > Users > copiar el UUID de la cuenta del creador.
  v_owner_id_text text := 'REEMPLAZAR_POR_UUID_REAL_DE_AUTH_USERS';
  v_owner_id uuid;
begin
  if v_owner_id_text = 'REEMPLAZAR_POR_UUID_REAL_DE_AUTH_USERS'
     or v_owner_id_text !~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$' then
    raise exception 'Falta sustituir v_owner_id_text por el UUID real del creador. No se ha asignado ningún privilegio.';
  end if;

  v_owner_id := v_owner_id_text::uuid;

  if not exists (select 1 from auth.users where id = v_owner_id) then
    raise exception 'El UUID indicado no existe en auth.users. No se ha asignado ningún privilegio.';
  end if;

  insert into public.user_roles (user_id, role)
  values (v_owner_id, 'admin')
  on conflict (user_id) do update set role = excluded.role;

  update public.user_entitlements
     set plan = 'premium',
         status = 'active',
         source = 'admin',
         trial_started_at = null,
         trial_ends_at = null,
         current_period_ends_at = null,
         updated_at = now()
   where user_id = v_owner_id;

  if not found then
    raise exception 'No existe entitlement para el creador. Ejecuta primero 001_user_entitlements.sql.';
  end if;
end;
$$;

commit;

-- Resultado previsto:
-- - El creador queda marcado como admin en user_roles.
-- - Su plan queda Premium activo sin fecha de caducidad (beneficio vitalicio).
-- - No consume los 7 días de prueba y no requiere pago.
-- - Los clientes autenticados solo pueden leer su propio rol/plan; no pueden modificarlos.
-- - Esta asignación no activa pagos ni concede Premium a otros usuarios.
-- IMPORTANTE: este archivo es un borrador hasta ejecutarlo manualmente con el UUID correcto.
