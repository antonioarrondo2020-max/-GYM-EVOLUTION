# GYM EVOLUTION — Historial de cambios y decisiones

Última actualización: 28/11/2026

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

## Referencias técnicas conocidas
- Rama: `main`.
- Interfaz mostrada: V7.3.
- Service Worker: caché `gym-evolution-v95`.
- `update.js`: SHA conocido en la auditoría 03efbdf0ce58041a8103f919efda5314996f7ddf.
- `sw.js`: SHA conocido en la auditoría a0b9ad3d3092ae54d7bff61882583127a91fbe15.
- `index.html`: SHA conocido en la auditoría 494cb135702af9e7c4d0cefaee9fc31666523773.
- Estos SHA son referencias de la auditoría previa, no necesariamente el estado actual si hubo cambios posteriores.

## Registro de pruebas recientes
- 28/11/2026: sesión de entrenamiento ficticia guardada con ejercicios, cargas, repeticiones y RIR; se confirmó su presencia en Progreso.
- 28/11/2026: se revisaron recomendaciones para RIR 3, RIR 1 y RIR 5+.
- 28/11/2026: el usuario confirmó que las traducciones y botones de los seis idiomas ya se habían comprobado.
