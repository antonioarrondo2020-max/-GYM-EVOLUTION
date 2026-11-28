# GYM EVOLUTION — Lista maestra de pendientes reales

Última actualización: 28/11/2026

Esta lista se contrasta con el historial de conversación y las pruebas confirmadas. No se repiten pruebas ya realizadas. Una función implementada no se considera validada en un flujo real si solo se probó con datos ficticios.

## Completado: no repetir

- [x] Cambio real de contraseña desde una sesión autenticada y nuevo inicio de sesión con la contraseña nueva. La app confirmó «Contraseña actualizada» y después la cuenta volvió a sincronizar.
- [x] Exportación de copia de seguridad JSON: descarga realizada y contenido revisado.
- [x] Restauración de esa copia en modo de pruebas: mensaje de restauración correcta y recuperación de sesiones y registros ficticios.
- [x] Aislamiento: al salir del modo de pruebas se conservaron los datos reales; peso 49,9 kg (26/11/2026), objetivo 70 kg y cuenta sincronizada, sin sesiones ni ejercicios ficticios.
- [x] Entrenamiento completo en modo de pruebas: varios ejercicios, finalización, guardado e historial.
- [x] Temporizador y registro de ejercicios durante la sesión.
- [x] Selector RIR 0–5+, consejos y persistencia de registros.
- [x] Misión diaria y persistencia.
- [x] Modo Supervivencia, retos y contador.
- [x] Revisión visual de textos y botones en ES, EN, FR, DE, IT y PT, según confirmación del usuario.
- [x] Sistema de actualización manual: el mecanismo «Actualizar ahora» ya se había probado en una publicación anterior y se conservaron cuenta y peso.
- [x] Publicación V7.4 completada (Actions #255 correcto); la app muestra V7.4 arriba y abajo y mantiene esa versión tras cerrar y volver a abrir.
- [x] El aviso «Más tarde» se ocultó al pulsarlo en la comprobación de V7.4.

## Pendiente real / por validar

1. [ ] Primer flujo completo de entrenamiento con datos reales: registrar, finalizar y comprobar la sesión real en Progreso. No repetir la sesión ficticia ya validada.
2. [ ] Verificar que esa sesión real se sincroniza con Supabase y vuelve a estar disponible tras volver a entrar. La integración y la cuenta activa ya están implementadas; falta validar el flujo con un registro real.
3. [x] Auditoría del alcance actual de EVO AI: el código publicado confirma que las órdenes son respuestas locales programadas y que la voz usa las voces del dispositivo. No hay integración con un motor de IA remoto. Esta situación coincide con la decisión previa: presupuesto de IA 0 €/mes y no contratar servicios de pago sin autorización. La integración remota y la personalización avanzada quedan aplazadas a una fase futura; no repetir las pruebas locales ya realizadas.
4. [ ] Validación real en iPhone/Safari y prueba de instalación como PWA mediante «Añadir a pantalla de inicio». La revisión del código confirma una base PWA (manifest, display standalone, icono Apple touch, metadatos iOS y Service Worker), pero no sustituye una prueba en un iPhone físico.
5. [ ] Implementar permisos Gratis/Premium de forma segura, con Supabase como fuente de verdad, estado Gratis por defecto y RLS que impida autoasignarse Premium. Se ha preparado `SUPABASE/001_user_entitlements.sql` y `SUPABASE/002_owner_lifetime_premium.sql`; ambos son borradores sin ejecutar. El segundo prevé asignar al creador `admin` + Premium activo vitalicio (sin caducidad ni consumo de prueba), mediante UUID de `auth.users` y ejecución manual privilegiada. Falta que el propietario confirme/introduzca el UUID correcto en Supabase y ejecute las migraciones; no está activado todavía. La matriz de funciones ya está aprobada y documentada en `DOCUMENTACION/07_MODELO_COMERCIAL_IMPLEMENTACION.md`: guía general y calculadora básica/orientativa Gratis; objetivos/macros personalizados, menú con cantidades, sustituciones y lista de compra Premium. No bloquear funciones actuales hasta que los permisos estén implementados y probados. Esta aprobación no autoriza activar pagos ni IA remota.
6. [ ] Elegir proveedor de pagos y definir checkout, webhooks, prueba de 7 días, renovación y cancelación; solo después de autorizarlo y validar registro, datos y permisos. No hay proveedor elegido ni cobros activos.
7. [ ] Diseñar e implementar estadísticas avanzadas y retos/recompensas Premium; hoy no existen como módulos diferenciados.
8. [ ] Mantener pendiente la prueba física Safari/PWA en iPhone: el usuario no dispone de ese dispositivo.

## Prueba de actualización V7.4: resultado con matiz

- El aviso apareció y «Más tarde» lo ocultó.
- Después la aplicación mostró V7.4 arriba y abajo, y siguió mostrando V7.4 tras cerrar y reabrir.
- No se anotó qué versión se mostraba antes de pulsar «Más tarde»; por tanto, no se puede afirmar que esa pulsación aplazara la instalación. Tampoco se debe hacer otra publicación solo para repetir esta prueba.
- La función «Actualizar ahora» ya se había probado en una publicación anterior; no volver a probarla sin un fallo concreto.

## Reglas para no repetir ni poner en riesgo los datos

- No borrar registros, restablecer datos reales, borrar caché ni desinstalar la PWA para estas comprobaciones.
- No restaurar copias de prueba sobre datos reales.
- No pedir ni guardar contraseñas, tokens o claves privadas.
- Cuando se complete una tarea pendiente, actualizar esta lista y el registro de pruebas.


## Recuperación remota comprobada el 28/11/2026
- En una ventana de incógnito del mismo móvil se inició sesión con la cuenta existente.
- La app detectó «Hay datos en la nube» y ofreció las opciones de guardar local o recuperar desde la nube.
- Al elegir recuperar, se descargó primero una copia local de seguridad; después terminó la restauración y la app mostró el estado de copia guardada/sincronización activa.
- Se comprobaron los datos recuperados: peso 49,9 kg (26/11/2026) y objetivo 70 kg.
- Resultado: recuperación remota confirmada en almacenamiento privado independiente del navegador normal. No equivale todavía a una prueba en otro dispositivo físico.

## Sincronización: corrección publicada el 28/11/2026
- La gestión de cambios durante una subida y la conservación del mensaje de error se han corregido en el código y publicado mediante GitHub Actions #46171949300 (resultado success).
- La caché publicada del Service Worker es `gym-evolution-v97`.
- Sigue pendiente comprobar con datos reales que un cambio llega a Supabase y permanece disponible al recuperar la cuenta. No se considera completada por la revisión del código ni por la publicación.


## Resultado de auditoría — 28/11/2026

- EVO AI: alcance actual local confirmado. La conexión remota no está implementada y permanece aplazada deliberadamente con presupuesto de IA 0 €/mes.
- iOS/PWA: los archivos incluyen configuración básica compatible con instalación PWA en iOS, pero falta la prueba funcional en Safari de un iPhone físico.
- Modelo comercial: decisiones de producto y precio ya estaban acordadas; falta implementar y probar técnicamente suscripciones y permisos. No hay que volver a decidir desde cero el precio ni las funciones acordadas.


### Límite de validación iOS
El usuario no dispone de un iPhone. Se completa la auditoría estática de los archivos, pero queda pendiente la prueba física en Safari y la instalación/apertura standalone. No comprar ni solicitar un dispositivo para esta comprobación.


## Avance de implementación Gratis/Premium — 28/11/2026
- Se inspeccionaron las secciones actuales del frontend y se creó `DOCUMENTACION/07_MODELO_COMERCIAL_IMPLEMENTACION.md` con inventario, matriz de funciones, arquitectura segura, fases y decisiones pendientes.
- No se modificó `index.html`, `sw.js`, autenticación, datos de usuario ni configuración de Supabase. No se activaron pagos.
- El usuario aprobó la distribución concreta de nutrición Gratis/Premium: guía general y calculadora básica/orientativa Gratis; personalización de objetivos/macros, menú con cantidades, sustituciones y lista de compra Premium. Se mantiene la app sin restricciones hasta implementar y probar permisos de servidor y RLS.


## Aprobación de matriz Gratis/Premium — 28/11/2026
- [x] Distribución funcional aprobada: Gratis conserva guía general y calculadora básica/orientativa; Premium incorpora nutrición personalizada (objetivos/macros, menú con cantidades, sustituciones y lista de compra), además de estadísticas avanzadas, retos especiales y EVO AI personalizado cuando exista IA real.
- [ ] Pendiente técnico: diseñar/revisar SQL y RLS, establecer Gratis por defecto y validar el entitlement en la app y en los servicios de servidor. Sin cobros ni bloqueos hasta superar esas pruebas.


## Interfaz Gratis/Premium — 28/11/2026
- [x] Tarjeta informativa de planes añadida al Perfil: Gratis permanente, Premium 4,99 €/mes, prueba voluntaria de 7 días y estado bloqueado temporalmente.
- [x] Aviso explícito de que no hay cobros ni activación automática de la prueba.
- [x] Traducciones añadidas para ES, EN, FR, DE, IT y PT.
- [ ] Pendiente: aplicar y validar la migración SQL/RLS en Supabase y conectar el entitlement de servidor. La tarjeta visual no se considera seguridad ni restringe herramientas actuales.
- [ ] Pendiente: implementar inicio voluntario y expiración segura de la prueba mediante servicio de servidor; elegir pasarela solo con autorización expresa.


## Beneficio del creador — 28/11/2026
- Decisión: la cuenta del creador tendrá rol admin y Premium vitalicio, sin pagar y sin consumir la prueba gratuita de 7 días.
- Preparado el borrador `SUPABASE/002_owner_lifetime_premium.sql`. Requiere el UUID exacto de la cuenta en `auth.users` y ejecución manual en Supabase después de `001_user_entitlements.sql`.
- La asignación no se realiza desde el navegador ni mediante correo/contraseña; el cliente no puede modificar roles ni planes.
- Estado: preparado, pendiente de ejecutar en Supabase. No afirmar que Premium esté activo hasta verificar la fila.
