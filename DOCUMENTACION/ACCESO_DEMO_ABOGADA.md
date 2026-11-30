# Acceso de demostración para revisión jurídica

## Objetivo
Dar acceso temporal a una persona revisora sin concederle permisos de administración ni acceso a datos personales del propietario.

## Funcionamiento
- La revisora crea su propia cuenta desde la pantalla de acceso de GYM EVOLUTION y confirma su correo.
- El propietario asigna manualmente el rol `demo` a ese usuario desde el SQL Editor de Supabase, identificándolo por su correo confirmado.
- El rol `demo` permite únicamente mostrar y activar las herramientas del modo de pruebas local.
- El rol `demo` no es `admin`, no concede permisos de escritura en `user_roles` ni `user_entitlements`, y no activa privilegios de creador.
- Los datos de prueba se guardan en el almacenamiento local del navegador (`ge_test_v1`) y no se sincronizan con `user_app_data`.
- El modo de pruebas no se reactiva automáticamente al volver a abrir la app. La revisora debe volver a activarlo tras iniciar sesión.

## Asignar el rol demo
Ejecutar solo después de que la revisora haya creado y confirmado su cuenta. Sustituir el correo de ejemplo por el correo que ella facilite:

```sql
insert into public.user_roles (user_id, role)
select id, 'demo'
from auth.users
where lower(email) = lower('CORREO_DE_LA_ABOGADA')
  and email_confirmed_at is not null
on conflict (user_id)
do update set role = 'demo';
```

Comprobar el resultado sin mostrar otros datos personales:

```sql
select r.role
from public.user_roles r
join auth.users u on u.id = r.user_id
where lower(u.email) = lower('CORREO_DE_LA_ABOGADA');
```

## Retirar el acceso
Al terminar la revisión, retirar el rol demo. La cuenta seguirá siendo una cuenta normal, sin acceso al modo de pruebas:

```sql
delete from public.user_roles
where user_id = (
  select id from auth.users
  where lower(email) = lower('CORREO_DE_LA_ABOGADA')
)
and role = 'demo';
```

## Límites
El modo de pruebas usa almacenamiento local del dispositivo. No es un entorno de staging aislado del backend: la revisora debe usar únicamente datos ficticios y no subir datos personales. No compartir nunca claves secretas, credenciales de administrador ni acceso al panel Supabase.
