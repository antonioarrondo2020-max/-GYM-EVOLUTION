# GYM EVOLUTION — Registro de pruebas

Última actualización: 29/11/2026 · V7.9

## Pruebas funcionales registradas como correctas

| Área | Comprobación | Resultado |
|---|---|---|
| Modo de pruebas | Activar, usar datos ficticios y salir sin mezclar datos reales | Correcto |
| Datos reales | Tras restaurar el JSON de prueba y salir del modo de pruebas, se conservaron peso real 49,9 kg (26/11/2026) y objetivo 70 kg; no aparecían sesiones ni ejercicios ficticios | Correcto |
| Temporizador | Iniciar sesión, avance del cronómetro y registrar ejercicios | Correcto en modo de pruebas |
| Misión diaria | Marcar tarea, navegar y reabrir conservando el estado | Correcto |
| Supervivencia | Generar retos, navegar, marcar reto y actualizar contador | Correcto |
| Sesión completa | Guardar varios ejercicios y verlos en Progreso | Correcto en modo de pruebas |
| Persistencia | Cerrar y reabrir la app y conservar la sesión ficticia | Correcto |
| RIR | Selector 0–5+, guardado y consejos asociados | Correcto |
| Historial de cargas | Mostrar carga, repeticiones, RIR y recomendación | Correcto |
| Idiomas | Revisión visual de ES, EN, FR, DE, IT y PT | Realizada según confirmación del usuario |
| Contraseña | Cambio real desde Perfil; la app confirmó «Contraseña actualizada»; cierre de sesión e inicio posterior con la contraseña nueva | Correcto |
| Cuenta y nube | Tras el nuevo inicio, Perfil mostró «Sincronización activa» para la cuenta | Correcto |
| Recuperación remota en incógnito | En ventana privada del mismo móvil, inicio de sesión, detección de copia en Supabase, descarga de backup local previo, restauración y verificación de peso 49,9 kg y objetivo 70 kg | Correcto; almacenamiento independiente del navegador normal. No prueba aún otro teléfono físico |
| Actualización anterior | Se pulsó «Actualizar ahora» en una publicación anterior; se conservaron cuenta y peso | Correcto |
| Publicación V7.4 | GitHub Actions #255 completado con éxito; archivos de versión y caché verificados | Correcto como hito histórico |
| Aviso V7.4 | «Más tarde» ocultó el aviso | Correcto: aviso ocultado |
| Versión instalada | La app mostró V7.4 arriba y abajo y siguió mostrándola tras cerrar y reabrir | Correcto |
| Prueba específica «Más tarde» | No se anotó la versión visible justo antes de pulsar el botón; no puede demostrarse si aplazó la instalación o si V7.4 ya estaba instalada | Resultado no concluyente |
| Exportación JSON | Archivo descargado desde Progreso y contenido básico revisado | Correcto |
| Restauración JSON | Mensaje «Copia restaurada correctamente»; modo de pruebas siguió activo y reaparecieron 2 sesiones y 5 registros ficticios | Correcto |
| Aislamiento tras restauración | Al volver al modo normal se conservaron peso y objetivo reales y no se mezclaron los registros ficticios | Correcto |

## Ejemplo de sesión RIR comprobada (modo de pruebas)

- Press de pecho: 30 kg, 12/12 repeticiones, RIR 3; consejo de esfuerzo adecuado.
- Jalón: 35 kg, 12/12 repeticiones, RIR 1; consejo de esfuerzo alto.
- Remo: 40 kg, 12/12 repeticiones, RIR 5+; recomendación de probar un incremento mínimo.

## Pendiente de ejecución

- Recuperación desde otro dispositivo físico (la sesión privada/incógnito del mismo móvil ya se ha validado).
- Primer entrenamiento completo con datos reales y comprobación de su sincronización/recuperación desde Supabase.
- Determinar y validar el alcance de EVO AI remoto; no repetir las funciones locales ya comprobadas.
- Validación en iPhone/Safari/PWA iOS.
- Revisión técnica de las modalidades gratuita y de pago.

## Seguridad durante las pruebas

- No usar «Borrar registros» ni restablecer datos reales.
- No probar restauraciones sobre datos reales.
- No introducir contraseñas, tokens ni claves privadas en documentación o capturas compartidas.


## Recuperación remota — 28/11/2026

