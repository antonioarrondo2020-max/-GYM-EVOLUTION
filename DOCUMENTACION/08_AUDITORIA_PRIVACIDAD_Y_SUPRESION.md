# GYM EVOLUTION — Auditoría técnica de privacidad y supresión

Última actualización: 02/12/2026 · V7.12.4 · Estado: implementación técnica revisada; validaciones reales pendientes.

**Documento interno. No es una política de privacidad ni certifica por sí solo el cumplimiento RGPD/LSSI.**

## 1. Alcance comprobado
- Frontend `index.html` de la rama `main`, almacenamiento local, autenticación, sincronización, flujo de eliminación y pruebas automatizadas.
- Proyecto Supabase `trqeezjhdsoazeakouft`: tablas, policies RLS, advisors y Edge Function.
- GitHub Actions y publicación Pages V7.9.
- La revisión es estática y automatizada. No equivale a una prueba real con dos cuentas Supabase, una eliminación real o una auditoría legal.

## 2. Almacenamiento y aislamiento
- Cuenta autenticada: `ge_v5_user_<uid>`; invitado: `ge_v5_guest`; pruebas: `ge_test_v1`.
- El legado `ge_v5` solo se migra a una cuenta si el marcador `ge_cloud_sync_user` coincide exactamente con el UID autenticado; no se asigna a una identidad diferente.
- El arranque espera la resolución de Auth antes de presentar datos personales.
- `activeSession` permanece en almacenamiento local y se excluye del snapshot enviado a la nube.
- La prueba Playwright/Chromium separa dos UID ficticios, invitado y sesión activa. **No sustituye** el ensayo con dos cuentas reales.
- El UID de prueba fijo que estaba en producción y la lógica que desconectaba/eliminaba sus claves se han retirado.

## 3. Sincronización y cambios de cuenta
- Cada operación de subida captura cliente Supabase, UID, época de sesión y snapshot al comenzar.
- Tras cada espera asíncrona comprueba que la identidad sigue siendo la misma antes de escribir metadatos locales o actualizar el estado de interfaz.
- Los temporizadores guardan UID y época; las operaciones antiguas se descartan al cambiar de cuenta.
- Esta protección evita que una respuesta tardía de una sesión anterior se atribuya localmente a la cuenta nueva. La base de datos sigue aplicando RLS como barrera definitiva.
- Falta validar con dos cuentas Supabase reales y comprobar cambio de cuenta durante una subida real.

## 4. Supabase y RLS
- `public.user_app_data`, `public.user_entitlements` y `public.user_roles` tienen políticas de propiedad para `authenticated`.
- Las cinco políticas detectadas por Performance Advisor se han actualizado a `(select auth.uid()) = user_id` y la migración `20261129150628_optimize_user_rls_auth_uid` está aplicada.
- `public.rls_auto_enable()` mantiene el event trigger `ensure_rls`; su ejecución está revocada a roles de API y el hallazgo de función SECURITY DEFINER pública dejó de aparecer.
- Security Advisor sigue señalando Leaked Password Protection desactivado. Debe activarse en Auth antes de abrir el registro públicamente.
- El índice no utilizado `user_app_data_updated_at_idx` se eliminó mediante la migración `20261129151211_drop_unused_user_app_data_updated_at_index`; el cliente consulta por la PK `user_id` y no filtra ni ordena por `updated_at`.

## 5. Eliminación de cuenta
- Edge Function `delete-account`: ACTIVE v4, `verify_jwt=true`.
- Tras eliminar Auth, la función comprueba automáticamente que `user_app_data`, `user_entitlements` y `user_roles` tienen cero filas para el UID eliminado. Devuelve el resultado por tabla (`deleted`, `remaining_rows` o `verification_error`) y no presenta la verificación como completa si alguna consulta falla.
- La limpieza local sigue ejecutándose desde el cliente solo tras éxito remoto. Los registros técnicos y backups de Supabase quedan sujetos a la retención del proveedor; no se purgan desde la app.
- Requiere JWT válido, autenticación reciente (10 minutos), confirmación literal `ELIMINAR CUENTA`; obtiene el UID exclusivamente del JWT.
- Revoca refresh tokens globales antes de eliminar el usuario de Auth. Los access JWT ya emitidos pueden seguir válidos hasta expirar.
- La eliminación de `auth.users` activa la cascada FK de `user_app_data`, `user_entitlements` y `user_roles`.
- Perfil pide contraseña actual y frase de confirmación. La limpieza local se ejecuta solo después de éxito remoto y se limita a las claves identificadas con el UID afectado.
- No elimina archivos JSON descargados ni copias/backups/logs retenidos por proveedores.
- **No se ha borrado ninguna cuenta.** La prueba extremo a extremo requiere una cuenta desechable independiente; nunca usar la cuenta principal del creador.

## 6. Pruebas y estado
### Superadas
- Auditoría automatizada de seis idiomas.
- Browser smoke Chromium en viewport móvil, incluida la simulación de `QuotaExceededError` en almacenamiento local.
- Separación local automatizada entre UID ficticios, invitado y modo pruebas.
- Publicación Pages V7.8 condicionada a los controles de calidad.
- Estado activo y configuración JWT de la Edge Function revisados.
- Advisor dejó de mostrar exposición pública de `rls_auto_enable()`.

