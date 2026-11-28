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
