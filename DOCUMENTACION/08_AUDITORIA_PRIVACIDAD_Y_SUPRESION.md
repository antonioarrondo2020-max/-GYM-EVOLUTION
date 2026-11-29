# GYM EVOLUTION — Auditoría técnica de privacidad y eliminación de cuentas

Fecha: 29/11/2026  
Estado: auditoría en curso; documento interno de trabajo, NO es una política legal ni está listo para publicar.

## 1. Alcance de esta revisión

Revisión estática del frontend publicado en la rama `main`, de las tablas públicas de Supabase y de las relaciones, funciones y triggers consultados en SQL Editor. No se han modificado datos, permisos, funciones, triggers ni código de la aplicación durante esta revisión.

## 2. Datos y almacenamiento local observados

El frontend usa `localStorage`:
- `ge_v5`: conjunto principal de datos de la aplicación.
- `ge_v4`, `ge_v3`, `ge_v2`: claves antiguas consultadas como compatibilidad si no existe `ge_v5`.
- `ge_test_v1`: datos ficticios del modo de pruebas.
- `ge_test_mode`: indicador del modo de pruebas.
- `ge_cloud_sync_user`, `ge_cloud_last_updated_<user_id>` y `ge_cloud_pending_<user_id>`: metadatos de sincronización.

El objeto principal incluye perfil, historial de ejercicios, sesiones, peso, medidas, comidas, retos y ajustes nutricionales. La instantánea enviada a Supabase excluye deliberadamente `activeSession`.

La aplicación exporta copias JSON descargables. Esas copias quedan bajo control del usuario y no pueden borrarse remotamente desde la app.

## 3. Hallazgo principal: cierre de sesión no equivale a supresión

El manejador actual de cierre de sesión ejecuta `auth.signOut()`, conserva los datos locales y muestra que siguen en el móvil. No existe en el frontend inspeccionado un flujo de eliminación de cuenta ni una llamada a eliminación de usuario de Supabase Auth.

Riesgos:
- Los datos de la cuenta pueden permanecer en el navegador después de cerrar sesión.
- Si se inicia sesión con otra cuenta en el mismo perfil del navegador, el conjunto local compartido podría mostrarse o mezclarse antes de resolver la sincronización.
- Eliminar la cuenta remota no elimina por sí solo `localStorage`, las copias JSON descargadas ni posibles datos de caché/diagnóstico de proveedores.

## 4. Supabase: tablas y relaciones verificadas

Consulta de tablas públicas: únicamente:
- `public.user_app_data`
- `public.user_entitlements`
- `public.user_roles`

Consulta de claves externas a `auth.users`: las tres tablas anteriores tienen `ON DELETE CASCADE`. Las tablas internas de Auth también muestran cascadas para identidades, sesiones, factores MFA y otras credenciales; `auth.scim_users` usa `ON DELETE SET NULL`.

Funciones encontradas en los esquemas `public` y `auth`:
- Funciones estándar `auth.email`, `auth.jwt`, `auth.role`, `auth.uid`.
- `public.handle_new_user_entitlement` (`SECURITY DEFINER`): crea el registro de entitlement al registrarse una cuenta.
- `public.rls_auto_enable` (`SECURITY DEFINER`): event trigger para activar RLS al crear tablas.

Trigger visible en `information_schema.triggers`:
- `auth.users`, evento INSERT, AFTER, ejecuta `handle_new_user_entitlement()`.
- No se encontró un trigger de eliminación en esa consulta.

La cascada de las tres tablas públicas está verificada por catálogo PostgreSQL. No se ha ejecutado ningún borrado real de cuenta.

## 5. Requisitos técnicos para una eliminación segura

