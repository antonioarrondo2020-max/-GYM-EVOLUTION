# GYM EVOLUTION — Hoja de cierre para revisión de privacidad

**Fecha:** 03/12/2026  
**Rama de trabajo:** `docs/privacidad-informacion-confirmada`  
**Estado:** preparación técnica. No publicar como aviso definitivo ni activar nuevas tecnologías hasta completar la revisión.

Esta hoja acompaña a `DOCUMENTACION/09_BORRADOR_POLITICA_PRIVACIDAD_ABOGADA.md`. Su objetivo es que la revisión profesional se centre en las decisiones que realmente faltan y no tenga que reconstruir la configuración desde cero.

## 1. Información técnica documentada

| Elemento | Información observada | Límite |
|---|---|---|
| Servicio | GYM EVOLUTION | Confirmar denominación comercial definitiva |
| Web | https://antonioarrondo2020-max.github.io/-GYM-EVOLUTION/ | GitHub Pages |
| Contacto facilitado | antonioarrondo91@hotmail.com | Confirmar que será el canal público |
| Titularidad prevista | Persona física | Falta nombre legal completo y domicilio/dirección publicable |
| Autenticación y nube | Supabase | Proyecto configurado en West EU (Irlanda); revisar entidad contractual, DPA y subencargados |
| Hosting | GitHub Pages | Revisar condiciones, logs, roles y transferencias |
| Biblioteca cliente | Supabase JS servida desde jsDelivr | Puede implicar conexión del navegador a un tercero; valorar autoalojamiento |
| Datos locales | localStorage del navegador/dispositivo | Inventariar claves, finalidades y datos que permanecen localmente |
| Sincronización | Datos asociados al UID de la cuenta cuando se activa | Precisar campos/snapshot y exclusiones |
| Exportación | Copia JSON descargable por el usuario | No controlada por el servidor tras su descarga |
| Borrado de cuenta | Flujo de eliminación con reautenticación y verificación de tablas | Falta ensayo extremo a extremo reciente con cuenta desechable y confirmación de retención de logs/backups |
| EVO AI | Respuestas locales programadas en la versión inspeccionada | Revalidar antes de incorporar IA remota |
| Cookies/analítica | La auditoría estática no encontró APIs de cookies ni rastreadores conocidos | No equivale a análisis de tráfico, cabeceras, IndexedDB, Service Worker y cookies reales |

## 2. Decisiones que debe resolver la abogada

1. **Identidad y aviso legal:** nombre legal del titular, domicilio o dirección de establecimiento en España que debe publicarse, datos identificativos exigibles y ubicación visible del aviso conforme al artículo 10 LSSI.
2. **Datos de salud:** determinar qué campos, inferencias y usos constituyen datos relativos a la salud; establecer para cada finalidad la base del artículo 6 RGPD y, cuando corresponda, una condición válida del artículo 9.2.
3. **Menores:** edad mínima del servicio, si se excluye a menores y qué medidas deben aplicarse.
4. **Proveedores:** calificación de GitHub, Supabase y jsDelivr; entidad contractual, acuerdos, subencargados, ubicaciones, transferencias y garantías.
5. **Conservación:** plazos o criterios para datos de cuenta, progreso, seguridad, logs, backups y solicitudes de derechos.
6. **Supresión:** alcance real, excepciones, ciclo de backups y texto que puede prometerse al usuario.
7. **Cookies y tecnologías similares:** decidir a partir de una inspección real qué tecnologías existen y cuáles son estrictamente necesarias; determinar si se requiere política/capa de información y consentimiento.
8. **Evaluación de impacto:** documentar si procede una EIPD por naturaleza, alcance, contexto y fines del tratamiento.
9. **Textos de servicio:** revisar condiciones de uso, limitaciones de recomendaciones de entrenamiento/nutrición y cualquier aviso sobre EVO AI.

## 3. Acciones técnicas que no deben darse por completadas

- No se ha realizado una auditoría legal ni se certifica cumplimiento RGPD/LSSI.
- La auditoría estática no demuestra ausencia absoluta de cookies o tecnologías de seguimiento.
- La región de Supabase en Irlanda no demuestra por sí sola ausencia de transferencias internacionales por proveedores o subencargados.
- La eliminación de la cuenta no garantiza purga inmediata de logs o copias de seguridad de proveedores.
- No se ha validado una eliminación real extremo a extremo en esta revisión.
- No se ha publicado una política definitiva en Producción.

## 4. Secuencia recomendada de cierre

1. El titular facilita a la abogada la identidad legal y la dirección que está dispuesto a publicar.
2. La abogada decide los puntos jurídicos del apartado 2 y devuelve el texto aprobado.
3. Se completa inspección técnica de cookies, almacenamiento y tráfico en navegador limpio, antes y después del inicio de sesión.
4. Se contrasta el borrado con una cuenta desechable y la documentación de retención de proveedores.
5. Se integra el texto aprobado en la aplicación, se revisa su lectura en móvil y se comprueba que el enlace sea accesible desde la app.
6. Solo tras aprobación expresa se prepara el cambio para Producción.

## 5. Referencias normativas oficiales

- LSSI, Ley 34/2002, artículo 10: https://www.boe.es/buscar/act.php?id=BOE-A-2002-13758
- RGPD, Reglamento (UE) 2016/679: https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:32016R0679
- LOPDGDD, Ley Orgánica 3/2018: https://www.boe.es/eli/es/lo/2018/12/05/3
- Guía de cookies de la AEPD: https://www.aepd.es/guias/guia-cookies.pdf

**Regla de publicación:** no retirar las marcas de pendiente ni presentar el borrador como definitivo hasta recibir aprobación jurídica y completar las comprobaciones técnicas indicadas.
