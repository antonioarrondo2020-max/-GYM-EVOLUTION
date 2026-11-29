# GYM EVOLUTION — Lista maestra de pendientes reales

Última actualización: 29/11/2026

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
- [x] Publicación V7.5 verificada mediante GitHub Actions #46178485333; la versión visible V7.5 y caché v98 quedaron publicadas. Posteriormente se publicó la integración de lectura de planes con caché v99.
- [x] El aviso «Más tarde» se ocultó al pulsarlo. No se ha demostrado que aplazara la instalación; véase el apartado de resultado con matiz.

## Pendiente real / por validar

1. [ ] Primer flujo completo de entrenamiento con datos reales: registrar, finalizar y comprobar la sesión real en Progreso. No repetir la sesión ficticia ya validada.
2. [ ] Verificar que esa sesión real se sincroniza con Supabase y vuelve a estar disponible tras volver a entrar. La integración y la cuenta activa ya están implementadas; falta validar el flujo con un registro real.
3. [x] Auditoría del alcance actual de EVO AI: el código publicado confirma que las órdenes son respuestas locales programadas y que la voz usa las voces del dispositivo. No hay integración con un motor de IA remoto. Esta situación coincide con la decisión previa: presupuesto de IA 0 €/mes y no contratar servicios de pago sin autorización. La integración remota y la personalización avanzada quedan aplazadas a una fase futura; no repetir las pruebas locales ya realizadas.
4. [ ] Validación real en iPhone/Safari y prueba de instalación como PWA mediante «Añadir a pantalla de inicio». La revisión del código confirma una base PWA (manifest, display standalone, icono Apple touch, metadatos iOS y Service Worker), pero no sustituye una prueba en un iPhone físico.
5. [x] Entitlements y rol de creador aplicados manualmente en Supabase el 28/11/2026. La consulta devolvió `role=admin`, `plan=premium`, `status=active`, `source=admin` y `current_period_ends_at=NULL`. RLS permite al usuario leer solo su propio rol/plan y el cliente no puede modificarlos. [x] La app consulta `user_roles` y `user_entitlements`; el usuario confirmó en el móvil que Perfil muestra «CREADOR · PREMIUM VITALICIO». Este rol no equivale a un panel ni concede capacidades administrativas adicionales. No hay pagos ni prueba gratuita activa; los módulos Premium diferenciados y sus controles de acceso siguen pendientes. La matriz aprobada está en `DOCUMENTACION/07_MODELO_COMERCIAL_IMPLEMENTACION.md`.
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
- La caché de esa publicación inicial fue `gym-evolution-v97`; posteriormente la app avanzó a `gym-evolution-v99` (versión visible V7.5).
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


## Beneficio del creador — estado final verificado el 28/11/2026
- [x] La cuenta creadora tiene rol `admin` y Premium vitalicio: `plan=premium`, `status=active`, `source=admin`, `current_period_ends_at=NULL`.
- [x] La app consulta el entitlement con la sesión autenticada y Perfil muestra «CREADOR · PREMIUM VITALICIO», confirmado por el usuario.
- El rol `admin` registrado no implica que exista un panel administrativo ni que estén habilitadas capacidades administrativas adicionales.
- Pagos, prueba gratuita y bloqueo de módulos Premium siguen desactivados o no implementados.


## Auditoría de privacidad y eliminación de cuentas — 29/11/2026

- [x] Inventario de tablas públicas: `user_app_data`, `user_entitlements`, `user_roles`.
- [x] Relaciones a `auth.users` verificadas: las tres tablas de aplicación usan `ON DELETE CASCADE`.
- [x] Funciones y trigger de creación revisados: `handle_new_user_entitlement`, `rls_auto_enable` y trigger AFTER INSERT en `auth.users`.
- [x] Almacenamiento local inspeccionado: `ge_v5`, claves antiguas `ge_v4/ge_v3/ge_v2`, modo prueba `ge_test_v1` y metadatos de sincronización.
- [x] Segunda pasada de inspección del arranque, persistencia, autenticación, sincronización y modo de pruebas: confirmado que `ge_v5` se carga antes de resolver la sesión y es una clave global. Diseño conservador de migración documentado en `DOCUMENTACION/08_AUDITORIA_PRIVACIDAD_Y_SUPRESION.md`.
- [x] Primera fase de aislamiento local implementada en index.html: espacios por UID, invitado y pruebas; pantalla de espera hasta resolver Auth; cierre de sesión cambia a invitado; ge_v5 se conserva.
- [x] Prueba automatizada Chromium de aislamiento con dos UID ficticios, invitado y conservación de activeSession; CI #46273558729 correcto. [ ] Falta probar inicio/cambio de sesión con dos cuentas Supabase reales, restauración y cuota local llena.
- [ ] Diseñar importación voluntaria de datos invitados a una cuenta; nunca asignarlos automáticamente.
- [x] Edge Function `delete-account` desplegada (v3, JWT obligatorio, reautenticación reciente, revocación global de refresh tokens y UID derivado del JWT; service_role solo en servidor).
- [x] Flujo de solicitud, explicación, contraseña actual, confirmación escrita y resultado integrado en Perfil; limpieza local selectiva tras confirmación remota.
- [ ] Limpiar datos locales y metadatos de esa cuenta solo después de confirmación remota; preservar otras cuentas y modo de pruebas.
- [ ] Revisar retención de copias de seguridad, logs, Auth y proveedores (Supabase, GitHub Pages y jsDelivr).
- [ ] Preparar documentación legal interna y obtener revisión de abogado especializado antes de publicar/monetizar.