1. Solicitud clara desde Perfil/Privacidad y datos, con explicación previa y confirmación reforzada.
2. La eliminación de `auth.users` debe ejecutarse exclusivamente en servidor mediante Supabase Admin API/Edge Function con secreto `service_role`; nunca exponer ese secreto en JavaScript, HTML, repositorio o navegador.
3. La función debe verificar la identidad del usuario que solicita el borrado y eliminar únicamente el ID autenticado; no aceptar un ID arbitrario del cliente.
4. Debe devolver éxito solo después de confirmar el resultado del borrado remoto. Si falla, conservar la sesión/datos y mostrar un error claro.
5. Tras confirmación remota, limpiar del dispositivo los datos locales atribuibles a esa cuenta, su sesión y metadatos de sincronización, sin borrar datos de otra cuenta ni los datos ficticios salvo que corresponda y se informe.
6. Diseñar el aislamiento local por cuenta antes de permitir varias cuentas en un mismo navegador. La migración desde `ge_v5` debe conservar el conjunto actual y no resolver conflictos sobrescribiendo datos de nube o móvil automáticamente.
7. Informar al usuario de que las copias JSON descargadas por él deben borrarse también de sus archivos/dispositivos.
8. Definir qué información puede quedar temporalmente en copias de seguridad y registros de proveedores, con plazos y restricciones conforme a contratos y obligaciones legales.
9. Mantener un procedimiento alternativo de atención de solicitudes si la automatización no está disponible.

## 6. Decisiones de seguridad

- No implementar un botón que solo borre `localStorage` y lo presente como eliminación completa.
- No ejecutar `auth.admin.deleteUser` desde el navegador.
- No añadir una clave `service_role` al repositorio ni al frontend.
- No limpiar `ge_v5` automáticamente al cerrar sesión mientras no exista una migración/aislamiento seguro y una copia recuperable.
- No cambiar la política de RLS ni las tablas ya auditadas para resolver este problema.
- No publicar este documento como política de privacidad; es documentación técnica interna.

## 7. Próximas fases

A. Revisar configuración de Auth, logs, retención y copias de seguridad de Supabase; revisar GitHub Pages/jsDelivr y sus condiciones/DPA/subprocesadores.  
B. Diseñar y probar aislamiento local por cuenta y migración segura de datos existentes, incluyendo modo de pruebas y sesión activa.  
C. Crear y desplegar una Supabase Edge Function de eliminación, con secreto configurado solo en el entorno Supabase, autorización por JWT y pruebas controladas.  
D. Integrar el flujo de solicitud/confirmación en Perfil, limpiar el dispositivo tras éxito remoto y verificar errores/reintentos.  
E. Revisar política de privacidad, aviso legal, condiciones y textos de interfaz con abogado especializado antes de publicar o monetizar.

## 8. Estado

Auditoría de esquema público, relaciones FK, funciones y trigger de creación: completada según consultas realizadas el 29/11/2026.  
Revisión de almacenamiento local: inspección estática completada; aislamiento por cuenta y eliminación local aún no implementados.  
Eliminación de cuenta: NO implementada.  
Revisión jurídica: pendiente.  
No declarar cumplimiento RGPD/LSSI completo hasta finalizar las comprobaciones y la revisión profesional.

## 9. Segunda pasada de flujo frontend: aislamiento local por cuenta (29/11/2026)

Se ha inspeccionado el flujo real de arranque, persistencia, autenticación, sincronización y modo de pruebas en `index.html` (rama `main`, blob SHA `18e007054d569173081029751279c2ac8b14bc88`).

### Secuencia actual observada
1. Al cargar el script, se lee `ge_test_mode`; después se carga inmediatamente `ge_test_v1` o `ge_v5` (con fallback a `ge_v4/ge_v3/ge_v2`).
2. Se inicializan y muestran vistas con esos datos locales.
3. Solo al final del script se ejecuta `cloudInit()`, que recupera la sesión Supabase y llama a `cloudHandleSession()`.
4. Por tanto, el contenido local se carga y puede renderizarse antes de saber qué cuenta está autenticada.
5. `cloudSyncEnabled()` exige cuenta, resolución y coincidencia de `ge_cloud_sync_user`; esto protege el envío automático, pero no impide que el contenido global local se muestre antes de resolver la identidad.
6. `cloudLogout` cierra la sesión Supabase, pero mantiene `ge_v5` y los datos en memoria.
7. `ge_test_v1` y `ge_test_mode` están separados del conjunto principal. Entrar/salir del modo prueba modifica esas claves y vuelve a cargar el conjunto principal.

