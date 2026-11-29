# GYM EVOLUTION — Manual breve de usuario

Última actualización: 29/11/2026 · V7.7

## Navegación y entrenamiento
La aplicación incluye Inicio, Rutina, Nutrición, EVO AI, Progreso y Perfil.

1. En Rutina, selecciona el día y la fase.
2. Pulsa «Comenzar entrenamiento».
3. Registra carga, repeticiones y RIR de cada ejercicio.
4. Pulsa «Finalizar y guardar» y revisa la sesión en Progreso.

El RIR estima cuántas repeticiones adicionales podrías realizar con buena técnica. No sacrifiques la técnica para alcanzar un número.

## Modo de pruebas
El modo de pruebas usa datos ficticios separados. Úsalo para explorar funciones sin alterar el progreso personal. Al salir, la aplicación vuelve al espacio de datos normal.

## Progreso y copias
En Progreso puedes exportar una copia JSON y restaurarla. Guarda el archivo en un lugar seguro: las copias descargadas no se eliminan al cerrar sesión ni al eliminar la cuenta.

## Cuenta y sincronización
- Cada cuenta autenticada dispone de un espacio local separado por su UID de Supabase. El invitado y el modo de pruebas tienen espacios distintos.
- Al cambiar de cuenta, la aplicación invalida las operaciones pendientes de la sesión anterior.
- Si la app detecta diferencias entre el móvil y la nube, elige conscientemente qué copia conservar. La recuperación remota crea primero una copia local preventiva.
- Cerrar sesión no elimina los datos locales de esa cuenta; quedan separados en este dispositivo.

No compartas contraseñas, códigos de recuperación ni archivos de copia de seguridad con terceros.

## Actualizaciones
- «Más tarde» oculta el aviso; no debe interpretarse como garantía de aplazamiento de la instalación.
- «Actualizar ahora» solicita activar la versión pendiente y puede recargar la aplicación.

## Plan de cuenta
En Perfil puedes consultar el plan asociado a tu cuenta. La cuenta creadora muestra «CREADOR · PREMIUM VITALICIO». Los pagos, la prueba gratuita y los módulos Premium diferenciados todavía no están activados.

## Privacidad y eliminación de cuenta
En Perfil puedes solicitar la eliminación definitiva:
1. Inicia sesión con la cuenta que deseas eliminar.
2. Abre «Solicitar eliminación definitiva».
3. Vuelve a verificar la contraseña y escribe exactamente `ELIMINAR CUENTA`.
4. Confirma solo si deseas borrar esa cuenta y sus datos asociados en Supabase.

La operación exige autenticación reciente y confirmación del servidor. La aplicación limpia las claves locales identificadas con esa cuenta solo después de recibir confirmación remota. Si el servidor confirma el borrado pero el navegador impide limpiar el almacenamiento, la app informa de ello por separado.

**Importante:** no elimina archivos JSON descargados ni copias que puedan conservar los proveedores durante sus plazos técnicos o legales. El cierre de sesión no equivale a eliminar la cuenta. No utilices la eliminación como prueba con tu cuenta principal.
