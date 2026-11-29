# GYM EVOLUTION — Configuración técnica

Última actualización: 29/11/2026

## Proyecto y publicación
- Repositorio: `antonioarrondo2020-max/-GYM-EVOLUTION`, rama `main`.
- GitHub Pages: https://antonioarrondo2020-max.github.io/-GYM-EVOLUTION/
- Versión de paquete: V7.8 (`package.json` 7.8.0).
- Frontend: `index.html`; Service Worker: `sw.js` (caché `gym-evolution-7.8.0`).
- Backend: Supabase, proyecto `trqeezjhdsoazeakouft`.

## Almacenamiento local
- Cuenta autenticada: `ge_v5_user_<uid>` (UID de Supabase; nunca correo).
- Invitado: `ge_v5_guest`.
- Modo pruebas: `ge_test_v1` y `ge_test_mode`.
- Legado `ge_v5`: se conserva como origen/backup; solo se migra a una cuenta si `ge_cloud_sync_user` coincide exactamente con su UID. No se asigna automáticamente a otra identidad.
- `activeSession` se conserva en local; se excluye deliberadamente del snapshot de nube.
- El UID de pruebas que estaba codificado en el frontend se ha retirado. No debe reintroducirse lógica de limpieza automática vinculada a un UID fijo.

## Autenticación y sincronización
- La app espera la resolución de la sesión antes de cargar el espacio personal.
- Al cambiar de UID, invalida la época de sesión anterior, cancela temporizadores pendientes y carga el espacio de la identidad actual.
- Cada subida captura UID, cliente, época de sesión y snapshot al comenzar. Antes/después de operaciones asíncronas comprueba que la identidad sigue siendo la misma; no actualiza metadatos ni UI de otra cuenta con respuestas tardías.
- RLS sigue siendo la barrera de seguridad de base de datos; la comprobación frontend no la sustituye.
- La clave publishable/anon es pública por diseño. Nunca incluir `service_role` o claves secretas en el frontend.

## Supabase
- Tablas: `public.user_app_data`, `public.user_entitlements`, `public.user_roles`.
- RLS habilitado; las policies de propiedad usan `(select auth.uid()) = user_id`.
- Migración aplicada y versionada: `20261129150628_optimize_user_rls_auth_uid`.
- Edge Function `delete-account`: ACTIVE v3, `verify_jwt=true`; requiere JWT válido, autenticación reciente, confirmación literal y deriva el UID del JWT.
- Revoca refresh tokens globales antes del borrado. Access JWT ya emitidos pueden seguir válidos hasta expirar.
- No se ha realizado una eliminación real de cuenta.

## Copias y restauración
- La exportación JSON queda bajo control del usuario y no se elimina desde el servidor.
- La restauración remota crea primero una copia local preventiva.
- No guardar credenciales ni secretos en copias o repositorio.

## Seguridad y avisos pendientes
- La función `public.rls_auto_enable()` conserva el trigger DDL `ensure_rls`, pero no es ejecutable por `anon` ni `authenticated`.
- Security Advisor: sigue pendiente activar Leaked Password Protection en Auth.
- Performance Advisor: las cinco policies con `auth.uid()` se optimizaron. El índice `user_app_data_updated_at_idx` no tiene una consulta que lo justifique; confirmar si sigue presente en la base antes de retirarlo físicamente.
- La revisión de retención/backups y la revisión jurídica siguen pendientes.

## PWA, idiomas y dispositivos
- Manifest standalone, iconos, metadatos Apple y safe-area están presentes.
- Compatibilidad real en Safari/iPhone no certificada: falta dispositivo físico.
- Idiomas: ES, EN, FR, DE, IT y PT; auditoría automatizada superada. La revisión humana de naturalidad en idiomas que el usuario no conoce no se exige.

## EVO AI y modelo comercial
- EVO AI actual: respuestas locales programadas y SpeechSynthesis del dispositivo; no hay IA remota. Coste autorizado para IA: 0 €/mes.
- Modelo acordado: Gratis permanente; Premium 4,99 €/mes y prueba voluntaria de 7 días; creador Premium vitalicio.
- No hay proveedor de pagos, checkout, cobros ni permisos Premium completos activos. No activar ni contratar sin autorización expresa.