### Riesgo confirmado por inspección
`ge_v5` es una clave compartida, no una clave por usuario. Si se usa el mismo perfil del navegador con distintas cuentas, los datos locales de una cuenta pueden permanecer visibles mientras se resuelve la nueva sesión o presentarse como datos locales disponibles para otra cuenta. La comprobación de sincronización reduce el riesgo de escritura automática, pero no soluciona la exposición local ni garantiza que el usuario no elija manualmente guardar el conjunto equivocado.

### Diseño obligatorio antes de modificar el frontend
- No cambiar todavía `persist()` de forma aislada: la carga inicial, el renderizado, la autenticación, los conflictos y el modo prueba deben migrar juntos.
- Introducir almacenamiento principal separado por identidad, con claves derivadas de UID autenticado; mantener un espacio independiente para datos de invitado y conservar el modo prueba aislado.
- No usar el correo como identificador de almacenamiento; usar el UID Supabase.
- Bloquear la presentación/edición del conjunto principal hasta resolver la sesión inicial y seleccionar el espacio local correcto.
- Migrar `ge_v5` al espacio de la cuenta solo si existe una asociación previa verificable `ge_cloud_sync_user === UID`. Si no hay asociación inequívoca, conservar el conjunto antiguo intacto y ofrecer una decisión explícita; nunca asignarlo automáticamente a una cuenta distinta.
- Si no hay sesión, no mostrar un `ge_v5` que esté marcado como perteneciente a otra cuenta. Los datos antiguos sin propietario deben tratarse como legado/ invitado y no subirse a una cuenta sin consentimiento.
- Conservar `activeSession` en la migración local aunque no se incluya en `cloudSnapshot()`.
- No borrar las claves antiguas durante la primera migración. Mantenerlas como respaldo hasta verificar carga, guardado, restauración, cambio de cuenta, cierre de sesión y modo prueba.
- Al cambiar de UID, detener temporizadores y guardados pendientes, cambiar el conjunto de datos en memoria y volver a renderizar antes de habilitar edición.
- El botón de cierre de sesión debe dejar la app en espacio invitado vacío o en pantalla de acceso, sin exponer los datos de la cuenta anterior.
- La eliminación remota de cuenta solo podrá limpiar las claves locales identificadas con ese UID, después de confirmación de servidor; no debe borrar el espacio de invitado, otras cuentas, el modo prueba ni archivos JSON descargados.

### Plan de implementación y validación
1. Preparar una copia de seguridad local antes de cualquier migración; no pedir al usuario que comparta el archivo ni su contenido.
2. Implementar una capa única de carga/guardado con espacios `guest`, `user:<uid>` y `test`, con migración conservadora y sin borrar claves antiguas.
3. Hacer que la resolución inicial de Auth preceda a la carga y renderizado de datos personales.
4. Adaptar login, registro, recuperación, logout, sincronización, restauración y entrada/salida de modo prueba a esa capa.
5. Probar con dos identidades de prueba distintas, sesión sin autenticar, cambio de cuenta, offline, conflicto nube/local, sesión activa y modo prueba. No usar la cuenta real del creador para pruebas destructivas ni borrar datos reales.
6. Solo después de validar la migración y el aislamiento, implementar la función de eliminación de cuenta.

### Estado de esta pasada
- [x] Se identificó el orden de arranque y el uso de la clave local global.
- [x] Se confirmó que el cierre de sesión no cambia ni elimina el conjunto local.
- [x] Se definió la migración conservadora y el aislamiento requerido.
- [x] Primera fase de aislamiento local implementada en index.html el 29/11/2026; pendiente validación funcional en navegador/dispositivos.
- [ ] Pruebas con identidades separadas pendientes.

Este hallazgo es una prioridad de privacidad. La primera fase de código se implementó después del análisis; no se han consultado, borrado ni modificado directamente datos del dispositivo del usuario durante esta intervención.


