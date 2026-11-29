# GYM EVOLUTION — Especificación técnica Gratis/Premium

Fecha de revisión: 29/11/2026 · frontend V7.8  
Estado: matriz aprobada; tablas `user_entitlements` y `user_roles` aplicadas; cuenta creadora verificada como ADMIN + Premium activo sin caducidad. La app consulta el plan y el usuario confirmó en el móvil «CREADOR · PREMIUM VITALICIO». Pagos, pruebas gratuitas y controles completos de acceso a módulos Premium siguen desactivados o pendientes.

## Decisiones de producto vigentes
- Gratis: perfil y objetivos básicos; rutinas y registro de entrenamientos; historial básico y seguimiento de peso; retos básicos; guía general de alimentación y calculadora básica/orientativa de calorías.
- Premium: 4,99 €/mes, con 7 días de prueba; nutrición personalizada (objetivos y macros adaptados, menú con cantidades, sustituciones y lista de compra); estadísticas avanzadas; retos/recompensas especiales; EVO AI personalizado cuando exista IA real.
- La nutrición debe admitir alimentación omnívora y vegetariana, y planes de 3, 4 o 5 comidas. La opción de tres comidas es una preferencia personal, no un límite global.
- La calculadora básica y la guía general permanecen Gratis; la personalización nutricional y el menú adaptado son Premium.
- No activar cobros hasta validar registro, datos y pagos y recibir autorización expresa.
- No contratar IA remota ni generar costes de IA sin autorización; el presupuesto acordado inicialmente es 0 €/mes.
- Nutrición: contemplar alimentación omnívora y vegetariana, y planes de 3, 4 o 5 comidas. La preferencia personal de tres comidas no debe convertirse en una limitación para todos los usuarios.

## Inventario funcional a partir del frontend actual

| Área | Estado actual | Tratamiento propuesto |
|---|---|---|
| Perfil y objetivos básicos | Existe | Gratis |
| Rutinas semanales básicas | Existe | Gratis |
| Registro y guardado de sesiones | Existe | Gratis |
| Historial básico de ejercicios y sesiones | Existe | Gratis |
| Retos diarios/semanales básicos (Modo Supervivencia) | Existe | Gratis |
| Órdenes actuales de EVO AI | Respuestas locales de demostración, no IA remota | No presentarlas como IA personalizada Premium; conservar como demostración básica mientras no exista servicio Premium real |
| EVO AI personalizado | No existe conexión remota | Premium futuro; requiere servicio remoto y control de coste |
| Nutrición: guía general | Existe | Mantener una guía básica gratuita |
| Calculadora, objetivos y menú personalizado | Existe actualmente en frontend | Candidata a Premium; antes de restringirla, definir qué vista básica gratuita se mantiene y probar el flujo |
| Estadísticas avanzadas | No se encontró un módulo avanzado independiente | Diseñar e implementar como función nueva Premium; no bloquear el historial básico |
| Retos/recompensas especiales | No se encontró un sistema Premium separado | Diseñar como función nueva Premium; mantener retos básicos gratis |

## Arquitectura necesaria para permisos reales

1. **Fuente de verdad del plan en servidor.** Las tablas `public.user_entitlements` y `public.user_roles` ya están creadas y aplicadas. El plan y el rol se consultan con la sesión autenticada y RLS; las futuras transiciones de suscripción deberán proceder de procesos de servidor verificados.
2. **Alta segura por defecto.** Todo usuario nuevo debe recibir modalidad Gratis por defecto. Nunca confiar en un valor `premium` guardado en localStorage, JSON de copia de seguridad o parámetros manipulables del navegador.
3. **RLS.** El usuario autenticado solo podrá consultar su propio estado. El cliente no podrá concederse Premium ni cambiar el estado o las fechas. Las altas/cambios de plan se harán desde un proceso de servidor con credenciales privadas.
4. **Cliente.** Al iniciar sesión, consultar el entitlement del usuario y representar las funciones permitidas. Si no se puede consultar, aplicar el comportamiento seguro Gratis y mostrar un mensaje de error recuperable; no borrar datos ni cerrar sesión.
5. **Protección real de servicios.** Ocultar botones en el frontend es solo una mejora de interfaz, no seguridad. Cualquier servicio Premium remoto (por ejemplo, IA personalizada) debe comprobar el entitlement en servidor antes de responder.
6. **Prueba de 7 días y pagos.** Antes de programarlos hay que elegir y autorizar proveedor, definir el momento de inicio, renovación, cancelación, expiración, reintentos, reembolsos y tratamiento de errores. Los cambios de estado deben proceder de webhooks verificados en servidor, nunca de una respuesta del navegador.
7. **Sin cobros en esta fase.** No crear checkout activo, no pedir datos bancarios, no iniciar pruebas de pago y no introducir claves privadas en GitHub ni en el frontend.

## Fases de implementación

