# GYM EVOLUTION — Historial de cambios y decisiones

Última actualización: 29/11/2026

## Decisiones de organización
- Se mantiene el código funcional en sus ubicaciones actuales.
- La documentación se agrupa en `DOCUMENTACION/`.
- Los respaldos exportados se guardarán en `COPIAS_SEGURIDAD/`, separados de los documentos.
- No se mueven ni eliminan archivos existentes como parte de esta organización.
- Las copias JSON no se generan automáticamente dentro del repositorio: hay que exportarlas e incorporarlas expresamente.

## Hitos registrados
- Implementación del modo de pruebas aislado.
- Integración y verificación de guardado en Supabase.
- Incorporación de recuperación/cambio de contraseña.
- Incorporación de actualización manual controlada por el usuario.
- Pruebas de misión diaria, Supervivencia, sesión completa y RIR.
- Revisión visual de los seis idiomas.
- Organización documental iniciada el 28/11/2026.
- Cambio real de contraseña y nuevo inicio de sesión confirmados el 28/11/2026.
- Exportación y restauración JSON, con aislamiento de datos reales confirmado el 28/11/2026.
- Recuperación remota desde una ventana de incógnito del mismo móvil: la cuenta detectó los datos de Supabase, descargó una copia local previa, completó la restauración y se verificaron peso 49,9 kg y objetivo 70 kg. Resultado correcto; no equivale a probar otro teléfono físico.
- Publicación V7.4 completada con GitHub Actions #255 (run 46169102710).
- La aplicación mostró V7.4 en cabecera y pie y conservó esa versión después de cerrar y volver a abrir.
- El botón «Más tarde» ocultó el aviso. La prueba no permite confirmar si aplazó la instalación porque no se registró la versión anterior al pulsarlo.

## Estado de pruebas
- Las pruebas de contraseña, exportación/restauración, entrenamiento ficticio, temporizador, RIR, misión diaria, Supervivencia e idiomas constan como realizadas; no repetirlas.
- La prueba de entrenamiento real y sincronización de una sesión real sigue pendiente; no confundirla con la sesión ficticia ya validada.
- La recuperación en almacenamiento privado/incógnito del mismo móvil se completó el 28/11/2026; una prueba en otro dispositivo físico sigue pendiente. iPhone/Safari y cierre técnico de planes gratuito/de pago también siguen pendientes.

## Estado técnico vigente — 29/11/2026
- Rama: `main`.
- Versión de paquete: 7.8.0 (V7.8); caché generada: `gym-evolution-7.8.0`.
- Publicación condicionada a auditoría de seis idiomas y prueba Chromium móvil.
- Beneficio de creador verificado en Supabase y mostrado en Perfil como «CREADOR · PREMIUM VITALICIO».
- Eliminación de cuenta implementada y desplegada mediante Edge Function v3; prueba destructiva con cuenta desechable pendiente.
- El sistema de actualización requiere acción expresa del usuario para activar una versión pendiente.

## 29/11/2026 — Endurecimiento de seguridad y V7.8
- Retirado del frontend el UID fijo de pruebas y su lógica automática de desconexión y limpieza.
- La sincronización captura UID, cliente, época de sesión y snapshot; descarta resultados tardíos tras un cambio de identidad.
- Prueba Chromium ampliada para simular una subida en curso y cambiar de cuenta; la prueba confirma que no se actualizan metadatos de la cuenta nueva.
- Aplicada la migración `20261129150628_optimize_user_rls_auth_uid`: cinco policies RLS usan `(select auth.uid())`; el Performance Advisor dejó de mostrar las cinco advertencias `auth_rls_initplan`.
- Retirado el índice no utilizado `user_app_data_updated_at_idx` mediante migración `20261129151211_drop_unused_user_app_data_updated_at_index`.
- Documentación de pendientes, configuración, manual y auditoría reconciliada con la implementación actual.
- GitHub Actions #46277097185: auditoría de idiomas, browser smoke móvil y despliegue Pages completados con SUCCESS. El commit desplegado incluye el paquete 7.8.0 y las salvaguardas de sincronización.

## Referencias históricas
- La publicación V7.4 y la caché v97 corresponden a hitos anteriores, no al estado actual.


## 28/11/2026 — Corrección de sincronización
- Revisión del flujo de guardado y subida a Supabase.
- Corregida la carrera en la que un cambio producido durante una subida podía quedar sin un segundo envío programado.
- Corregida la conservación del estado final para que los errores de sincronización no se oculten tras el mensaje genérico de sesión activa.
- Actualizada la caché del Service Worker a `gym-evolution-v97`.
- GitHub Actions #46171949300 finalizó con resultado success y los archivos `index.html` y `sw.js` se verificaron en `main`.
- La prueba de sincronización real con Supabase sigue pendiente.