## 10. Primera fase de implementación del aislamiento local (29/11/2026)

Cambios realizados en index.html:
- Espacio de cuenta: ge_v5_user_<uid>, usando UID de Supabase, no correo.
- Espacio invitado: ge_v5_guest.
- Espacio de pruebas conservado: ge_test_v1 y ge_test_mode.
- El arranque normal comienza con datos vacíos y una pantalla de espera; la carga de datos personales se realiza después de resolver la sesión inicial.
- Al iniciar sesión, se carga exclusivamente el espacio asociado al UID.
- Al cerrar sesión, se cambia al espacio invitado; no se mantiene visible el conjunto de la cuenta anterior.
- La migración automática desde ge_v5 solo se permite cuando ge_cloud_sync_user coincide exactamente con el UID autenticado. Para invitados, solo se migra si no existe marcador de propietario.
- La clave antigua ge_v5 no se borra ni se sobrescribe. Se conserva como respaldo de origen; se guarda además un pequeño marcador de preservación, no una segunda copia completa.
- activeSession se conserva en el conjunto local de la cuenta.
- La restauración desde nube y la importación de copias usan el espacio activo de la cuenta/invitado mediante persist().
- Se añadió control de época de sesión para ignorar respuestas tardías de una cuenta anterior durante cambios de sesión.
- Se actualizó Service Worker a gym-evolution-v100.

### Límites y pruebas pendientes
- No se ha ejecutado todavía una prueba funcional en el móvil del usuario ni con dos cuentas de prueba.
- No se ha probado cuota/espacio local lleno ni fallo de escritura durante la migración.
- Si existen datos invitados y el usuario inicia sesión, esos datos no se asignan automáticamente a la cuenta: permanecen en ge_v5_guest. Hace falta diseñar una importación voluntaria explícita para ese caso.
- Si el marcador ge_cloud_sync_user no coincide con el UID, la app no migra el antiguo ge_v5 a esa cuenta; se conserva el origen y se requiere recuperación/decisión controlada.
- La eliminación de cuenta, Edge Function y limpieza selectiva siguen sin implementarse.

Estado: primera fase de aislamiento implementada en código; no declararla validada ni lista para producción hasta completar pruebas controladas y revisar cualquier incidencia.


## Actualización de implementación — 29/11/2026 (después de la primera auditoría)

### Aislamiento local
- La implementación de espacios `ge_v5_user_<uid>`, `ge_v5_guest` y `ge_test_v1` ya estaba presente en la rama principal.
- Se amplió `scripts/browser-smoke.cjs` para comprobar en Chromium que dos UID de prueba recuperan perfiles distintos, que el espacio invitado no se mezcla y que `activeSession` se conserva en el almacenamiento local.
- Esta prueba automatizada no sustituye aún el ensayo con dos cuentas Supabase reales ni la prueba de cuota local llena/cambio de cuenta en un dispositivo. No se han usado ni modificado datos reales del creador.

### Eliminación de cuenta
- Se creó `supabase/functions/delete-account/index.ts` y se desplegó la Edge Function `delete-account` en el proyecto activo, versión 2, `verify_jwt=true`.
- El servidor verifica el JWT, exige que la autenticación sea reciente (últimos 10 minutos), requiere la confirmación literal `ELIMINAR CUENTA` y deriva el UID exclusivamente del usuario autenticado. No acepta UID del cliente ni expone `service_role` al frontend.
- Se integró en Perfil un flujo de eliminación con revalidación de contraseña, confirmación escrita y limpieza local selectiva únicamente después de recibir confirmación remota. Conserva el espacio invitado, el modo de pruebas, los datos de otras cuentas y las copias JSON descargadas.
- No se ha ejecutado una eliminación real. La verificación final deberá hacerse con una cuenta de prueba desechable creada expresamente para ello; nunca con la cuenta creadora.
- La cascada `ON DELETE CASCADE` ya verificada elimina las filas de `user_app_data`, `user_entitlements` y `user_roles` asociadas al usuario.

