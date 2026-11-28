# GYM EVOLUTION — Configuración técnica

Última actualización: 28/11/2026

## Proyecto
- Repositorio: `antonioarrondo2020-max/-GYM-EVOLUTION`.
- Rama principal: `main`.
- Publicación: GitHub Pages.
- URL: https://antonioarrondo2020-max.github.io/-GYM-EVOLUTION/
- Backend: Supabase.
- Interfaz visible: V7.3.

## Persistencia local
- Datos reales: clave local `ge_v5`.
- Datos ficticios: clave local `ge_test_v1`.
- Indicador de modo prueba: `ge_test_mode`.
- El modo prueba utiliza un conjunto separado y no debe sincronizar datos ficticios con la cuenta real.

## Supabase
- Proyecto identificado por el ref `trqeezjhdsoazeakouft`.
- Tabla de datos de usuario: `public.user_app_data`.
- RLS habilitado.
- La sincronización guarda y relee para verificar.
- La recuperación remota crea primero una copia local preventiva.
- No documentar aquí claves anon/service role, tokens, contraseñas ni secretos.

## Copias de seguridad
- Exportación desde la propia aplicación en formato JSON.
- Carpeta de destino del repositorio: `COPIAS_SEGURIDAD/`.
- Incorporar manualmente el archivo exportado con un nombre que incluya fecha y hora.
- No guardar credenciales ni secretos en el JSON o en el repositorio.
- Mantener varias copias fechadas; no sobrescribir la única copia disponible.

## Service Worker y actualización
- Archivo: `sw.js`.
- Caché conocida en la última auditoría: `gym-evolution-v95`.
- Actualización controlada desde el aviso de la aplicación.
- Si se modifica el frontend o recursos cacheados, revisar si corresponde incrementar el nombre de caché y comprobar el despliegue.
- Los cambios solo documentales no requieren cambiar la caché.

## Idiomas
ES, EN, FR, DE, IT y PT.
