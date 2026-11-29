-- Keep the DDL event trigger active while preventing direct RPC execution.
REVOKE ALL ON FUNCTION public.rls_auto_enable() FROM PUBLIC, anon, authenticated, service_role;
