# GYM EVOLUTION — Registro de pruebas

Última actualización: 28/11/2026

## Pruebas funcionales registradas como correctas

| Área | Comprobación | Resultado |
|---|---|---|
| Modo de pruebas | Activar, usar datos ficticios y salir sin mezclar datos reales | Correcto |
| Datos reales | Tras restaurar el JSON de prueba y salir del modo de pruebas, se conservaron el peso real 49,9 kg (26/11/2026) y el objetivo de 70 kg; no aparecían sesiones ni ejercicios ficticios | Correcto |
| Temporizador | Iniciar sesión, avance del cronómetro y registrar ejercicios | Correcto |
| Misión diaria | Marcar tarea, navegar y reabrir conservando el estado | Correcto |
| Supervivencia | Generar retos, navegar, marcar reto y actualizar contador | Correcto |
| Sesión completa | Guardar varios ejercicios y verlos en Progreso | Correcto |
| Persistencia | Cerrar y reabrir la app y conservar la sesión ficticia | Correcto |
| RIR | Selector 0–5+, guardado y consejos asociados | Correcto |
| Historial de cargas | Mostrar carga, repeticiones, RIR y recomendación | Correcto |
| Idiomas | Revisión visual de ES, EN, FR, DE, IT y PT | Realizada según confirmación del usuario |
| Actualización | Instalación manual anterior conservó cuenta y peso | Correcto |
| Exportación JSON | Archivo descargado desde Progreso y contenido básico revisado | Correcto |
| Restauración JSON | Mensaje «Copia restaurada correctamente»; modo de pruebas siguió activo y reaparecieron 2 sesiones y 5 registros ficticios | Correcto |
| Aislamiento tras restauración | Al volver al modo normal se conservaron peso y objetivo reales y no se mezclaron los registros ficticios | Correcto |

## Ejemplo de sesión RIR comprobada
- Press de pecho: 30 kg, 12/12 repeticiones, RIR 3; consejo de esfuerzo adecuado.
- Jalón: 35 kg, 12/12 repeticiones, RIR 1; consejo de esfuerzo alto.
- Remo: 40 kg, 12/12 repeticiones, RIR 5+; recomendación de probar un incremento mínimo.

## Pendiente de ejecución
- Recuperación de cuenta desde otro dispositivo.
- Cambio real de contraseña y verificación del acceso.
- Prueba de «Más tarde» y «Actualizar ahora» cuando exista una versión posterior.

## Seguridad durante las pruebas
- No usar «Borrar registros» ni restablecer datos reales.
- No probar restauraciones sobre datos reales.
- No introducir contraseñas, tokens ni claves privadas en documentación o capturas compartidas.