### Hallazgo de seguridad corregido
- Supabase Security Advisor detectó que `public.rls_auto_enable()` era ejecutable por `anon` y `authenticated` pese a ser `SECURITY DEFINER`.
- Se revocó `EXECUTE` a `PUBLIC`, `anon`, `authenticated` y `service_role`. El evento DDL que activa RLS conserva su función; las comprobaciones de privilegios confirmaron que anon y authenticated ya no pueden invocarla.
- Tras el cambio, Security Advisor ya no muestra esa exposición. Sigue apareciendo el aviso independiente de protección contra contraseñas filtradas desactivada; debe activarse desde Auth > Security/Password Protection en el panel de Supabase antes de abrir el registro al público.

### Estado real
- Aislamiento: implementación existente + prueba automatizada añadida; pendiente resultado CI y validación con identidades reales de prueba.
- Eliminación: Edge Function desplegada e interfaz integrada; pendiente resultado CI y prueba completa con cuenta de prueba.
- Privacidad legal: sigue pendiente revisar retención, copias, proveedores y textos con asesoría jurídica. Este documento sigue siendo auditoría técnica interna, no política legal.


### Endurecimiento adicional de eliminación — 29/11/2026
- Versión 3 de la Edge Function `delete-account` revoca globalmente los refresh tokens del usuario antes de eliminar `auth.users`. Los access JWT ya emitidos no pueden revocarse inmediatamente y siguen siendo válidos hasta su expiración, conforme a Supabase Auth; al eliminar el usuario se borran las filas asociadas por cascada.
- La limpieza local elimina `ge_v5_user_<uid>`, metadatos de sincronización de ese UID y, únicamente cuando `ge_cloud_sync_user` demuestra que pertenecía a esa cuenta, también el legado `ge_v5` y su marcador de preservación. No elimina el espacio invitado ni datos de otras cuentas.
- Si el servidor confirma la eliminación pero el navegador impide limpiar el almacenamiento local, la interfaz distingue ese caso y no afirma que la eliminación remota haya fallado.


## Resultado de implementación y publicación V7.7 — 29/11/2026

- GitHub Actions #46273558729: `Localization and JavaScript checks`, `Real browser checks on mobile viewport` y `Publish only after all quality checks pass` completados con SUCCESS.
- El test de navegador confirma aislamiento local entre dos UID ficticios, invitado separado y conservación de sesión activa. No sustituye una prueba con dos cuentas Supabase reales.
- Edge Function `delete-account` desplegada y verificada como ACTIVE v3, `verify_jwt=true`. Exige JWT válido, autenticación reciente, confirmación literal, revoca refresh tokens globales y elimina exclusivamente el UID verificado.
- Interfaz de eliminación integrada en Perfil; la limpieza local solo ocurre tras éxito remoto y se limita a las claves de la cuenta afectada. Los archivos JSON descargados quedan bajo control del usuario.
- `public.rls_auto_enable()` sigue conectado al event trigger `ensure_rls` (`ddl_command_end`), pero ya no puede ser invocado por `anon` ni `authenticated`; Security Advisor confirma que desapareció el hallazgo de función SECURITY DEFINER pública.
- Único aviso de seguridad restante del Advisor: Leaked Password Protection desactivado. Debe activarse manualmente en Auth settings.
- No se ha eliminado ninguna cuenta ni se ha probado el borrado con una cuenta real. La prueba destructiva queda reservada a una cuenta desechable.
- La revisión jurídica, la política definitiva de privacidad/retención, la prueba con dos identidades reales y la prueba de almacenamiento lleno siguen pendientes.

Estado final: aislamiento implementado y con prueba automatizada básica superada; eliminación implementada y desplegada, pendiente prueba destructiva controlada; no declarar aún privacidad legal ni validación integral de múltiples cuentas como completadas.

- El control de eliminación permanece desactivado sin sesión y bloquea la operación mientras haya una subida activa o programada, para evitar que una sincronización compita con el borrado remoto.
