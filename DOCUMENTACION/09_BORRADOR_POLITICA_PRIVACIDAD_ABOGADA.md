# GYM EVOLUTION — Borrador de política de privacidad para revisión jurídica

**Versión de trabajo: 03/12/2026 · No publicar sin revisión y aprobación de la abogada.**

Este documento es una base de redacción construida con la configuración técnica conocida de GYM EVOLUTION. No constituye asesoramiento jurídico ni una declaración de cumplimiento. Los campos marcados como **[CONFIRMAR]** o **[DECISIÓN JURÍDICA]** no deben completarse por suposición.

## 0. Datos técnicos confirmados que pueden utilizarse en la versión informativa

Los siguientes extremos se han contrastado con el repositorio y la configuración técnica documentada a 03/12/2026. Pueden servir como base de redacción, sujetos a que el titular confirme que siguen vigentes:

- Nombre del servicio: **GYM EVOLUTION**.
- Dirección web: **https://antonioarrondo2020-max.github.io/-GYM-EVOLUTION/**.
- Canal de contacto facilitado para privacidad: **antonioarrondo91@hotmail.com**.
- Titularidad prevista: persona física; la identidad legal completa y la dirección que deben publicarse siguen pendientes de confirmación.
- Alojamiento web: **GitHub Pages**.
- Servicio de autenticación y sincronización: **Supabase**, con el proyecto configurado en la región **West EU (Irlanda)**.
- La aplicación carga la biblioteca cliente de Supabase desde **jsDelivr**.
- La aplicación utiliza almacenamiento local del navegador/dispositivo para conservar datos funcionales; cuando la persona inicia sesión y usa la sincronización, determinados datos se guardan en la nube asociados a su cuenta.
- La aplicación permite exportar una copia de seguridad en formato JSON.
- Existe una opción de eliminación de cuenta desde la aplicación. La documentación técnica advierte que no elimina archivos exportados por la persona ni garantiza la purga inmediata de logs o copias de seguridad de los proveedores.
- La revisión estática del código no encontró APIs de cookies ni integraciones conocidas de analítica o publicidad. Esto **no equivale** a una inspección completa de cookies, almacenamiento y tráfico de red en un navegador real.
- La versión revisada utiliza respuestas locales programadas para EVO AI; no se ha identificado una integración de IA remota en el código inspeccionado. Esta afirmación deberá revisarse cada vez que se incorpore una nueva integración.

Estos datos describen la configuración técnica observada, no determinan por sí solos quién es jurídicamente responsable, qué bases legales resultan aplicables, qué plazos deben fijarse ni si existe cumplimiento íntegro del RGPD o de la LSSI.



## 1. Responsable del tratamiento

- Responsable: **[NOMBRE Y APELLIDOS LEGALES DEL TITULAR — confirmar]**.
- Condición: persona física titular y responsable de GYM EVOLUTION.
- Correo de privacidad y contacto: **antonioarrondo91@hotmail.com**.
- Domicilio o dirección de establecimiento en España: **[PENDIENTE DE VALIDACIÓN JURÍDICA; no publicar dirección privada hasta decidir qué dirección cumple la LSSI]**.
- NIF u otros datos: **[CONFIRMAR si procede y qué información debe publicarse]**.

La información identificativa que finalmente se publique deberá cumplir el artículo 10 de la Ley 34/2002 (LSSI), incluida la identificación del prestador, domicilio o dirección de establecimiento y un medio de comunicación directa y efectiva.

## 2. A quién se aplica

Esta política se aplicará a las personas que visiten o utilicen la aplicación web GYM EVOLUTION disponible en https://antonioarrondo2020-max.github.io/-GYM-EVOLUTION/.

**[DECISIÓN JURÍDICA]** Determinar edad mínima, tratamiento de datos de menores y mecanismos de consentimiento parental cuando sean exigibles. No afirmar que la aplicación está dirigida a menores.

## 3. Datos que pueden tratarse

Según las funciones utilizadas y los datos que introduzca la persona usuaria, pueden tratarse:

### 3.1. Cuenta y autenticación
- Correo electrónico.
- Identificador interno de usuario (UID).
- Datos técnicos necesarios para autenticación, recuperación y seguridad de la cuenta.