Documento técnico interno: `DOCUMENTACION/08_AUDITORIA_PRIVACIDAD_Y_SUPRESION.md`. No es una política legal ni debe publicarse como tal.

**Regla de seguridad:** no borrar datos locales al cerrar sesión, no ejecutar borrados desde el navegador y no exponer `service_role`. El aislamiento local está implementado en primera fase, pero aún no validado funcionalmente. La eliminación de cuenta sigue sin estar implementada.


## Actualización de estado — privacidad y eliminación (29/11/2026)

- [x] Primera fase de aislamiento local por UID/invitado/pruebas ya implementada; se añadió una prueba automática de separación entre dos UID ficticios, invitado y conservación de sesión activa en `scripts/browser-smoke.cjs`. Resultado CI pendiente de la última ejecución; no equivale todavía a probar dos cuentas Supabase reales.
- [x] Edge Function `delete-account` creada en el repositorio y desplegada en Supabase (versión 2, JWT obligatorio, reautenticación reciente de 10 minutos, UID derivado del JWT y confirmación literal). No se ha borrado ninguna cuenta.
- [x] Perfil incorpora flujo de eliminación con contraseña actual y confirmación escrita. La limpieza local por UID solo ocurre después de respuesta remota satisfactoria.
- [x] Corregido aviso de ejecución pública de `public.rls_auto_enable()` revocando EXECUTE a roles de API; advisor confirma que el hallazgo ya no aparece.
- [ ] Esperar y validar el resultado final del pipeline CI/publicación tras los cambios de privacidad.
- [ ] Prueba completa de eliminación con cuenta de prueba desechable; nunca utilizar la cuenta real del creador.
- [ ] Prueba con dos cuentas Supabase independientes, invitado, cambio de cuenta, modo prueba, sesión activa y almacenamiento local lleno.
- [ ] Diseñar importación voluntaria invitado → cuenta, sin asignación automática.
- [ ] Activar protección de contraseñas filtradas en Auth de Supabase (el Security Advisor mantiene este aviso; no existe acción de configuración disponible desde la conexión actual).
- [ ] Revisar retención y copias de proveedores, y obtener revisión jurídica profesional de privacidad/condiciones. La auditoría técnica no equivale a cumplimiento legal.


- [x] Endurecida la eliminación: la versión 3 de la función revoca los refresh tokens globales antes de borrar la cuenta; los JWT ya emitidos pueden seguir vigentes hasta su expiración (límite documentado por Supabase).
- [x] La limpieza local también elimina el antiguo `ge_v5` solo si el marcador de sincronización confirma que pertenecía al UID eliminado; conserva invitado y otras cuentas. Si falla la limpieza del navegador, la interfaz lo informa por separado del borrado remoto.


## Cierre técnico de privacidad V7.7 — 29/11/2026

- [x] Publicación V7.7 completada mediante GitHub Actions #46273558729: auditoría de seis idiomas, pruebas Chromium en móvil y despliegue Pages, todo SUCCESS.
- [x] Prueba automatizada de separación local: UID A ≠ UID B, invitado separado y activeSession conservada.
- [x] Función de eliminación Supabase activa, versión 3, con JWT obligatorio, autenticación reciente (10 minutos), revocación de refresh tokens globales, UID obtenido del JWT y borrado en servidor.
- [x] Perfil incluye solicitud de eliminación con revalidación de contraseña y confirmación literal; limpia solo las claves locales asociadas a la cuenta después del éxito remoto.
- [x] Aviso SECURITY DEFINER de `rls_auto_enable()` corregido y migración registrada; el event trigger sigue activo y anon/authenticated no pueden ejecutar la función.
- [ ] No ejecutar eliminación en la cuenta creadora. La prueba destructiva final requiere una cuenta de prueba desechable y confirmación específica.
- [ ] Queda validar login/cambio entre dos cuentas Supabase reales y almacenamiento lleno.
- [ ] Security Advisor aún advierte que Leaked Password Protection está desactivado; activarlo en configuración Auth antes de abrir el registro públicamente.
- [ ] Revisión jurídica y política final de privacidad/retención siguen pendientes.

- [x] Protección adicional: el botón de eliminación permanece desactivado sin sesión y la operación se bloquea mientras hay una sincronización activa o programada.