- **Fase A — base de planes sin cobros:** matriz funcional aprobada; tablas y RLS aplicadas; lectura autenticada del entitlement integrada y estado del creador comprobado. Pendiente validar un usuario Gratis independiente y completar controles de acceso seguros antes de restringir cualquier función.
- **Fase B — funciones Premium:** desarrollar estadísticas avanzadas y retos especiales; preparar el endpoint seguro para EVO AI solo cuando exista autorización de coste; validar que las funciones Premium no puedan usarse sin entitlement válido.
- **Fase C — suscripciones:** elegir proveedor de pago con autorización expresa; implementar checkout, webhooks firmados, prueba de 7 días, renovación/cancelación y gestión de estados; probar en entorno de pruebas antes de producción.
- **Fase D — validación:** probar alta Gratis, Premium de prueba, Premium activo, cancelación, expiración, pérdida de conexión, sesión en otro dispositivo y restauración. Confirmar que las copias de seguridad no pueden cambiar permisos.

## Límites y decisiones pendientes
- No se ha identificado ni elegido proveedor de pagos.
- Las tablas de entitlement/rol sí están creadas y sus políticas RLS aplicadas. No existe todavía un sistema de suscripción con cobros, checkout ni webhooks.
- No hay Edge Function de checkout/webhook ni servicio remoto de IA.
- La distribución de nutrición queda decidida: guía general y calculadora básica/orientativa Gratis; objetivos/macros personalizados, menú con cantidades, sustituciones y lista de compra Premium. Antes de bloquear funciones existentes, implementar y probar permisos seguros y comprobar la experiencia Gratis.
- La versión visible V7.8 incorpora la tarjeta de planes y consulta el estado de la cuenta. No se deben bloquear funciones existentes hasta implementar y probar los permisos efectivos de cada módulo.

## Resultado de esta auditoría
Se ha inspeccionado el frontend publicado y se han separado las funciones que ya existen de las funciones Premium que todavía no existen. Esta especificación no modifica datos de usuarios, autenticación, Supabase ni la aplicación publicada.


## Aprobación de alcance — 28/11/2026

El usuario aprobó la distribución recomendada Gratis/Premium. La modalidad Gratis debe seguir siendo útil para entrenar y llevar un seguimiento básico. La modalidad Premium aporta personalización nutricional, análisis avanzado, retos especiales y EVO AI personalizado cuando exista un servicio real. No se restringirá ninguna función de la app publicada hasta que los permisos estén implementados en servidor y probados. Esta aprobación no autoriza activar cobros, contratar servicios ni introducir claves privadas.


## Actualización de interfaz — 28/11/2026
- Se incorpora en Perfil una tarjeta informativa de planes: Gratis permanente y Premium a 4,99 €/mes.
- Premium se presenta como bloqueado temporalmente; se muestra la prueba voluntaria de 7 días como futura, sin botón funcional ni inicio automático.
- Se informa de que no hay cobros y de que las herramientas ya disponibles no se restringirán hasta que los permisos estén protegidos y probados en servidor.
- La interfaz se traduce en ES, EN, FR, DE, IT y PT.
- La pantalla no constituye todavía un control de acceso: el estado Gratis/Premium real requiere aplicar y validar la migración SQL, RLS y un servicio de servidor. No hay pagos ni prueba activa.


## Beneficio del creador — verificado el 28/11/2026
- La cuenta propietaria tiene `role=admin` y Premium vitalicio: `plan=premium`, `status=active`, `source=admin`, `current_period_ends_at=NULL`.
- El usuario confirmó en el móvil que Perfil muestra «CREADOR · PREMIUM VITALICIO» y el beneficio activo.
- El rol `admin` no implica que exista un panel administrativo ni concede capacidades administrativas adicionales no implementadas.
- El beneficio no consume prueba gratuita ni requiere cuota. Pagos y pruebas siguen desactivados.


## 28/11/2026 — Activación del beneficio del creador
- El propietario ejecutó manualmente las migraciones SUPABASE/001_user_entitlements.sql y SUPABASE/002_owner_lifetime_premium.sql en SQL Editor.
- Consulta de verificación devolvió una fila para la cuenta creadora: role=admin, plan=premium, status=active, source=admin, current_period_ends_at=NULL.
- El beneficio es Premium vitalicio, sin cuota mensual y sin consumir la prueba gratuita.
- El frontend consulta user_roles y user_entitlements usando la sesión autenticada y RLS; si no puede verificar el plan, muestra estado no verificado y no presume Premium.
- Esta lectura actualiza la tarjeta de Perfil, pero no concede aún capacidades administrativas de producto ni activa pagos, checkout o pruebas.
- Pendiente: publicación y comprobación en el móvil; después, validar un usuario Gratis independiente para asegurar la presentación por defecto.


## Estado actualizado — 29/11/2026
- La lectura del entitlement está integrada y la presentación del creador fue comprobada por el usuario en el móvil.
- Falta validar una cuenta Gratis independiente y diseñar/implementar los permisos reales de cada función Premium antes de restringir herramientas.
- No hay proveedor de pago elegido, checkout, webhooks ni cobros activos. Los 7 días de prueba son una decisión comercial futura, no una prueba activa.
- La auditoría de privacidad/supresión y la revisión por abogado especializado siguen siendo requisitos previos a publicar textos legales o monetizar.