### 3.2. Perfil y objetivos
- Nombre o alias, si se facilita.
- Edad, altura y peso.
- Objetivos físicos y nivel de entrenamiento.

### 3.3. Entrenamiento y progreso
- Rutinas, ejercicios, pesos utilizados, sesiones, duración y registros de evolución.
- Retos y datos de progreso introducidos o generados al utilizar la aplicación.

### 3.4. Nutrición
- Preferencias alimentarias que la persona seleccione.
- Objetivos y estimaciones de calorías y macronutrientes.
- Información de comidas o alimentos que introduzca o gestione en la aplicación.

### 3.5. Datos técnicos y almacenamiento
- Datos técnicos que puedan generar los proveedores al prestar el servicio, como registros de acceso, dirección IP, agente de usuario, fecha/hora y eventos de seguridad, conforme a sus respectivas funciones y políticas.
- Datos funcionales almacenados en el almacenamiento local del navegador/dispositivo.
- Datos sincronizados en la nube cuando la persona inicia sesión y utiliza la sincronización.

La aplicación permite exportar copias de seguridad en formato JSON. Los archivos descargados quedan bajo el control de la persona usuaria y su conservación en el dispositivo no depende del servidor de GYM EVOLUTION.

## 4. Datos relativos a la salud y categorías especiales

GYM EVOLUTION puede tratar datos de peso, altura, actividad física, objetivos y preferencias o registros nutricionales. Algunos datos, combinaciones o inferencias pueden constituir datos relativos a la salud en el sentido del artículo 4.15 y el considerando 35 del RGPD, dependiendo del contexto, finalidad y uso efectivo.

**No se debe afirmar automáticamente que absolutamente todos los datos de la aplicación son categorías especiales.** La abogada debe determinar qué campos y operaciones revelan información sobre el estado de salud física o mental y si se aplica el artículo 9 del RGPD. Cuando se trate de categorías especiales, deberá identificarse una excepción válida del artículo 9.2 además de una base jurídica del artículo 6.

## 5. Finalidades y bases jurídicas — pendientes de validación

| Finalidad | Datos principales | Base que debe valorar la abogada |
|---|---|---|
| Crear y gestionar la cuenta, autenticar y permitir el acceso | Correo, UID y datos de autenticación | Art. 6.1.b RGPD (contrato/servicio solicitado) y, para seguridad, posible art. 6.1.f |
| Guardar perfil, rutinas, progreso y preferencias solicitadas | Perfil, entrenamiento, peso y nutrición | Art. 6.1.b; determinar además si algún tratamiento activa el art. 9 |
| Sincronizar información entre dispositivo y nube | UID y datos que el usuario elige sincronizar | Art. 6.1.b; determinar el encaje del art. 9 cuando proceda |
| Seguridad, prevención de abuso y diagnóstico de incidencias | Registros técnicos y de seguridad | Posible art. 6.1.f, previa ponderación |
| Atender consultas y derechos | Datos de contacto y contenido de la solicitud | Art. 6.1.c y/o 6.1.f según la solicitud |
| Cumplir obligaciones legales | Datos necesarios para cada obligación | Art. 6.1.c |

**[DECISIÓN JURÍDICA OBLIGATORIA]** Identificar expresamente la base del artículo 6 y, cuando proceda, la condición del artículo 9.2 para cada finalidad que implique categorías especiales. Si se utiliza consentimiento explícito, deberá ser específico, informado, demostrable, separado de la aceptación general y revocable con facilidad. No condicionar funciones que no lo necesiten a consentimientos opcionales.

No se ha identificado una integración de publicidad comportamental ni una lista de marketing en la configuración revisada. Si en el futuro se incorporan comunicaciones comerciales, deberán definirse su base jurídica, mecanismo de baja y, cuando corresponda, consentimiento separado.

## 6. Cómo se almacenan y sincronizan los datos

- Parte de los datos funcionales se guarda en el almacenamiento local del navegador/dispositivo.
- Cuando la persona inicia sesión y utiliza la sincronización, determinados datos se guardan en Supabase asociados a su UID.
- La base de datos aplica controles de acceso por usuario (RLS) para limitar el acceso a sus propios registros.
- La aplicación permite exportar copias JSON.
- Las sesiones de entrenamiento activas pueden permanecer localmente y no formar parte del conjunto sincronizado, según la configuración actual.

