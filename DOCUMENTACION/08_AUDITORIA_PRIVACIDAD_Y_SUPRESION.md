# GYM EVOLUTION — Auditoría técnica de privacidad y supresión

Última actualización: 29/11/2026 · Estado: implementación técnica revisada; validaciones reales pendientes.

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
