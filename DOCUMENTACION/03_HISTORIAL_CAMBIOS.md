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
- Cambio real de contraseña y nuevo inicio de sesión confirmados el 28/11/2026.
- Exportación y restauración JSON, con aislamiento de datos reales confirmado el 28/11/2026.
- Publicación V7.4 completada con GitHub Actions #255 (run 46169102710).
- La aplicación mostró V7.4 en cabecera y pie y conservó esa versión después de cerrar y volver a abrir.
- El botón «Más tarde» ocultó el aviso. La prueba no permite confirmar si aplazó la instalación porque no se registró la versión anterior al pulsarlo.

## Estado de pruebas
- Las pruebas de contraseña, exportación/restauración, entrenamiento ficticio, temporizador, RIR, misión diaria, Supervivencia e idiomas constan como realizadas; no repetirlas.
- La prueba de entrenamiento real y sincronización de una sesión real sigue pendiente; no confundirla con la sesión ficticia ya validada.
- La recuperación de cuenta en otro dispositivo, iPhone y cierre técnico de planes gratuito/de pago siguen pendientes.

## Referencias técnicas
- Rama: `main`.
- Versión publicada: V7.4.
- Service Worker: caché `gym-evolution-v96`.
- El sistema de actualización requiere acción expresa del usuario para activar una versión pendiente.