La información concreta que se guarda localmente y la que se sincroniza deberá describirse con precisión en la versión final y mantenerse actualizada cuando cambie la aplicación.

## 7. Proveedores y destinatarios

La configuración conocida incluye:

1. **Supabase**: autenticación y almacenamiento en la nube. El proyecto está ubicado en la región West EU (Irlanda). Deben confirmarse la entidad contractual exacta, el acuerdo de tratamiento, los subencargados, ubicaciones, transferencias, registros y plazos de retención.
2. **GitHub Pages / GitHub**: alojamiento y publicación de la aplicación web. Deben confirmarse la entidad contractual, el tratamiento de registros de acceso, condiciones y posibles transferencias.
3. **jsDelivr**: distribución de la biblioteca Supabase JS utilizada por el navegador. La descarga desde un tercero puede comunicar datos técnicos de conexión (por ejemplo, IP y agente de usuario). Deben revisarse la entidad responsable, condiciones, registros, subencargados y transferencias.

No debe darse por hecho que enlazar las políticas públicas de los proveedores sustituye la revisión de los acuerdos de tratamiento o de las obligaciones del responsable. La abogada debe determinar qué proveedores actúan como encargados, cuáles tienen un papel independiente y qué información debe facilitarse al usuario.

## 8. Transferencias internacionales

El almacenamiento principal de Supabase está configurado en Irlanda, dentro de la UE. Esto no demuestra por sí solo que no existan transferencias o accesos desde terceros países por parte de proveedores, soporte, subencargados o redes de distribución.

**[PENDIENTE]** Revisar la documentación contractual y la lista vigente de subencargados de Supabase, GitHub y jsDelivr; identificar transferencias fuera del EEE y, si existen, el mecanismo del capítulo V RGPD (decisión de adecuación, cláusulas contractuales tipo y medidas complementarias cuando proceda).

## 9. Plazos de conservación

Los datos se conservarán durante el tiempo necesario para las finalidades informadas y, posteriormente, durante los plazos exigidos o permitidos por las obligaciones legales y la defensa de reclamaciones.

**[PENDIENTE DE DEFINIR CON LA ABOGADA Y LOS PROVEEDORES]** Establecer criterios y plazos separados para:
- Datos de cuenta y perfil.
- Datos de entrenamiento y nutrición.
- Registros de autenticación y seguridad.
- Logs de alojamiento y distribución.
- Copias de seguridad y recuperación ante desastres.
- Solicitudes de soporte y ejercicio de derechos.
- Archivos JSON exportados por la persona usuaria.

No publicar un plazo numérico hasta obtener confirmación documental. La retención de backups y logs de proveedores puede tener ciclos propios y no debe describirse como borrado instantáneo si no está confirmado.

## 10. Supresión de cuenta y datos

La aplicación incorpora un procedimiento técnico de eliminación de cuenta que exige autenticación reciente y confirmación expresa. El código de la función solicita la eliminación de la cuenta de autenticación y comprueba la ausencia de registros asociados en las tablas principales de la aplicación; la eliminación de la cuenta activa las relaciones de borrado en cascada configuradas en la base de datos. **La documentación técnica disponible no acredita todavía una prueba extremo a extremo reciente con una cuenta real desechable**, por lo que la política final deberá describir únicamente el resultado que se haya validado.

La aplicación limpia las claves locales identificadas con la cuenta afectada cuando la operación remota se confirma. El sistema distingue si pudo verificar la eliminación de los registros en la nube.

La eliminación desde la aplicación no borra automáticamente:
- Archivos JSON que la persona haya descargado o copiado.
- Datos que permanezcan temporalmente en copias de seguridad o logs de proveedores, conforme a sus ciclos y obligaciones, si su conservación está justificada.

**[DECISIÓN JURÍDICA Y CONFIRMACIÓN DE PROVEEDORES]** Determinar excepciones legítimas, plazos máximos, bloqueo o supresión posterior, cómo se atiende una solicitud de supresión y qué información exacta se comunica. No prometer borrado inmediato de todos los backups si el proveedor no lo garantiza.

## 11. Derechos de las personas

