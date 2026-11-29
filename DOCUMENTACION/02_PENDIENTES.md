# GYM EVOLUTION — Lista maestra de cierre

Última actualización: 29/11/2026 · V7.9 publicada · Rama `main`

Esta es la única lista maestra. No repetir pruebas ya superadas. Una revisión estática o una prueba con datos ficticios no se presenta como una prueba real de cuenta.

## Completado y no repetir

- [x] Auditoría automatizada de textos y estructura de los seis idiomas ES/EN/FR/DE/IT/PT.
- [x] Pruebas Chromium en viewport móvil y publicación GitHub Pages condicionada a que pasen los controles.
- [x] Confirmación visual del usuario en móvil: navegación por las ventanas y cambio visual de idioma (V7.6). La naturalidad de traducciones no hispanas no se considera validada por el usuario.
- [x] Aislamiento local implementado: `ge_v5_user_<uid>`, `ge_v5_guest` y `ge_test_v1`; migración conservadora y preservación de sesión activa.
- [x] Prueba automatizada con dos UID ficticios: separación entre cuentas, invitado separado y conservación de `activeSession`.
- [x] Retirado del frontend el UID codificado de pruebas y su lógica automática de desconexión/limpieza.
- [x] Endurecida la sincronización: cada subida captura UID, cliente, época de sesión y payload; las respuestas tardías se descartan si cambió la identidad.
- [x] Supabase: RLS de datos, roles y entitlements; optimización de cinco políticas con `(select auth.uid())` aplicada y registrada en migración.
- [x] Edge Function `delete-account` activa v4 con `verify_jwt=true`, autenticación reciente, frase de confirmación, UID derivado del JWT, revocación de refresh tokens y verificación posterior de cero filas en las tres tablas.
- [x] Flujo de eliminación integrado en Perfil; no se ha ejecutado ningún borrado real.
- [x] Exposición de `public.rls_auto_enable()` corregida: los roles de API no pueden ejecutarla y el event trigger de RLS permanece activo.
- [x] Copia JSON y restauración en modo de pruebas comprobadas; no volver a restaurar sobre datos reales.
- [x] Recuperación de copia desde Supabase confirmada en navegador independiente del mismo móvil; no equivale a otro dispositivo físico.
- [x] Cuenta creadora con rol ADMIN y Premium vitalicio verificado. No equivale a un panel de administración.
- [x] V7.9: gestión del fallo de escritura por almacenamiento local lleno; aviso traducido en seis idiomas y prueba Playwright simulada de `QuotaExceededError`, sin tocar almacenamiento ni datos reales. Pipeline y publicación Pages superados.

## Pendiente de validación real

Comprobación de Auth del 29/11/2026: el proyecto contiene actualmente una sola cuenta. Por eso todavía no existe una segunda identidad desechable con la que ejecutar la prueba real; no se ha creado ni eliminado ninguna cuenta.

1. [ ] **Dos cuentas Supabase independientes:** iniciar sesión con UID A, comprobar sus datos; cerrar sesión; iniciar UID B y comprobar que no ve ni sobrescribe los datos de A; volver a A y verificar persistencia. No usar la cuenta principal para pruebas destructivas.
2. [ ] **Eliminación extremo a extremo:** crear/usar una cuenta desechable bajo control del usuario; eliminarla desde Perfil y verificar Auth + cascada de `user_app_data`, `user_entitlements` y `user_roles`, así como limpieza local selectiva. Nunca usar la cuenta principal del creador en pruebas destructivas.
3. [ ] **Entrenamiento real:** registrar una sesión personal, finalizarla y comprobar su sincronización/recuperación en Supabase. Se mantiene expresamente para el final, sin inventar datos.
4. [ ] Revisión de retención de backups/logs y proveedores (Supabase, GitHub Pages y jsDelivr); revisión legal profesional antes de publicar condiciones o monetizar.
5. [ ] Activar Leaked Password Protection en Supabase Auth antes de abrir el registro al público. El Security Advisor todavía lo marca desactivado; Supabase indica que esta función está disponible solo en Pro o superior. El proyecto está en Free: no se actualizará el plan ni se generará coste sin autorización expresa.
6. [ ] Prueba física Safari/PWA en iPhone: no disponible porque el usuario no dispone de iPhone. La auditoría estática no certifica el dispositivo.

## Decisiones de alcance: no son tareas para reabrir ahora

- **EVO AI remoto:** aplazado deliberadamente; presupuesto 0 €/mes. La versión actual usa respuestas locales y voz del dispositivo.
- **Premium y pagos:** modelo acordado (Gratis permanente; Premium 4,99 €/mes; prueba voluntaria de 7 días; creador vitalicio), pero no hay pasarela, cobros ni control completo de módulos Premium. No activar pagos ni contratar proveedor sin autorización expresa.
- No pedir al usuario que valide idiomas que no conoce; las comprobaciones automáticas ya están superadas.
- No pedir un iPhone ni comprar un dispositivo para la prueba iOS.

## Salvaguardas

- No usar ni eliminar la cuenta principal `antonioarrondo91@hotmail.com` en pruebas destructivas.
- No borrar datos reales, caché ni copias para forzar pruebas.
- No pedir ni guardar contraseñas, tokens o claves privadas.
- No afirmar cumplimiento RGPD/LSSI completo: esta auditoría técnica no sustituye la revisión jurídica.