## 28/11/2026 — Auditoría de EVO AI, iOS y modelo comercial
- EVO AI: inspección del código publicado. Las órdenes usan respuestas locales programadas; la interfaz las identifica como asistente local de demostración. La voz depende de las voces disponibles en el dispositivo. No se encontró integración con API de IA remota. Esto coincide con la decisión previa de mantener coste de IA en 0 €/mes y aplazar servicios externos hasta autorización.
- iOS/PWA: index.html incluye apple-mobile-web-app-capable, apple-touch-icon, viewport-fit=cover y áreas seguras; manifest.webmanifest declara display standalone y hay Service Worker. La preparación estática existe, pero falta probar Safari y «Añadir a pantalla de inicio» en un iPhone físico.
- Modelo comercial: se recuperó la decisión acordada: modalidad Gratis y Premium; Premium 4,99 €/mes con 7 días de prueba. Gratis: perfil, rutinas básicas, registro de entrenamientos, historial básico y retos básicos. Premium: EVO AI personalizado, nutrición personalizada, estadísticas avanzadas y retos/recompensas especiales.
- La auditoría del código no encontró integración de pagos, suscripciones ni controles técnicos de acceso Gratis/Premium. La definición comercial está acordada; la implementación técnica sigue pendiente. No activar cobros hasta validar registro, datos y pagos y recibir autorización expresa.


## 28/11/2026 — Auditoría estática iOS completada
- Revisados `manifest.webmanifest`, `index.html` y `sw.js`.
- Se confirmó `display: standalone`, `start_url`/`scope`, iconos 192/512, `apple-touch-icon`, metadatos Apple, `viewport-fit=cover`, uso de safe-area y Service Worker.
- No se detectó una incompatibilidad evidente en la inspección estática; esto no certifica el comportamiento en Safari real.
- El usuario no dispone de iPhone. La prueba física en Safari y «Añadir a pantalla de inicio» queda pendiente por falta de dispositivo; no se considera superada.


## 28/11/2026 — Diseño inicial de implementación Gratis/Premium
- Inspeccionadas las secciones actuales de perfil, rutina, nutrición, EVO AI, progreso y retos.
- Documentada la matriz Gratis/Premium, distinguiendo lo que ya existe de los módulos Premium futuros.
- Especificada una arquitectura con entitlement en servidor, Gratis por defecto, RLS, comprobación de permisos en servicios remotos y webhooks verificados para una futura pasarela.
- No se eligió proveedor de pagos ni se activaron cobros. No se modificó el código de la aplicación ni la base de datos.
- Documento nuevo: `DOCUMENTACION/07_MODELO_COMERCIAL_IMPLEMENTACION.md`.


## 28/11/2026 — Aprobación de matriz Gratis/Premium
- El usuario aprobó la distribución recomendada de funciones.
- Gratis: perfil/objetivos básicos, rutinas, registro de entrenamientos, historial básico, seguimiento de peso, retos básicos, guía general de alimentación y calculadora básica/orientativa.
- Premium: nutrición personalizada (objetivos/macros adaptados, menú con cantidades, sustituciones y lista de compra), estadísticas avanzadas, retos/recompensas especiales y EVO AI personalizado cuando exista IA real.
- La nutrición admitirá opciones omnívoras y vegetarianas, y planes de 3, 4 o 5 comidas.
- No se modificó el frontend ni Supabase, no se bloquearon funciones y no se activaron pagos. El siguiente paso es diseñar permisos seguros en servidor y RLS.


## 28/11/2026 — Primera interfaz de planes Gratis/Premium
- Añadida en Perfil una tarjeta de planes con Gratis permanente y Premium 4,99 €/mes.
- Premium se muestra bloqueado temporalmente, con prueba voluntaria de 7 días anunciada para el futuro. El botón permanece deshabilitado hasta que exista el sistema seguro de suscripciones.
- Se indica que no hay cobros y que no se bloquearán herramientas ya disponibles en esta fase.
- Traducciones añadidas para ES, EN, FR, DE, IT y PT.
- Se preparó un borrador de migración SQL para crear el entitlement Gratis por defecto y RLS de solo lectura para el usuario. No se ha ejecutado en Supabase.
- La publicación visual no activa suscripciones, pruebas, pagos ni permisos Premium reales.


