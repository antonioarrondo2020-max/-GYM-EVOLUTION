# GYM EVOLUTION — Cambios implementados

Última actualización: 28/11/2026

Este documento recoge las funciones implementadas y las comprobaciones registradas. No sustituye a una prueba nueva cuando se modifica el código.

## Datos, cuenta y sincronización
- Persistencia local de la aplicación.
- Integración con Supabase para guardar y recuperar los datos de la cuenta autenticada.
- Copia en la nube en `public.user_app_data`, con RLS habilitado.
- Guardado en nube con lectura posterior para verificar la escritura.
- Antes de recuperar datos remotos, se genera una copia local preventiva.
- El respaldo excluye la sesión activa.
- El correo de la cuenta aparece en Perfil cuando la sincronización está activa.
- Cambio de contraseña con sesión iniciada mediante Supabase Auth; el formulario valida un mínimo de 8 caracteres.

## Modo de pruebas
- Datos ficticios separados de los datos reales mediante almacenamiento propio.
- Activación y salida del modo de pruebas.
- Restablecimiento de los datos ficticios sin borrar los datos reales.
- Al salir del modo de pruebas se recuperan los datos reales locales.
- Las operaciones de guardado y exportación respetan el aislamiento del modo de pruebas.

## Entrenamiento y progreso
- Temporizador de sesión y registro de ejercicios durante el entrenamiento.
- Guardado de sesiones completas y consulta posterior en Progreso.
- Eliminación individual de sesiones con confirmación.
- Registro de carga, repeticiones y RIR.
- Recomendaciones de carga según el RIR y la fase de entrenamiento.
- Misión diaria persistente.
- Modo Supervivencia con retos y contador de cumplimiento.

## Actualización de la aplicación
- Service Worker con aviso de nueva versión.
- El usuario elige «Actualizar ahora» o «Más tarde».
- «Más tarde» oculta el aviso y no activa la actualización.
- La nueva versión se activa tras la acción expresa de «Actualizar ahora».
- La recarga tras el cambio de controlador se controla para evitar bucles.

## Idiomas
- La aplicación contempla español, inglés, francés, alemán, italiano y portugués.
- La revisión visual de botones y textos en los seis idiomas se da por realizada según las comprobaciones comunicadas por el usuario.

## Separación de datos
- Datos reales: `ge_v5`.
- Datos de prueba: `ge_test_v1`.
- Indicador del modo de prueba: `ge_test_mode`.
- El respaldo de datos no debe contener contraseñas ni claves privadas.


## Sincronización con Supabase
- Se corrigió la gestión de cambios que llegan mientras ya hay una subida en curso: quedan marcados como pendientes y, tras una subida correcta, se programa otro envío.
- Se conserva el estado final de sincronización para que un error no quede oculto por el mensaje genérico de sesión activa.
- Publicado con Service Worker `gym-evolution-v97`.
- La corrección de código no sustituye la prueba real de extremo a extremo, que sigue pendiente.