| Comprobación | Resultado |
|---|---|
| Inicio de sesión en incógnito con cuenta existente | Correcto |
| Detección de datos existentes en Supabase | Correcto; se ofrecieron las dos opciones de conservación |
| Descarga de copia local previa a la sustitución | Archivo descargado |
| Restauración desde la nube | Terminó y la app volvió a mostrar el estado de copia guardada/sincronización activa |
| Datos recuperados | Peso 49,9 kg (26/11/2026) y objetivo 70 kg comprobados |
| Alcance | Almacenamiento privado independiente del navegador normal en el mismo móvil; otro dispositivo físico sigue sin probarse |

## Revisión técnica de sincronización — 28/11/2026
| Comprobación | Resultado |
|---|---|
| Cambio durante una subida: se marca como pendiente | Código verificado |
| Tras una subida correcta se programa otro envío si hubo cambios nuevos | Código verificado |
| El estado final de error no queda oculto por el mensaje genérico | Código verificado |
| Publicación GitHub Actions #46171949300 | Correcta |
| `index.html` y `sw.js` en `main`, caché v97 | Verificados |
| Sincronización real de un cambio y recuperación posterior desde Supabase | Pendiente; no se ha probado en el móvil |


## Auditoría de alcance y preparación — 28/11/2026

| Área | Comprobación | Resultado |
|---|---|---|
| EVO AI | Revisión del código de órdenes del comandante | Respuestas locales programadas; no se llama a un motor remoto |
| Voz | Revisión de la función de voz | Utiliza SpeechSynthesis y voces disponibles en el dispositivo; no acredita IA remota |
| Coste IA | Contraste con la decisión previa del proyecto | Mantener 0 €/mes y no contratar servicios externos sin autorización |
| PWA iOS | Revisión de manifest.webmanifest | Declara display standalone, iconos y ámbito; preparación estática presente |
| Metadatos Apple | Revisión de index.html | Incluye apple-mobile-web-app-capable, apple-touch-icon y viewport-fit=cover |
| Service Worker | Revisión de sw.js | Presente; no sustituye la prueba en Safari iOS |
| Safari iPhone | Prueba en dispositivo físico | Pendiente |
| Añadir a pantalla de inicio | Instalación y apertura standalone en iPhone | Pendiente |
| Modelo comercial | Contraste de decisiones previas | Gratis y Premium acordados; Premium 4,99 €/mes y 7 días de prueba |
| Acceso por modalidad | Búsqueda de controles de plan, suscripción y paywall en el código publicado | No se encontró implementación técnica |
| Pagos | Búsqueda de pasarela/checkout/suscripciones | No se encontró integración; no hay cobros activos identificados en el frontend revisado |

La auditoría de código es estática; no equivale a una prueba en un dispositivo iOS ni a una validación de pagos.


## Auditoría iOS ampliada — 28/11/2026
| Comprobación | Resultado |
|---|---|
| Manifest: nombre, start_url, scope y standalone | Revisado; configurado |
| Iconos PWA 192x192 y 512x512 | Declarados en manifest |
| Icono Apple touch | Enlazado desde index.html |
| Metadatos Apple y viewport-fit | Presentes |
| Adaptación safe-area | Presente en CSS |
| Service Worker y recursos cacheados | Presentes; caché gym-evolution-v97 |
| Auditoría estática | Completada; sin incompatibilidad evidente detectada en los archivos revisados |
| Safari real en iPhone / Añadir a pantalla de inicio | No probado: el usuario no dispone de iPhone. Sigue pendiente; no se certifica compatibilidad física |

La revisión estática no sustituye las pruebas de instalación, apertura standalone, almacenamiento, voz y sincronización en Safari de iOS.


## Validación de planes — 28/11/2026

| Comprobación | Resultado |
|---|---|
| Entitlement del creador en Supabase | Correcto: `plan=premium`, `status=active`, `source=admin`, `current_period_ends_at=NULL` |
| Rol del creador | Correcto: `role=admin`; este dato no acredita un panel administrativo ni permisos de administración adicionales |
| Consulta autenticada del plan desde la app | Integrada y publicada según la versión verificada |
| Presentación en Perfil | El usuario confirmó que aparece «CREADOR · PREMIUM VITALICIO» y el mensaje de beneficio activo |
| Pagos y prueba gratuita | No activados |
| Funciones Premium diferenciadas y control de acceso | Pendientes de implementación y validación; no asumir que están habilitadas |

## Estado de versión documental — 29/11/2026
- Versión de paquete actual: 7.8.0 (V7.8).
- La caché generada por el workflow es `gym-evolution-7.8.0`.
- Las referencias a V7.4/v97, V7.5/v99 y V7.7/v100 describen hitos anteriores.


## Prueba automatizada de privacidad añadida — 29/11/2026

