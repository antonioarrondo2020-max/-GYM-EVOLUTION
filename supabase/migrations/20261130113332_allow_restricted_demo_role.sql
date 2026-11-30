-- Restricted demonstration role for supervised product reviews.
-- A demo user is NOT an administrator and receives no write access to role or entitlement tables.
-- The application only allows this role to use the isolated local test-data workspace.
alter table public.user_roles drop constraint if exists user_roles_role_check;
alter table public.user_roles
  add constraint user_roles_role_check
  check (role = any (array['admin'::text, 'user'::text, 'demo'::text]));
