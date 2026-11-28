# GYM EVOLUTION — Configuración técnica

Última actualización: 28/11/2026

## Proyecto
- Repositorio: `antonioarrondo2020-max/-GYM-EVOLUTION`.
- Rama principal: `main`.
- Publicación: GitHub Pages.
- URL: https://antonioarrondo2020-max.github.io/-GYM-EVOLUTION/
- Backend: Supabase.
- Interfaz visible: V7.4.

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
- Caché publicada verificada: `gym-evolution-v97`.
- Actualización controlada desde el aviso de la aplicación.
- Si se modifica el frontend o recursos cacheados, revisar si corresponde incrementar el nombre de caché y comprobar el despliegue.
- Los cambios solo documentales no requieren cambiar la caché.

## Idiomas
ES, EN, FR, DE, IT y PT.


## Preparación iOS/PWA (auditoría estática 28/11/2026)
- index.html enlaza manifest.webmanifest y define apple-mobile-web-app-capable, apple-mobile-web-app-status-bar-style, apple-touch-icon y viewport-fit=cover.
- La hoja de estilos contempla safe-area-inset-*.
- manifest.webmanifest usa display: standalone y declara iconos de 192 y 512 px.
- sw.js implementa caché y actualización.
- Compatibilidad real aún no certificada: falta probar en Safari de iPhone y añadir a pantalla de inicio.

## EVO AI
- La versión publicada ofrece respuestas locales programadas para las órdenes del comandante.
- La voz usa SpeechSynthesis del dispositivo.
- No hay conexión a un proveedor de IA remota en el frontend auditado.
- Decisión vigente: coste de IA 0 €/mes; no contratar ni activar servicios externos sin autorización expresa.

## Modelo comercial acordado y estado técnico
- Gratis: perfil, rutinas básicas, registro de entrenamientos, historial básico y retos básicos.
- Premium: 4,99 €/mes con 7 días de prueba; incluye EVO AI personalizado, nutrición personalizada, estadísticas avanzadas y retos/recompensas especiales.
- Estado: definición funcional/comercial acordada; no se encontró aún código de suscripción, pasarela de pago, paywall ni control de permisos por modalidad.
- No activar cobros hasta validar registro, datos y pagos y contar con autorización expresa.