- Se amplió `scripts/browser-smoke.cjs` para crear claves locales temporales de dos UID ficticios y un invitado, cargar cada espacio mediante las funciones reales `loadUserLocalData()` y `loadGuestLocalData()`, y verificar que no se cruzan los perfiles y que `activeSession` se conserva.
- La prueba comprueba también que el control de eliminación existe en Perfil. No pulsa ni ejecuta la eliminación.
- Esta prueba no usa la cuenta real ni modifica los datos persistentes de la aplicación; utiliza claves ficticias y las retira al terminar.
- Resultado del pipeline que incorpora esta prueba: pendiente de confirmación en GitHub Actions.
- La eliminación remota no se ha probado con una cuenta real ni de prueba todavía; no se ha borrado ninguna cuenta.


## Cierre automatizado de privacidad — 29/11/2026

| Comprobación | Resultado |
|---|---|
| Dos UID ficticios cargan datos locales distintos | Correcto en Chromium |
| Espacio invitado permanece separado de UID | Correcto en Chromium |
| activeSession se conserva en espacio UID | Correcto en Chromium |
| Control de eliminación presente en Perfil | Correcto; no se ejecutó el borrado |
| Auditoría de traducciones ES/EN/FR/DE/IT/PT | Correcto |
| Layout móvil 390 × 844 y navegación | Correcto |
| GitHub Actions #46273558729 | SUCCESS: calidad, navegador y publicación V7.7 |
| Edge Function delete-account | ACTIVE v3, JWT obligatorio |
| Eliminación real con cuenta desechable | Pendiente; no se borró ninguna cuenta |
| Aislamiento con dos cuentas Supabase reales | Pendiente |


| Eliminación sin sesión | El botón permanece desactivado; prueba automatizada añadida al smoke test |
| Eliminación durante sincronización activa/programada | El flujo la bloquea para evitar carreras con la subida a nube |


## Regresión de cambio de cuenta durante sincronización — 29/11/2026

| Comprobación | Resultado |
|---|---|
| Frontend no contiene UID fijo ni limpieza automática de la cuenta de pruebas | Correcto en el código de la app |
| Subida captura UID y época de sesión antes de operaciones asíncronas | Correcto por prueba automatizada |
| Simulación: iniciar subida para UID A y cambiar a UID B antes de completar | Correcto; la subida se mantiene asociada a A |
| Lectura posterior a la subida antigua tras el cambio de cuenta | No se ejecuta |
| Metadatos de sincronización de B no se marcan por la respuesta antigua de A | Correcto |
| Auditoría de idiomas y sintaxis, GitHub Actions #46276825927 | SUCCESS |
| Browser smoke Chromium móvil, incluido el test de carrera | SUCCESS |
| GitHub Actions #46277097185 | SUCCESS: auditoría, browser smoke móvil y despliegue Pages V7.8 |

Esta simulación usa un cliente Supabase ficticio en el navegador; valida la protección de concurrencia del frontend, no sustituye la prueba con dos cuentas reales.


## Verificación automática posterior a eliminación — 29/11/2026

- Edge Function `delete-account` v4 desplegada y activa con `verify_jwt=true`.
- Tras el borrado Auth, comprueba automáticamente que las tres tablas de datos de aplicación (`user_app_data`, `user_entitlements`, `user_roles`) quedan sin filas para el UID eliminado.
- La respuesta informa por tabla del estado de limpieza y marca `cleanup_verified` solo si todas las consultas se ejecutan y devuelven cero filas.
- No se ha repetido una eliminación real para probar esta nueva respuesta; la prueba destructiva E2E sigue pendiente con cuenta desechable.
- Los logs internos y backups de Supabase no son eliminables selectivamente por la app y dependen de la política de retención del proveedor.


## Protección ante almacenamiento local lleno — V7.9 — 29/11/2026

- `persist()` captura los errores de escritura del almacenamiento local, evita que la excepción rompa el flujo de la aplicación y muestra un aviso traducido en los seis idiomas.
- Los datos que siguen en memoria permanecen visibles mientras la pantalla esté abierta; el aviso indica que deben liberar espacio y volver a intentarlo. No se promete que esos cambios estén guardados hasta que la escritura se complete.
- Se añadió al browser smoke una simulación aislada de `QuotaExceededError` sobre la clave ficticia del modo de pruebas. No llena el almacenamiento real ni toca datos de usuarios.
- Resultado: SUPERADA en GitHub Actions #46300914322; auditoría de seis idiomas, browser smoke móvil con simulación de cuota y publicación Pages V7.9 completadas con éxito.