### Pendientes
- El recuento de Auth del 29/11/2026 devuelve una sola cuenta; no hay una identidad desechable adicional disponible. No se ha creado ni eliminado ninguna cuenta.
1. Login/cambio entre dos cuentas Supabase reales, comprobando que A no ve ni sobrescribe B.
2. Eliminación completa con cuenta desechable y verificación de Auth, cascadas y limpieza local.
3. Entrenamiento personal real y sincronización, reservado expresamente para el cierre final del proyecto.
4. Revisar retención de backups, logs, Auth y proveedores; asesoría legal profesional.
5. Leaked Password Protection sigue desactivada: Supabase la ofrece solo en Pro o superior; el proyecto está en Free. No se actualizará el plan ni se generará coste sin autorización expresa.
6. Validación Safari/PWA en iPhone físico (el usuario no dispone de iPhone).

## 7. Límites y decisiones de alcance
- No se ha realizado prueba destructiva ni eliminado datos reales.
- No se han pedido ni almacenado contraseñas, tokens o claves privadas.
- EVO AI remoto queda aplazado con presupuesto 0 €/mes.
- No hay pagos ni suscripciones Premium activas; no activar sin autorización expresa.
- Esta auditoría técnica no debe publicarse como política de privacidad ni presentarse como certificación legal.


## Almacenamiento local — V7.9 — 29/11/2026
- `persist()` captura fallos de escritura y comunica al usuario que libere espacio; evita que una excepción de cuota no controlada rompa el flujo.
- La prueba Playwright simula `QuotaExceededError` únicamente sobre la clave ficticia `ge_test_v1`; no llena ni modifica el almacenamiento real.
- Prueba superada en GitHub Actions #46300914322; el pipeline completo y el despliegue Pages V7.9 terminaron en SUCCESS.


## 8. Revisión de superficie de privacidad — 02/12/2026 · V7.12.3

Revisión estática adicional del código actual de `main`:

- No se han encontrado llamadas a `document.cookie`, Cookie Store API ni APIs de acceso a cookies en `index.html` o `sw.js`.
- No se han encontrado integraciones conocidas de analítica/publicidad (Google Analytics/Tag Manager, Meta Pixel, Hotjar, Clarity, Mixpanel, Segment o Matomo) en el código estático revisado.
- La aplicación sí utiliza `localStorage` para datos de perfil, progreso y estado funcional. Esta tecnología y sus finalidades deben explicarse en la información al usuario.
- La biblioteca `@supabase/supabase-js` se descarga desde jsDelivr. Por tanto, el navegador establece una conexión con ese tercero y puede transmitir datos técnicos de conexión, como IP y agente de usuario. Deben revisarse sus condiciones, subencargados y transferencias, e incluirse la información pertinente en la documentación legal.
- El Service Worker solo intercepta solicitudes del mismo origen; no se ha detectado que almacene respuestas de terceros en su caché.
- El frontend contiene una clave publicable de Supabase, no una clave `service_role` ni una clave secreta. La clave publicable es propia de un cliente público; la seguridad depende de RLS y de no exponer credenciales privilegiadas.
- Esta comprobación es estática. No demuestra por sí sola la ausencia de cookies emitidas por el servidor, cabeceras de terceros, ni el comportamiento de red de todos los navegadores. Se necesita una inspección de red en navegador para cerrar ese punto.

### 8.1. Control continuo incorporado

Se ha añadido `scripts/privacy-surface-audit.cjs` y un paso al workflow `.github/workflows/quality.yml` para detectar nuevas APIs de cookies, rastreadores conocidos, scripts externos no revisados, cambios en el almacenamiento y exposición accidental de claves privilegiadas. La incorporación queda pendiente de que el workflow asociado termine correctamente.

### 8.2. Hallazgo actual de Supabase Auth

El Security Advisor devuelve una única advertencia: `auth_leaked_password_protection`. La documentación actual de Supabase indica que la comprobación de contraseñas filtradas mediante HaveIBeenPwned requiere Pro o superior. El proyecto está en Free, por lo que no se ha activado ni se actualizará el plan sin autorización expresa. La interfaz actual exige al menos 8 caracteres; queda pendiente confirmar en el panel de Auth la longitud y complejidad configuradas en servidor. La comprobación de longitud del frontend no sustituye la configuración de Auth ni la protección contra contraseñas filtradas.

### 8.3. Estado que no debe darse por cerrado

- Política de cookies: pendiente de determinar jurídicamente tras revisar tráfico de red, almacenamiento y tecnologías de terceros; la ausencia de APIs de cookies en el código no resuelve por sí sola el análisis.
- Política de privacidad, aviso legal y condiciones: siguen siendo borradores hasta la validación de la abogada.
- Domicilio del titular: no se publica ni se inventa.
- Eliminación: la Edge Function activa es v4 y verifica las tres tablas de aplicación; sigue pendiente una prueba destructiva con una cuenta desechable y la confirmación documental de retención del proveedor.


## 9. Corrección del flujo de supresión — V7.12.4

Se ha corregido el frontend para comprobar `cleanup_verified` devuelto por la Edge Function `delete-account`. Antes, el cliente comprobaba `success` pero no distinguía una eliminación de Auth exitosa de una verificación incompleta de las filas asociadas. Ahora:
- La sesión y los datos locales de la cuenta se limpian tras confirmarse la eliminación de Auth.
- Si la limpieza local falla, se informa de ese problema.
- Si el servidor no puede verificar que las tres tablas estén vacías, la interfaz no presenta la operación como una eliminación totalmente verificada e indica que se contacte con soporte.
- El nuevo mensaje está traducido a los seis idiomas.

La base de datos confirma que las tres FK hacia `auth.users` tienen acción `ON DELETE CASCADE` (`confdeltype = c`). No se ha ejecutado ninguna eliminación real durante esta revisión. La prueba extremo a extremo con cuenta desechable sigue pendiente.
