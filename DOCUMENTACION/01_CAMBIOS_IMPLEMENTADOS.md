# GYM EVOLUTION — Cambios implementados

Última actualización: 29/11/2026 · V7.8

Este inventario describe la implementación actual. Las pruebas reales pendientes se controlan únicamente en `DOCUMENTACION/02_PENDIENTES.md`.

## Datos, cuenta y sincronización
- Supabase almacena la copia de usuario en `public.user_app_data`, con RLS.
- El frontend separa `ge_v5_user_<uid>`, `ge_v5_guest` y `ge_test_v1`.
- El arranque espera la resolución de Auth antes de mostrar los datos personales.
- La migración del legado `ge_v5` exige coincidencia exacta del UID propietario; no asigna automáticamente datos a otra cuenta.
- La sesión activa se conserva localmente y se excluye del snapshot de nube.
- Cada subida captura UID, cliente Supabase, época de sesión y snapshot; las respuestas tardías se descartan si cambia la identidad.
- El UID de pruebas fijo y su lógica automática de desconexión/limpieza se han retirado del frontend.
- La recuperación remota crea una copia local preventiva antes de sustituir los datos.

## Modo de pruebas y entrenamiento
- Modo de pruebas aislado, con activación, salida y reinicio sin alterar el conjunto real.
- Temporizador, registro de carga/repeticiones/RIR, finalización de sesión e historial.
- Retos diarios/semanales y Modo Supervivencia.
- Exportación JSON y restauración probadas en modo de pruebas.

## Idiomas y publicación
- Idiomas disponibles: ES, EN, FR, DE, IT y PT.
- Auditoría automatizada de seis idiomas y prueba Chromium móvil superadas.
- Publicación Pages condicionada a que pasen los controles de calidad.
- Versión de paquete actual: 7.8.0 (V7.8); caché generada: `gym-evolution-7.8.0`.

## Supabase y seguridad
- Tablas: `user_app_data`, `user_entitlements` y `user_roles`, con RLS.
- Cinco políticas RLS optimizadas con `(select auth.uid()) = user_id`; migración `20261129150628_optimize_user_rls_auth_uid` aplicada.
- Índice no utilizado `user_app_data_updated_at_idx` retirado; migración `20261129151211_drop_unused_user_app_data_updated_at_index` aplicada.
- `public.rls_auto_enable()` sigue conectada al event trigger, pero no es ejecutable por roles `anon` ni `authenticated`.
- Edge Function `delete-account` activa v3, `verify_jwt=true`; exige autenticación reciente y confirmación literal, obtiene el UID del JWT y revoca refresh tokens antes de eliminar.
- Perfil incluye flujo de eliminación y limpieza local selectiva tras confirmación remota. No se ha eliminado ninguna cuenta.
- Sigue pendiente activar Leaked Password Protection en Supabase Auth.

## Planes, EVO AI y alcance
- Cuenta creadora: rol ADMIN y Premium vitalicio verificados.
- Modelo comercial acordado: Gratis permanente y Premium 4,99 €/mes con prueba voluntaria futura de 7 días.
- No hay pasarela, pagos, webhooks ni controles completos de módulos Premium activos.
- EVO AI utiliza respuestas locales programadas y voz del dispositivo; no hay IA remota. Presupuesto autorizado para IA: 0 €/mes.
- No certificar la compatibilidad Safari/iPhone sin prueba física en iPhone.
- La auditoría técnica no equivale a revisión jurídica ni certificación RGPD/LSSI.