La persona interesada podrá solicitar, cuando proceda, acceso, rectificación, supresión, oposición, limitación del tratamiento y portabilidad, así como retirar el consentimiento sin afectar a la licitud del tratamiento previo a su retirada.

Canal: **antonioarrondo91@hotmail.com**.

La solicitud deberá atenderse dentro de los plazos legales. Si la persona considera que sus derechos no han sido atendidos, podrá presentar una reclamación ante la Agencia Española de Protección de Datos (AEPD).

**[PENDIENTE]** Confirmar el procedimiento interno de verificación de identidad, registro de solicitudes, respuesta y plazos.

## 12. Seguridad

Se aplican medidas técnicas y organizativas acordes con la naturaleza del servicio, entre ellas controles de acceso por usuario en la base de datos, autenticación, separación de datos por UID, protección de operaciones de sincronización y un flujo de eliminación de cuenta.

No se describirán como garantizadas medidas concretas de cifrado, certificaciones o auditorías de proveedores sin documentación que las acredite. La seguridad absoluta no puede garantizarse.

## 13. Decisiones automatizadas y EVO AI

La versión actual de EVO AI utiliza respuestas locales programadas y la función de voz del dispositivo. No se ha identificado en la configuración revisada el envío de conversaciones o datos de entrenamiento a un proveedor externo de IA.

Si se incorpora IA remota, perfiles automatizados, elaboración de inferencias o recomendaciones individualizadas adicionales, deberá revisarse previamente la finalidad, proveedor, datos transmitidos, base jurídica, transparencia, evaluación de impacto y derechos aplicables. Esta política deberá actualizarse antes de activar esa función.

## 14. Cookies y tecnologías similares

La revisión estática del código no encontró APIs de cookies ni integraciones conocidas de analítica o publicidad. Sí identificó almacenamiento local funcional y conexiones a Supabase y jsDelivr.

Esta comprobación no equivale a una inspección de tráfico de red y no permite concluir que el sitio no utilice ninguna cookie o tecnología similar. Debe realizarse una inspección en navegador limpio, incluyendo antes y después de iniciar sesión, y revisar cookies, localStorage, sessionStorage, IndexedDB, Service Worker, peticiones de red y cabeceras.

La obligación de consentimiento del artículo 22.2 LSSI depende de la finalidad y necesidad de cada tecnología. Las tecnologías estrictamente necesarias para prestar un servicio expresamente solicitado pueden estar exceptuadas, pero las no necesarias pueden requerir información y consentimiento previo. La abogada debe decidir si procede una política de cookies y un panel de consentimiento; no se instalará un banner por defecto sin inventariar primero las tecnologías reales.

## 15. Cambios de la política

La política podrá actualizarse cuando cambien las funcionalidades, los proveedores o las obligaciones legales. Se informará de los cambios relevantes de forma adecuada antes de que resulten aplicables, cuando corresponda.

## 16. Aprobaciones necesarias antes de publicar

- [ ] Confirmar nombre legal del responsable y domicilio/dirección que se publicará.
- [ ] Determinar campos que son datos de salud y base del art. 6 + excepción del art. 9 RGPD.
- [ ] Confirmar edad mínima y tratamiento de datos de menores.
- [ ] Validar contrato de encargo, subencargados y transferencias de cada proveedor.
- [ ] Obtener plazos de logs y backups y definir calendario de conservación.
- [ ] Validar supresión y excepciones de retención.
- [ ] Completar inspección real de cookies/almacenamiento/red y decidir política/banner.
- [ ] Determinar si procede EIPD y documentar el análisis.
- [ ] Revisar el texto final con la abogada y publicar la versión aprobada.

## Fuentes normativas de referencia para la abogada

- Reglamento (UE) 2016/679 (RGPD), especialmente arts. 5, 6, 9, 12–14, 17, 20, 28, 32, 35 y capítulo V.
- Ley Orgánica 3/2018, de Protección de Datos Personales y garantía de los derechos digitales.
- Ley 34/2002 (LSSI), especialmente arts. 10 y 22.2.
- Guía de cookies de la AEPD, en su versión vigente.

**Estado:** borrador técnico-jurídico para revisión. No publicar ni presentar como política definitiva hasta la aprobación profesional y la sustitución de todos los campos pendientes.