## 28/11/2026 — Verificación V7.5 y beneficio vitalicio del creador
- Verificado el despliegue GitHub Actions `46178485333`: estado `completed`, conclusión `success`, commit `b9e2dd99c705008bdfa8481175c17ad56fb49cbb`. La actualización V7.5, traducciones y caché v98 quedaron publicadas.
- Preparado `SUPABASE/002_owner_lifetime_premium.sql`: asignación de rol admin y Premium activo vitalicio para el UUID exacto del creador; sin fecha de caducidad ni consumo de prueba.
- El script crea tabla de roles con RLS de solo lectura para el propio usuario y revoca escrituras desde clientes. No contiene correo, contraseña ni claves privadas.
- No se ejecutó en Supabase: requiere sustituir el marcador por el UUID real y aplicar primero `001_user_entitlements.sql`. Por tanto, el beneficio está preparado pero todavía no está activado ni visible en la app.


## 28/11/2026 — Premium vitalicio del creador y lectura de planes (hito histórico)
- Se ejecutaron las migraciones de entitlements y roles en Supabase SQL Editor.
- Verificación de la cuenta creadora: `admin`, `premium`, `active`, origen `admin` y fecha de fin `NULL`.
- Se conectó la tarjeta de Perfil con consultas autenticadas a `user_roles` y `user_entitlements`, respetando RLS. En caso de error, la interfaz indica que el plan no se ha podido verificar.
- Se añadieron traducciones del estado de plan y del beneficio de creador para ES, EN, FR, DE, IT y PT.
- Se incrementó la caché del Service Worker a `gym-evolution-v99`; la versión visible de producto permanece V7.5 porque es un cambio interno.
- En ese momento quedaba pendiente la publicación y validación visual; posteriormente se completó y el usuario confirmó «CREADOR · PREMIUM VITALICIO» en Perfil. No se activaron pagos, pruebas gratuitas ni funciones administrativas adicionales.


## 29/11/2026 — Revisión y saneamiento documental
- Revisión cruzada de los documentos de implementación, pendientes, historial, pruebas, configuración, manual y modelo comercial.
- Se corrigieron referencias de estado obsoletas que seguían indicando V7.4/v97 como versiones vigentes.
- Se aclaró que la lectura del plan y el beneficio vitalicio del creador están verificados, pero no equivalen a disponer de panel administrativo, pagos o módulos Premium completos.
- Se precisó el resultado no concluyente de «Más tarde»: solo está comprobado que oculta el aviso.
- Se mantiene abierta la auditoría de privacidad/supresión y la revisión por abogado especializado antes de publicar textos legales.


## 29/11/2026 — Primera fase de aislamiento local por cuenta
- Se añadió almacenamiento local por UID de Supabase y un espacio separado para invitado; el modo de pruebas mantiene sus claves propias.
- El arranque normal muestra una pantalla de espera hasta resolver la sesión y cargar el conjunto de datos correspondiente.
- El cierre de sesión cambia al espacio invitado y evita dejar visible el conjunto de la cuenta anterior.
- Migración conservadora desde ge_v5: solo con coincidencia del UID propietario; la clave antigua no se elimina.
- Se conserva activeSession local. La migración voluntaria de datos invitados a una cuenta queda pendiente.
- Service Worker incrementado a gym-evolution-v100.
- La implementación aún no está validada en móvil ni con dos cuentas de prueba; no se declara lista para producción.


## 29/11/2026 — Verificación automática de supresión v4
- Actualizada y desplegada `delete-account` a v4, manteniendo `verify_jwt=true`, JWT válido, reautenticación reciente y confirmación literal.
- Después de eliminar el usuario Auth, la función consulta las tres tablas de datos de la app y devuelve el estado de cada una. La respuesta distingue éxito de Auth de verificación de cascadas; no afirma limpieza completa si queda alguna fila o falla una consulta.
- Se documenta expresamente que los logs técnicos y backups internos de Supabase siguen la retención del proveedor y no pueden borrarse selectivamente desde la app.
- No se ejecutó otra eliminación ni se tocaron cuentas reales durante este cambio.


## 29/11/2026 — V7.9: protección ante almacenamiento local lleno
- Se corrigió `persist()` para capturar errores de escritura del almacenamiento local, informar al usuario y evitar una excepción no controlada.
- El aviso está traducido a ES/EN/FR/DE/IT/PT y aclara que los cambios siguen visibles en memoria, pero no están guardados hasta que la escritura se complete.
- Se añadió una prueba Playwright que simula `QuotaExceededError` sobre la clave ficticia `ge_test_v1`; no llena el almacenamiento real ni modifica datos personales.
- GitHub Actions #46300914322: auditoría de idiomas SUCCESS, browser smoke móvil SUCCESS y publicación GitHub Pages SUCCESS.
- Versión de producto publicada: V7.9 (paquete 7.9.0; caché generada automáticamente `gym-evolution-7.9.0`).
