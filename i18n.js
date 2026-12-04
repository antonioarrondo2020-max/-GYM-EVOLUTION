(()=> {
"use strict";
const labels = {
"es":{
"Descarga una copia cada 7 días y guárdala fuera de este dispositivo.":"Descarga una copia cada 7 días y guárdala fuera de este dispositivo.",
"Última copia descargada: ":"Última copia descargada: ",
"No se pudo guardar el estado de sincronización en este dispositivo. La app intentará sincronizar de nuevo mientras siga abierta.":"No se pudo guardar el estado de sincronización en este dispositivo. La app intentará sincronizar de nuevo mientras siga abierta.",
"No se pudo registrar la sincronización pendiente en este dispositivo.":"No se pudo registrar la sincronización pendiente en este dispositivo.",
},
"en":{"Ejercicios del día":"Exercises for the day","3 ejercicios":"3 exercises","4 ejercicios":"4 exercises","5 ejercicios":"5 exercises","Todos":"All","Espera a que termine la sincronización antes de eliminar la cuenta.":"Wait for synchronization to finish before deleting the account.","La cuenta se ha eliminado en el servidor, pero no se pudo limpiar todo el almacenamiento local. Revisa los datos guardados de este sitio en el navegador.":"The account has been deleted on the server, but some local storage could not be cleared. Review this site's saved data in your browser.","Eliminar cuenta y todos mis datos":"Delete account and all my data","Esta acción elimina tu cuenta de acceso y los datos asociados almacenados en GYM EVOLUTION. No elimina los archivos JSON que hayas descargado ni copias que puedan conservar los proveedores durante sus plazos técnicos o legales.":"This permanently deletes your GYM EVOLUTION sign-in account and associated app data. It does not delete JSON backup files you downloaded or copies providers may retain for technical or legal periods.","Solicitar eliminación definitiva":"Request permanent deletion","Para evitar una eliminación accidental, vuelve a verificar tu contraseña y escribe exactamente ELIMINAR CUENTA.":"To prevent accidental deletion, verify your password again and type exactly ELIMINAR CUENTA.","Contraseña actual":"Current password","Escribe ELIMINAR CUENTA para confirmar":"Type ELIMINAR CUENTA to confirm","Confirmar eliminación definitiva":"Confirm permanent deletion","Cancelar":"Cancel","Inicia sesión con tu cuenta para solicitar la eliminación.":"Sign in to your account to request deletion.","Debes escribir exactamente ELIMINAR CUENTA.":"You must type exactly ELIMINAR CUENTA.","Introduce tu contraseña actual para verificar tu identidad.":"Enter your current password to verify your identity.","Verificando tu identidad…":"Verifying your identity…","No se pudo verificar la contraseña. No se ha eliminado nada.":"Password verification failed. Nothing has been deleted.","Solicitando eliminación segura…":"Requesting secure deletion…","El servidor no pudo completar la eliminación.":"The server could not complete the deletion.","El servidor no confirmó la eliminación.":"The server did not confirm deletion.","La cuenta se ha eliminado. Los datos locales asociados a esa cuenta se han borrado de este dispositivo.":"The account has been deleted. Local data associated with that account has been removed from this device.","No se ha confirmado la eliminación. Tus datos locales se han conservado.":"Deletion was not confirmed. Your local data has been preserved.","Modo de pruebas":"Testing mode","Prueba guardados, sesiones, temporizador, medidas y progreso con datos separados. Tu perfil y tu historial reales no se modifican.":"Try saves, sessions, timer, measurements and progress with separate data. Your real profile and history are not changed.","Activar modo de pruebas":"Activate testing mode","Cargar ejemplo ficticio":"Load sample data","MODO DE PRUEBAS ACTIVO · Los datos son ficticios y están separados de tu progreso real.":"TEST MODE ACTIVE · This is fictional data, separate from your real progress.","Estás usando datos de prueba aislados. Tus datos reales siguen protegidos.":"You are using isolated test data. Your real data remains protected.","Modo normal: estás usando tu perfil e historial reales.":"Normal mode: you are using your real profile and history.","Poner datos de prueba a cero":"Reset test data to zero","Finalizar pruebas y volver a mis datos reales":"Finish testing and return to my real data","Activa primero el modo de pruebas.":"Activate testing mode first.","Cargar el ejemplo sustituirá solo los datos de prueba actuales. Tus datos reales no se tocarán.":"Loading the example will replace only the current test data. Your real data will not be touched.","¿Poner a cero todos los datos de prueba? Tus datos reales no se modificarán.":"Reset all test data to zero? Your real data will not be changed.","¿Finalizar las pruebas y borrar los datos ficticios? Tus datos reales se conservarán.":"Finish testing and delete the fictional data? Your real data will be kept.",
"Idioma":"Language",
"Inicio":"Home","Rutina":"Workout","Nutrición":"Nutrition","Progreso":"Progress","Perfil":"Profile","Tu evolución empieza aquí":"Your evolution starts here","Tu misión de hoy":"Today's mission","Abrir MODO SUPERVIVENCIA":"Open SURVIVAL MODE","Plan semanal · 4 días":"Weekly plan · 4 days","Regla de progresión":"Progression rule","Mi rutina":"My workout","Día":"Day","Fase":"Phase","Vuelta · 2 series":"Return · 2 sets","Normal · 3 series":"Normal · 3 sets","Vuelta progresiva: 2 series y RIR 3–4.":"Gradual return: 2 sets and RIR 3–4.","Sesión de entrenamiento":"Training session","Sesión sin iniciar":"Session not started","Iniciar sesión":"Start session","Finalizar y guardar":"Finish and save","Nutrición Evolution":"Nutrition Evolution","Configura tus comidas":"Set up your meals","Elige cuántas comidas quieres repartir durante el día. Puedes cambiarlo cuando quieras.":"Choose how many meals you want throughout the day. You can change this at any time.","Comidas al día":"Meals per day","3 comidas":"3 meals","4 comidas":"4 meals","5 comidas":"5 meals","Guardar alimentación":"Save meal plan","Calculadora de nutrición":"Nutrition calculator","Fórmula fisiológica":"Physiological formula","Masculina":"Male","Femenina":"Female","Actividad habitual":"Usual activity","Muy baja":"Very low","Ligera (1–3 días)":"Light (1–3 days)","Moderada (3–5 días)":"Moderate (3–5 days)","Alta (6–7 días)":"High (6–7 days)","Calcular mis objetivos":"Calculate my targets","Guía sencilla":"Simple guide","Menú orientativo y lista de compra":"Suggested menu and shopping list","Lista de compra del día":"Daily shopping list","Copiar lista de compra":"Copy shopping list","EVO AI COMMANDER":"EVO AI COMMANDER","VOZ DE COMANDANTE":"COMMANDER VOICE","MODO SUPERVIVENCIA":"SURVIVAL MODE","Disciplina. Constancia. Evolución.":"Discipline. Consistency. Evolution.","Escuchar mensaje":"Play message","Silenciar":"Mute","Reto diario":"Daily challenge","Reto semanal":"Weekly challenge","Generar nuevos retos":"Generate new challenges","Órdenes del comandante":"Commander's orders","¿Qué necesitas?":"What do you need?","Motivación para entrenar":"Motivation to train","Estoy cansado":"I'm tired","Cómo progresar":"How to progress","Consejo de alimentación":"Nutrition advice","Dar orden":"Give order","Registrar peso corporal":"Record body weight","Peso de hoy (kg)":"Today's weight (kg)","Guardar peso":"Save weight","Medidas corporales":"Body measurements","Registra las medidas siempre en condiciones parecidas, sin apretar la cinta.":"Take measurements under similar conditions each time, without tightening the tape.","Cintura (cm)":"Waist (cm)","Pecho (cm)":"Chest (cm)","Brazo (cm)":"Arm (cm)","Muslo (cm)":"Thigh (cm)","Guardar medidas":"Save measurements","Sesiones completadas":"Completed sessions","Historial de ejercicios":"Exercise history","Crear copia de seguridad":"Create backup","Restaurar copia":"Restore backup","Borrar historial":"Clear exercise logs","Mi perfil":"My profile","Nombre":"Name","Edad":"Age","Altura (cm)":"Height (cm)","Peso actual (kg)":"Current weight (kg)","Peso objetivo (kg)":"Target weight (kg)","Nivel":"Level","Principiante":"Beginner","Intermedio":"Intermediate","Avanzado":"Advanced","Objetivo":"Goal","Ganar masa muscular":"Build muscle","Definir y ganar músculo":"Get leaner and build muscle","Mejorar fuerza":"Improve strength","Guardar perfil":"Save profile","Privacidad y datos":"Privacy and data","Peso actual":"Current weight","Objetivo":"Target","Desayuno":"Breakfast","Comida":"Lunch","Cena":"Dinner","Media mañana":"Mid-morning snack","Merienda":"Afternoon snack","Pecho":"Chest","Espalda":"Back","Hombros":"Shoulders","Bíceps":"Biceps","Tríceps":"Triceps","Cuádriceps/glúteo":"Quads/glutes","Isquios":"Hamstrings","Gemelos":"Calves","Abdomen":"Abs","Máquina":"Machine","Polea":"Cable","Peso corporal":"Bodyweight","Carga kg (0 si peso corporal)":"Weight kg (0 for bodyweight)","Reps por serie":"Reps per set","Segundos por serie":"Seconds per set","Guardar ejercicio":"Save exercise","RIR final":"Final RIR","Totales del menú":"Menu totals","Proteínas":"Protein","Grasas":"Fat","Hidratos":"Carbs","Energía":"Energy","Mantenimiento":"Maintenance","Objetivo orientativo":"Suggested target","Lista copiada.":"List copied.","Calcula primero tus objetivos para generar un menú con cantidades adaptadas.":"Calculate your targets first to generate a menu with adjusted quantities.","La lista de compra aparecerá después de calcular tus objetivos.":"The shopping list will appear after you calculate your targets.","Calcula tus objetivos para ver el reparto por comida.":"Calculate your targets to see the meal breakdown.","Reparto real del menú por comida":"Actual menu breakdown by meal","Aún no hay registros.":"No records yet.","Todavía no hay pesos registrados.":"No weights recorded yet.","Perfil guardado correctamente. Nutrición actualizada.":"Profile saved. Nutrition updated.","Guardar alimentación":"Save meal plan","Comandante, tu misión empieza hoy. No necesitas hacerlo perfecto; necesitas cumplir el siguiente paso.":"Commander, your mission starts today. You don't need to be perfect; you need to take the next step.",
"Press de pecho en máquina":"Machine chest press",
"Jalón al pecho":"Lat pulldown",
"Remo sentado":"Seated row",
"Elevación lateral":"Lateral raise",
"Curl de bíceps":"Biceps curl",
"Extensión de tríceps":"Triceps extension",
"Prensa de piernas":"Leg press",
"Curl femoral sentado":"Seated leg curl",
"Extensión de cuádriceps":"Leg extension",
"Gemelos en prensa":"Calf press",
"Crunch abdominal":"Abdominal crunch",
"Press inclinado en máquina":"Incline machine press",
"Remo con apoyo de pecho":"Chest-supported row",
"Jalón agarre neutro":"Neutral-grip pulldown",
"Press de hombros":"Shoulder press",
"Curl de bíceps en polea":"Cable biceps curl",
"Extensión de tríceps sobre cabeza":"Overhead triceps extension",
"Sentadilla hack o prensa":"Hack squat or leg press",
"Curl femoral tumbado":"Lying leg curl",
"Abductores":"Hip abduction",
"Gemelos sentado":"Seated calf raise",
"Plancha":"Plank",
"Sesión en curso":"Session in progress",
"Ejemplo práctico de un día con cantidades aproximadas.":"A practical one-day example with approximate quantities.",
"Las cantidades y macros son aproximados y pueden variar por marca y preparación.":"Amounts and macros are approximate and may vary by brand and preparation.",
"Torso/pierna, con máquinas como base y sin press banca con barra. Ajusta los días a tus turnos de trabajo.":"Upper/lower split, mainly using machines and no barbell bench press. Adjust the days to your work shifts.",
"Primeras 2 semanas de vuelta: 2 series por ejercicio, técnica controlada y 3–4 repeticiones en reserva. No busques récords todavía.":"First 2 weeks back: 2 sets per exercise, controlled technique and 3–4 reps in reserve. Don't chase records yet.",
"Cuando completes todas las series en el rango alto, con técnica limpia y al menos 2 repeticiones en reserva, prueba el incremento mínimo de la máquina en la siguiente sesión.":"When you complete all sets at the top of the rep range with clean technique and at least 2 reps in reserve, try the smallest machine weight increase next session.",
"Seleccionar":"Select",
"Completa edad, altura y peso en tu perfil para calcular una estimación.":"Enter your age, height and weight in your profile to calculate an estimate.",
"Incluye una fuente de proteína en cada comida, hidratos suficientes para entrenar y frutas/verduras a diario. Ajusta las cantidades según evolución del peso, hambre y rendimiento.":"Include a protein source in every meal, enough carbohydrates to train, and fruit and vegetables daily. Adjust portions based on weight, hunger and performance.",
"La calculadora de arriba estima tus calorías y macronutrientes. Usa el resultado como punto de partida y revisa tu evolución durante 2–3 semanas antes de ajustar. Esta guía es orientativa y no sustituye una valoración profesional.":"The calculator above estimates your calories and macronutrients. Use the result as a starting point and review your progress for 2–3 weeks before adjusting. This guide is general information and does not replace professional advice.",
"Ejemplo práctico de un día con cantidades aproximadas. Puedes cambiar alimentos por las alternativas indicadas. Ajusta las raciones a tus objetivos y a tu hambre.":"A practical one-day example with approximate quantities. You can swap foods for the suggested alternatives. Adjust portions to your goals and appetite.",
"Calcula tus objetivos para ver el reparto por comida.":"Calculate your targets to see the breakdown by meal.",
"Alternativas: pollo ↔ pavo ↔ tofu; arroz ↔ patata ↔ pasta; yogur skyr ↔ queso fresco batido; fruta según temporada. La crema de arroz (50–60 g) puede sustituir a la avena o a parte del arroz, no hace falta añadirla además.":"Alternatives: chicken ↔ turkey ↔ tofu; rice ↔ potato ↔ pasta; skyr yogurt ↔ quark; seasonal fruit. Cream of rice (50–60 g) can replace oats or some of the rice; you don't need to add it on top.",
"La voz utiliza las voces disponibles en tu dispositivo. La selección masculina depende de las voces instaladas.":"Voice uses the voices available on your device. Male voice selection depends on the installed voices.",
"Dificultad automática: los retos se ajustan de forma orientativa al nivel de tu perfil.":"Automatic difficulty: challenges are adapted approximately to your profile level.",
"Asistente local de demostración. La conexión a un motor de IA real se integrará en una fase posterior.":"Local demo assistant. Connection to a real AI engine will be added in a later phase.",
"Registra las medidas siempre en condiciones parecidas, sin apretar la cinta.":"Take measurements under similar conditions each time, without tightening the tape.",
"Guarda un archivo de respaldo para no perder perfil, rutinas registradas, medidas, peso y retos. La restauración reemplaza los datos actuales de esta app.":"Save a backup file to protect your profile, logged workouts, measurements, weight and challenges. Restoring a backup replaces this app's current data.",
"Esta versión guarda perfil, comidas e historial en este dispositivo. Todavía no hay cuentas ni sincronización en la nube.":"This version stores your profile, meals and history on this device. Accounts and cloud sync are not available yet.",
"VOZ DE COMANDANTE":"COMMANDER VOICE",
"Comandante, tu misión empieza hoy. No necesitas hacerlo perfecto; necesitas cumplir el siguiente paso.":"Commander, your mission starts today. You don't need to be perfect; you need to take the next step.",
"▶ Escuchar mensaje":"▶ Play message",
"■ Silenciar":"■ Mute",
"Tu distribución de":"Your",
"comidas está guardada.":"meal plan is saved.",
"Fase normal: 3 series y RIR 1–3.":"Normal phase: 3 sets and RIR 1–3.",
"Has completado el rango alto con margen suficiente. Puedes probar el incremento mínimo la próxima vez.":"You've completed the top of the rep range with enough reserve. You can try the smallest increase next time.",
"Mantén la carga y busca mejorar poco a poco, sin perder técnica.":"Keep the same weight and aim to improve gradually without losing technique.",
"Registro actualizado en esta sesión.":"Entry updated in this session.",
"Guardado en esta sesión.":"Saved in this session.",
"Aún no has registrado ejercicios.":"You haven't logged any exercises yet.",
"Aún no hay sesiones guardadas.":"No sessions saved yet.",
"La estimación guardada necesita actualizarse. Comprueba tu perfil y los ajustes de nutrición.":"The saved estimate needs updating. Check your profile and nutrition settings.",
"Completa edad, altura y peso en Mi perfil y selecciona la fórmula fisiológica para calcular una estimación.":"Enter your age, height and weight in My Profile and select the physiological formula to calculate an estimate.",
"No se ha podido calcular. Revisa edad, altura y peso en Mi perfil; deben ser valores válidos.":"Could not calculate. Check that age, height and weight in My Profile are valid.",
"Revisa la medida de":"Check the measurement for",
"Introduce al menos una medida.":"Enter at least one measurement.",
"Medidas guardadas.":"Measurements saved.",
"Misión semanal cumplida":"Weekly mission completed",
" de 3 sesiones completadas":" of 3 sessions completed",
"Marcar activación como completada":"Mark activation as complete",
"Pendiente de completar":"Not completed yet",
"Misión cumplida":"Mission completed",
"Tu dispositivo no ofrece lectura de voz en este navegador.":"Your device does not support text-to-speech in this browser.",
"Sesión guardada sin ejercicios registrados; no contará para la misión semanal.":"Session saved without logged exercises; it won't count towards the weekly mission.",
"Perfil guardado correctamente. Nutrición actualizada.":"Profile saved. Nutrition updated.",
"Revisa edad, altura y peso en Mi perfil":"Check age, height and weight in My Profile",
"Revisa las cantidades y utiliza equivalencias si lo necesitas.":"Review portions and use substitutions if needed.",
"Las cantidades mostradas son orientativas y los macros pueden desviarse; revisa el menú antes de usarlo.":"Amounts are approximate and macros may differ; review the menu before using it.",
"Idioma / Language":"Language",
"Selecciona el idioma de la aplicación":"Choose the app language",
"El cambio se guarda en este dispositivo. Puedes volver al español cuando quieras.":"Your choice is saved on this device. You can switch back to Spanish at any time."
,
"Descarga una copia cada 7 días y guárdala fuera de este dispositivo.":"Download a backup every 7 days and store it somewhere other than this device.",
"Última copia descargada: ":"Last backup downloaded: ",
"No se pudo guardar el estado de sincronización en este dispositivo. La app intentará sincronizar de nuevo mientras siga abierta.":"The sync status could not be saved on this device. The app will try to sync again while it remains open.",
"No se pudo registrar la sincronización pendiente en este dispositivo.":"The pending sync could not be recorded on this device.",
},
"fr":{"Ejercicios del día":"Exercices du jour","3 ejercicios":"3 exercices","4 ejercicios":"4 exercices","5 ejercicios":"5 exercices","Todos":"Tous","Espera a que termine la sincronización antes de eliminar la cuenta.":"Attendez la fin de la synchronisation avant de supprimer le compte.","La cuenta se ha eliminado en el servidor, pero no se pudo limpiar todo el almacenamiento local. Revisa los datos guardados de este sitio en el navegador.":"Le compte a été supprimé du serveur, mais une partie du stockage local n'a pas pu être effacée. Vérifiez les données de ce site dans votre navigateur.","Eliminar cuenta y todos mis datos":"Supprimer mon compte et toutes mes données","Esta acción elimina tu cuenta de acceso y los datos asociados almacenados en GYM EVOLUTION. No elimina los archivos JSON que hayas descargado ni copias que puedan conservar los proveedores durante sus plazos técnicos o legales.":"Cette action supprime votre compte GYM EVOLUTION et les données associées. Elle ne supprime pas les sauvegardes JSON téléchargées ni les copies que les fournisseurs peuvent conserver pendant les délais techniques ou légaux.","Solicitar eliminación definitiva":"Demander la suppression définitive","Para evitar una eliminación accidental, vuelve a verificar tu contraseña y escribe exactamente ELIMINAR CUENTA.":"Pour éviter une suppression accidentelle, vérifiez à nouveau votre mot de passe et saisissez exactement ELIMINAR CUENTA.","Contraseña actual":"Mot de passe actuel","Escribe ELIMINAR CUENTA para confirmar":"Saisissez ELIMINAR CUENTA pour confirmer","Confirmar eliminación definitiva":"Confirmer la suppression définitive","Cancelar":"Annuler","Inicia sesión con tu cuenta para solicitar la eliminación.":"Connectez-vous pour demander la suppression.","Debes escribir exactamente ELIMINAR CUENTA.":"Vous devez saisir exactement ELIMINAR CUENTA.","Introduce tu contraseña actual para verificar tu identidad.":"Saisissez votre mot de passe actuel pour vérifier votre identité.","Verificando tu identidad…":"Vérification de votre identité…","No se pudo verificar la contraseña. No se ha eliminado nada.":"Le mot de passe n'a pas pu être vérifié. Rien n'a été supprimé.","Solicitando eliminación segura…":"Demande de suppression sécurisée…","El servidor no pudo completar la eliminación.":"Le serveur n'a pas pu terminer la suppression.","El servidor no confirmó la eliminación.":"Le serveur n'a pas confirmé la suppression.","La cuenta se ha eliminado. Los datos locales asociados a esa cuenta se han borrado de este dispositivo.":"Le compte a été supprimé. Les données locales associées ont été effacées de cet appareil.","No se ha confirmado la eliminación. Tus datos locales se han conservado.":"La suppression n'a pas été confirmée. Vos données locales ont été conservées.","Modo de pruebas":"Mode de test","Prueba guardados, sesiones, temporizador, medidas y progreso con datos separados. Tu perfil y tu historial reales no se modifican.":"Testez les sauvegardes, les séances, le chronomètre, les mesures et la progression avec des données séparées. Votre profil et votre historique réels ne seront pas modifiés.","Activar modo de pruebas":"Activer le mode de test","Cargar ejemplo ficticio":"Charger des données d’exemple","MODO DE PRUEBAS ACTIVO · Los datos son ficticios y están separados de tu progreso real.":"MODE DE TEST ACTIF · Données fictives séparées de votre progression réelle.","Estás usando datos de prueba aislados. Tus datos reales siguen protegidos.":"Vous utilisez des données de test isolées. Vos données réelles restent protégées.","Modo normal: estás usando tu perfil e historial reales.":"Mode normal : vous utilisez votre profil et votre historique réels.","Poner datos de prueba a cero":"Réinitialiser les données de test","Finalizar pruebas y volver a mis datos reales":"Terminer les tests et revenir à mes données réelles","Activa primero el modo de pruebas.":"Activez d’abord le mode de test.","Cargar el ejemplo sustituirá solo los datos de prueba actuales. Tus datos reales no se tocarán.":"Le chargement de l’exemple remplacera uniquement les données de test actuelles. Vos données réelles ne seront pas touchées.","¿Poner a cero todos los datos de prueba? Tus datos reales no se modificarán.":"Réinitialiser toutes les données de test ? Vos données réelles ne seront pas modifiées.","¿Finalizar las pruebas y borrar los datos ficticios? Tus datos reales se conservarán.":"Terminer les tests et supprimer les données fictives ? Vos données réelles seront conservées.",
"Idioma":"Langue",
"Inicio":"Accueil","Rutina":"Entraînement","Nutrición":"Nutrition","Progreso":"Progrès","Perfil":"Profil","Tu evolución empieza aquí":"Votre évolution commence ici","Tu misión de hoy":"Votre mission du jour","Abrir MODO SUPERVIVENCIA":"Ouvrir le MODE SURVIE","Plan semanal · 4 días":"Programme hebdomadaire · 4 jours","Regla de progresión":"Règle de progression","Mi rutina":"Mon entraînement","Día":"Jour","Fase":"Phase","Vuelta · 2 series":"Reprise · 2 séries","Normal · 3 series":"Normal · 3 séries","Vuelta progresiva: 2 series y RIR 3–4.":"Reprise progressive : 2 séries et RIR 3–4.","Sesión de entrenamiento":"Séance d'entraînement","Sesión sin iniciar":"Séance non commencée","Iniciar sesión":"Commencer la séance","Finalizar y guardar":"Terminer et enregistrer","Nutrición Evolution":"Nutrition Evolution","Configura tus comidas":"Configurez vos repas","Elige cuántas comidas quieres repartir durante el día. Puedes cambiarlo cuando quieras.":"Choisissez le nombre de repas par jour. Vous pouvez le modifier à tout moment.","Comidas al día":"Repas par jour","3 comidas":"3 repas","4 comidas":"4 repas","5 comidas":"5 repas","Guardar alimentación":"Enregistrer le plan alimentaire","Calculadora de nutrición":"Calculateur nutritionnel","Fórmula fisiológica":"Formule physiologique","Masculina":"Masculin","Femenina":"Féminin","Actividad habitual":"Activité habituelle","Muy baja":"Très faible","Ligera (1–3 días)":"Légère (1–3 jours)","Moderada (3–5 días)":"Modérée (3–5 jours)","Alta (6–7 días)":"Élevée (6–7 jours)","Calcular mis objetivos":"Calculer mes objectifs","Guía sencilla":"Guide simple","Menú orientativo y lista de compra":"Menu indicatif et liste de courses","Lista de compra del día":"Liste de courses du jour","Copiar lista de compra":"Copier la liste de courses","EVO AI COMMANDER":"EVO AI COMMANDER","VOZ DE COMANDANTE":"VOIX DU COMMANDANT","MODO SUPERVIVENCIA":"MODE SURVIE","Disciplina. Constancia. Evolución.":"Discipline. Régularité. Évolution.","Escuchar mensaje":"Écouter le message","Silenciar":"Couper le son","Reto diario":"Défi quotidien","Reto semanal":"Défi hebdomadaire","Generar nuevos retos":"Générer de nouveaux défis","Órdenes del comandante":"Ordres du commandant","¿Qué necesitas?":"De quoi avez-vous besoin ?","Motivación para entrenar":"Motivation pour s'entraîner","Estoy cansado":"Je suis fatigué","Cómo progresar":"Comment progresser","Consejo de alimentación":"Conseil nutritionnel","Dar orden":"Donner un ordre","Registrar peso corporal":"Enregistrer le poids corporel","Peso de hoy (kg)":"Poids du jour (kg)","Guardar peso":"Enregistrer le poids","Medidas corporales":"Mensurations","Cintura (cm)":"Tour de taille (cm)","Pecho (cm)":"Poitrine (cm)","Brazo (cm)":"Bras (cm)","Muslo (cm)":"Cuisse (cm)","Guardar medidas":"Enregistrer les mensurations","Sesiones completadas":"Séances terminées","Historial de ejercicios":"Historique des exercices","Crear copia de seguridad":"Créer une sauvegarde","Restaurar copia":"Restaurer une sauvegarde","Borrar historial":"Effacer les exercices enregistrés","Mi perfil":"Mon profil","Nombre":"Nom","Edad":"Âge","Altura (cm)":"Taille (cm)","Peso actual (kg)":"Poids actuel (kg)","Peso objetivo (kg)":"Poids cible (kg)","Nivel":"Niveau","Principiante":"Débutant","Intermedio":"Intermédiaire","Avanzado":"Avancé","Objetivo":"Objectif","Ganar masa muscular":"Prendre de la masse musculaire","Definir y ganar músculo":"S'affiner et gagner du muscle","Mejorar fuerza":"Améliorer la force","Guardar perfil":"Enregistrer le profil","Privacidad y datos":"Confidentialité et données","Desayuno":"Petit-déjeuner","Comida":"Déjeuner","Cena":"Dîner","Media mañana":"Collation du matin","Merienda":"Goûter","Pecho":"Pectoraux","Espalda":"Dos","Hombros":"Épaules","Bíceps":"Biceps","Tríceps":"Triceps","Máquina":"Machine","Polea":"Poulie","Guardar ejercicio":"Enregistrer l'exercice","Totales del menú":"Totaux du menu","Proteínas":"Protéines","Grasas":"Lipides","Hidratos":"Glucides","Energía":"Énergie","Mantenimiento":"Maintien","Objetivo orientativo":"Objectif indicatif","Lista copiada.":"Liste copiée.","Aún no hay registros.":"Aucun enregistrement pour le moment.","Todavía no hay pesos registrados.":"Aucun poids enregistré pour le moment.",
"Press de pecho en máquina":"Presse pectorale à la machine",
"Jalón al pecho":"Tirage vertical",
"Remo sentado":"Rowing assis",
"Elevación lateral":"Élévation latérale",
"Curl de bíceps":"Curl biceps",
"Extensión de tríceps":"Extension triceps",
"Prensa de piernas":"Presse à jambes",
"Curl femoral sentado":"Leg curl assis",
"Extensión de cuádriceps":"Extension des quadriceps",
"Gemelos en prensa":"Mollets à la presse",
"Crunch abdominal":"Crunch abdominal",
"Press inclinado en máquina":"Presse inclinée à la machine",
"Remo con apoyo de pecho":"Rowing avec appui poitrine",
"Jalón agarre neutro":"Tirage prise neutre",
"Press de hombros":"Développé épaules",
"Curl de bíceps en polea":"Curl biceps à la poulie",
"Extensión de tríceps sobre cabeza":"Extension triceps au-dessus de la tête",
"Sentadilla hack o prensa":"Hack squat ou presse",
"Curl femoral tumbado":"Leg curl allongé",
"Abductores":"Abducteurs",
"Gemelos sentado":"Mollets assis",
"Plancha":"Gainage",
"Sesión en curso":"Séance en cours",
"Torso/pierna, con máquinas como base y sin press banca con barra. Ajusta los días a tus turnos de trabajo.":"Haut/bas du corps, principalement sur machines et sans développé couché à la barre. Adaptez les jours à vos horaires de travail.",
"Primeras 2 semanas de vuelta: 2 series por ejercicio, técnica controlada y 3–4 repeticiones en reserva. No busques récords todavía.":"Les 2 premières semaines de reprise : 2 séries par exercice, technique contrôlée et 3–4 répétitions en réserve. Ne cherchez pas encore de records.",
"Cuando completes todas las series en el rango alto, con técnica limpia y al menos 2 repeticiones en reserva, prueba el incremento mínimo de la máquina en la siguiente sesión.":"Lorsque vous terminez toutes les séries dans le haut de la fourchette avec une technique correcte et au moins 2 répétitions en réserve, essayez la plus petite augmentation à la prochaine séance.",
"Seleccionar":"Sélectionner",
"Completa edad, altura y peso en tu perfil para calcular una estimación.":"Saisissez votre âge, votre taille et votre poids dans votre profil pour obtenir une estimation.",
"Incluye una fuente de proteína en cada comida, hidratos suficientes para entrenar y frutas/verduras a diario. Ajusta las cantidades según evolución del peso, hambre y rendimiento.":"Incluez une source de protéines à chaque repas, suffisamment de glucides pour l'entraînement et des fruits et légumes chaque jour. Ajustez les portions selon le poids, la faim et les performances.",
"La calculadora de arriba estima tus calorías y macronutrientes. Usa el resultado como punto de partida y revisa tu evolución durante 2–3 semanas antes de ajustar. Esta guía es orientativa y no sustituye una valoración profesional.":"Le calculateur ci-dessus estime vos calories et macronutriments. Utilisez le résultat comme point de départ et observez votre évolution pendant 2 à 3 semaines avant d'ajuster. Ce guide est indicatif et ne remplace pas un avis professionnel.",
"Ejemplo práctico de un día con cantidades aproximadas. Puedes cambiar alimentos por las alternativas indicadas. Ajusta las raciones a tus objetivos y a tu hambre.":"Exemple pratique d'une journée avec des quantités approximatives. Vous pouvez remplacer les aliments par les alternatives proposées. Adaptez les portions à vos objectifs et à votre faim.",
"Calcula tus objetivos para ver el reparto por comida.":"Calculez vos objectifs pour voir la répartition par repas.",
"Alternativas: pollo ↔ pavo ↔ tofu; arroz ↔ patata ↔ pasta; yogur skyr ↔ queso fresco batido; fruta según temporada. La crema de arroz (50–60 g) puede sustituir a la avena o a parte del arroz, no hace falta añadirla además.":"Alternatives : poulet ↔ dinde ↔ tofu ; riz ↔ pomme de terre ↔ pâtes ; yaourt skyr ↔ fromage frais ; fruits de saison. La crème de riz (50–60 g) peut remplacer les flocons d'avoine ou une partie du riz.",
"La voz utiliza las voces disponibles en tu dispositivo. La selección masculina depende de las voces instaladas.":"La voix utilise les voix disponibles sur votre appareil. Le choix d'une voix masculine dépend des voix installées.",
"Dificultad automática: los retos se ajustan de forma orientativa al nivel de tu perfil.":"Difficulté automatique : les défis sont adaptés à titre indicatif au niveau de votre profil.",
"Asistente local de demostración. La conexión a un motor de IA real se integrará en una fase posterior.":"Assistant local de démonstration. La connexion à un véritable moteur d'IA sera ajoutée ultérieurement.",
"Registra las medidas siempre en condiciones parecidas, sin apretar la cinta.":"Prenez vos mensurations dans des conditions similaires, sans serrer le mètre.",
"Guarda un archivo de respaldo para no perder perfil, rutinas registradas, medidas, peso y retos. La restauración reemplaza los datos actuales de esta app.":"Enregistrez une sauvegarde pour protéger votre profil, vos séances, mensurations, poids et défis. La restauration remplace les données actuelles de l'application.",
"Esta versión guarda perfil, comidas e historial en este dispositivo. Todavía no hay cuentas ni sincronización en la nube.":"Cette version stocke votre profil, vos repas et votre historique sur cet appareil. Les comptes et la synchronisation cloud ne sont pas encore disponibles.",
"▶ Escuchar mensaje":"▶ Écouter le message",
"■ Silenciar":"■ Couper le son",
"Fase normal: 3 series y RIR 1–3.":"Phase normale : 3 séries et RIR 1–3.",
"Has completado el rango alto con margen suficiente. Puedes probar el incremento mínimo la próxima vez.":"Vous avez atteint le haut de la fourchette avec une marge suffisante. Essayez la plus petite augmentation la prochaine fois.",
"Mantén la carga y busca mejorar poco a poco, sin perder técnica.":"Gardez la charge et progressez progressivement sans perdre la technique.",
"Registro actualizado en esta sesión.":"Entrée mise à jour dans cette séance.",
"Guardado en esta sesión.":"Enregistré dans cette séance.",
"Aún no has registrado ejercicios.":"Vous n'avez pas encore enregistré d'exercices.",
"Aún no hay sesiones guardadas.":"Aucune séance enregistrée.",
"Revisa la medida de":"Vérifiez la mesure de",
"Introduce al menos una medida.":"Saisissez au moins une mesure.",
"Medidas guardadas.":"Mensurations enregistrées.",
"Misión semanal cumplida":"Mission hebdomadaire accomplie",
"Misión cumplida":"Mission accomplie",
"Pendiente de completar":"À accomplir",
"Tu dispositivo no ofrece lectura de voz en este navegador.":"Votre appareil ne prend pas en charge la lecture vocale dans ce navigateur.",
"Perfil guardado correctamente. Nutrición actualizada.":"Profil enregistré. Nutrition mise à jour.",
"Idioma / Language":"Langue",
"Selecciona el idioma de la aplicación":"Choisissez la langue de l'application",
"El cambio se guarda en este dispositivo. Puedes volver al español cuando quieras.":"Votre choix est enregistré sur cet appareil. Vous pouvez revenir à l'espagnol à tout moment."
,
"Descarga una copia cada 7 días y guárdala fuera de este dispositivo.":"Téléchargez une sauvegarde tous les 7 jours et conservez-la ailleurs que sur cet appareil.",
"Última copia descargada: ":"Dernière sauvegarde téléchargée : ",
"No se pudo guardar el estado de sincronización en este dispositivo. La app intentará sincronizar de nuevo mientras siga abierta.":"L’état de synchronisation n’a pas pu être enregistré sur cet appareil. L’application réessaiera tant qu’elle restera ouverte.",
"No se pudo registrar la sincronización pendiente en este dispositivo.":"La synchronisation en attente n’a pas pu être enregistrée sur cet appareil.",
},
"de":{"Ejercicios del día":"Übungen pro Tag","3 ejercicios":"3 Übungen","4 ejercicios":"4 Übungen","5 ejercicios":"5 Übungen","Todos":"Alle","Espera a que termine la sincronización antes de eliminar la cuenta.":"Warte, bis die Synchronisierung abgeschlossen ist, bevor du das Konto löschst.","La cuenta se ha eliminado en el servidor, pero no se pudo limpiar todo el almacenamiento local. Revisa los datos guardados de este sitio en el navegador.":"Das Konto wurde auf dem Server gelöscht, aber einige lokale Daten konnten nicht entfernt werden. Überprüfe die gespeicherten Daten dieser Website im Browser.","Eliminar cuenta y todos mis datos":"Konto und alle meine Daten löschen","Esta acción elimina tu cuenta de acceso y los datos asociados almacenados en GYM EVOLUTION. No elimina los archivos JSON que hayas descargado ni copias que puedan conservar los proveedores durante sus plazos técnicos o legales.":"Dadurch werden dein GYM-EVOLUTION-Konto und die zugehörigen App-Daten gelöscht. Heruntergeladene JSON-Sicherungen oder Kopien, die Anbieter aus technischen oder rechtlichen Gründen aufbewahren, werden nicht gelöscht.","Solicitar eliminación definitiva":"Endgültige Löschung beantragen","Para evitar una eliminación accidental, vuelve a verificar tu contraseña y escribe exactamente ELIMINAR CUENTA.":"Um eine versehentliche Löschung zu verhindern, bestätige dein Passwort erneut und gib exakt ELIMINAR CUENTA ein.","Contraseña actual":"Aktuelles Passwort","Escribe ELIMINAR CUENTA para confirmar":"Gib ELIMINAR CUENTA zur Bestätigung ein","Confirmar eliminación definitiva":"Endgültige Löschung bestätigen","Cancelar":"Abbrechen","Inicia sesión con tu cuenta para solicitar la eliminación.":"Melde dich an, um die Löschung zu beantragen.","Debes escribir exactamente ELIMINAR CUENTA.":"Du musst exakt ELIMINAR CUENTA eingeben.","Introduce tu contraseña actual para verificar tu identidad.":"Gib dein aktuelles Passwort zur Identitätsprüfung ein.","Verificando tu identidad…":"Identität wird überprüft…","No se pudo verificar la contraseña. No se ha eliminado nada.":"Das Passwort konnte nicht überprüft werden. Es wurde nichts gelöscht.","Solicitando eliminación segura…":"Sichere Löschung wird angefordert…","El servidor no pudo completar la eliminación.":"Der Server konnte die Löschung nicht abschließen.","El servidor no confirmó la eliminación.":"Der Server hat die Löschung nicht bestätigt.","La cuenta se ha eliminado. Los datos locales asociados a esa cuenta se han borrado de este dispositivo.":"Das Konto wurde gelöscht. Die zugehörigen lokalen Daten wurden von diesem Gerät entfernt.","No se ha confirmado la eliminación. Tus datos locales se han conservado.":"Die Löschung wurde nicht bestätigt. Deine lokalen Daten bleiben erhalten.","Modo de pruebas":"Testmodus","Prueba guardados, sesiones, temporizador, medidas y progreso con datos separados. Tu perfil y tu historial reales no se modifican.":"Teste Speichern, Trainingseinheiten, Timer, Messungen und Fortschritt mit getrennten Daten. Dein echtes Profil und dein Verlauf bleiben unverändert.","Activar modo de pruebas":"Testmodus aktivieren","Cargar ejemplo ficticio":"Beispieldaten laden","MODO DE PRUEBAS ACTIVO · Los datos son ficticios y están separados de tu progreso real.":"TESTMODUS AKTIV · Fiktive Daten, getrennt von deinem echten Fortschritt.","Estás usando datos de prueba aislados. Tus datos reales siguen protegidos.":"Du verwendest isolierte Testdaten. Deine echten Daten sind weiterhin geschützt.","Modo normal: estás usando tu perfil e historial reales.":"Normalmodus: Du verwendest dein echtes Profil und deinen Verlauf.","Poner datos de prueba a cero":"Testdaten auf null setzen","Finalizar pruebas y volver a mis datos reales":"Tests beenden und zu meinen echten Daten zurückkehren","Activa primero el modo de pruebas.":"Aktiviere zuerst den Testmodus.","Cargar el ejemplo sustituirá solo los datos de prueba actuales. Tus datos reales no se tocarán.":"Das Laden des Beispiels ersetzt nur die aktuellen Testdaten. Deine echten Daten bleiben unberührt.","¿Poner a cero todos los datos de prueba? Tus datos reales no se modificarán.":"Alle Testdaten auf null setzen? Deine echten Daten werden nicht geändert.","¿Finalizar las pruebas y borrar los datos ficticios? Tus datos reales se conservarán.":"Tests beenden und die fiktiven Daten löschen? Deine echten Daten bleiben erhalten.",
"Idioma":"Sprache",
"Inicio":"Start","Rutina":"Training","Nutrición":"Ernährung","Progreso":"Fortschritt","Perfil":"Profil","Tu evolución empieza aquí":"Deine Entwicklung beginnt hier","Tu misión de hoy":"Deine Mission heute","Abrir MODO SUPERVIVENCIA":"ÜBERLEBENSMODUS öffnen","Plan semanal · 4 días":"Wochenplan · 4 Tage","Regla de progresión":"Progressionsregel","Mi rutina":"Mein Trainingsplan","Día":"Tag","Fase":"Phase","Vuelta · 2 series":"Wiedereinstieg · 2 Sätze","Normal · 3 series":"Normal · 3 Sätze","Vuelta progresiva: 2 series y RIR 3–4.":"Schrittweiser Wiedereinstieg: 2 Sätze und RIR 3–4.","Sesión de entrenamiento":"Trainingseinheit","Sesión sin iniciar":"Einheit nicht gestartet","Iniciar sesión":"Einheit starten","Finalizar y guardar":"Beenden und speichern","Nutrición Evolution":"Ernährung Evolution","Configura tus comidas":"Mahlzeiten einstellen","Elige cuántas comidas quieres repartir durante el día. Puedes cambiarlo cuando quieras.":"Wähle, auf wie viele Mahlzeiten du den Tag verteilen möchtest. Du kannst das jederzeit ändern.","Comidas al día":"Mahlzeiten pro Tag","3 comidas":"3 Mahlzeiten","4 comidas":"4 Mahlzeiten","5 comidas":"5 Mahlzeiten","Guardar alimentación":"Ernährung speichern","Calculadora de nutrición":"Ernährungsrechner","Fórmula fisiológica":"Physiologische Formel","Masculina":"Männlich","Femenina":"Weiblich","Actividad habitual":"Übliche Aktivität","Muy baja":"Sehr gering","Ligera (1–3 días)":"Leicht (1–3 Tage)","Moderada (3–5 días)":"Mittel (3–5 Tage)","Alta (6–7 días)":"Hoch (6–7 Tage)","Calcular mis objetivos":"Meine Ziele berechnen","Guía sencilla":"Einfacher Leitfaden","Menú orientativo y lista de compra":"Beispielmenü und Einkaufsliste","Lista de compra del día":"Einkaufsliste für heute","Copiar lista de compra":"Einkaufsliste kopieren","EVO AI COMMANDER":"EVO AI COMMANDER","VOZ DE COMANDANTE":"KOMMANDANTENSTIMME","MODO SUPERVIVENCIA":"ÜBERLEBENSMODUS","Disciplina. Constancia. Evolución.":"Disziplin. Beständigkeit. Entwicklung.","Escuchar mensaje":"Nachricht anhören","Silenciar":"Stummschalten","Reto diario":"Tägliche Herausforderung","Reto semanal":"Wöchentliche Herausforderung","Generar nuevos retos":"Neue Herausforderungen erstellen","Órdenes del comandante":"Befehle des Kommandanten","¿Qué necesitas?":"Was brauchst du?","Motivación para entrenar":"Motivation zum Training","Estoy cansado":"Ich bin müde","Cómo progresar":"Wie du Fortschritte machst","Consejo de alimentación":"Ernährungstipp","Dar orden":"Befehl geben","Registrar peso corporal":"Körpergewicht erfassen","Peso de hoy (kg)":"Heutiges Gewicht (kg)","Guardar peso":"Gewicht speichern","Medidas corporales":"Körpermaße","Cintura (cm)":"Taille (cm)","Pecho (cm)":"Brust (cm)","Brazo (cm)":"Arm (cm)","Muslo (cm)":"Oberschenkel (cm)","Guardar medidas":"Maße speichern","Sesiones completadas":"Abgeschlossene Einheiten","Historial de ejercicios":"Übungsverlauf","Crear copia de seguridad":"Sicherung erstellen","Restaurar copia":"Sicherung wiederherstellen","Borrar historial":"Übungsprotokolle löschen","Mi perfil":"Mein Profil","Nombre":"Name","Edad":"Alter","Altura (cm)":"Größe (cm)","Peso actual (kg)":"Aktuelles Gewicht (kg)", "Peso actual":"Aktuelles Gewicht","Peso objetivo (kg)":"Zielgewicht (kg)","Nivel":"Niveau","Principiante":"Anfänger","Intermedio":"Mittelstufe","Avanzado":"Fortgeschritten","Objetivo":"Ziel","Ganar masa muscular":"Muskelmasse aufbauen","Definir y ganar músculo":"Muskeln aufbauen und definieren","Mejorar fuerza":"Kraft verbessern","Guardar perfil":"Profil speichern","Privacidad y datos":"Datenschutz und Daten","Desayuno":"Frühstück","Comida":"Mittagessen","Cena":"Abendessen","Media mañana":"Vormittagssnack","Merienda":"Nachmittagssnack","Pecho":"Brust","Espalda":"Rücken","Hombros":"Schultern","Bíceps":"Bizeps","Tríceps":"Trizeps","Máquina":"Maschine","Polea":"Kabelzug","Guardar ejercicio":"Übung speichern","Totales del menú":"Menü-Gesamtwerte","Proteínas":"Eiweiß","Grasas":"Fett","Hidratos":"Kohlenhydrate","Energía":"Energie","Mantenimiento":"Erhaltung","Objetivo orientativo":"Richtwert","Lista copiada.":"Liste kopiert.","Aún no hay registros.":"Noch keine Einträge.","Todavía no hay pesos registrados.":"Noch keine Gewichte gespeichert.",
"Press de pecho en máquina":"Brustpresse an der Maschine",
"Jalón al pecho":"Latzug",
"Remo sentado":"Sitzendes Rudern",
"Elevación lateral":"Seitheben",
"Curl de bíceps":"Bizepscurls",
"Extensión de tríceps":"Trizepsdrücken",
"Prensa de piernas":"Beinpresse",
"Curl femoral sentado":"Beinbeuger sitzend",
"Extensión de cuádriceps":"Beinstrecker",
"Gemelos en prensa":"Wadenpresse",
"Crunch abdominal":"Bauch-Crunch",
"Press inclinado en máquina":"Schrägbank-Brustpresse",
"Remo con apoyo de pecho":"Brustgestütztes Rudern",
"Jalón agarre neutro":"Neutraler Latzug",
"Press de hombros":"Schulterdrücken",
"Curl de bíceps en polea":"Bizepscurls am Kabel",
"Extensión de tríceps sobre cabeza":"Überkopf-Trizepsstrecken",
"Sentadilla hack o prensa":"Hackenschmidt-Kniebeuge oder Beinpresse",
"Curl femoral tumbado":"Beinbeuger liegend",
"Abductores":"Abduktoren",
"Gemelos sentado":"Wadenheben sitzend",
"Plancha":"Unterarmstütz",
"Sesión en curso":"Training läuft",
"Torso/pierna, con máquinas como base y sin press banca con barra. Ajusta los días a tus turnos de trabajo.":"Ober-/Unterkörper-Split, überwiegend an Maschinen und ohne Langhantel-Bankdrücken. Passe die Tage an deine Arbeitsschichten an.",
"Primeras 2 semanas de vuelta: 2 series por ejercicio, técnica controlada y 3–4 repeticiones en reserva. No busques récords todavía.":"Die ersten 2 Wochen nach der Pause: 2 Sätze pro Übung, kontrollierte Technik und 3–4 Wiederholungen in Reserve. Noch keine Rekorde anstreben.",
"Cuando completes todas las series en el rango alto, con técnica limpia y al menos 2 repeticiones en reserva, prueba el incremento mínimo de la máquina en la siguiente sesión.":"Wenn du alle Sätze am oberen Ende des Wiederholungsbereichs mit sauberer Technik und mindestens 2 Wiederholungen in Reserve schaffst, teste beim nächsten Training die kleinste Gewichtserhöhung.",
"Seleccionar":"Auswählen",
"Completa edad, altura y peso en tu perfil para calcular una estimación.":"Gib Alter, Größe und Gewicht in deinem Profil ein, um eine Schätzung zu berechnen.",
"Incluye una fuente de proteína en cada comida, hidratos suficientes para entrenar y frutas/verduras a diario. Ajusta las cantidades según evolución del peso, hambre y rendimiento.":"Iss zu jeder Mahlzeit eine Proteinquelle, ausreichend Kohlenhydrate fürs Training und täglich Obst und Gemüse. Passe die Mengen an Gewicht, Hunger und Leistung an.",
"La calculadora de arriba estima tus calorías y macronutrientes. Usa el resultado como punto de partida y revisa tu evolución durante 2–3 semanas antes de ajustar. Esta guía es orientativa y no sustituye una valoración profesional.":"Der Rechner oben schätzt Kalorien und Makronährstoffe. Nutze das Ergebnis als Ausgangspunkt und beobachte deine Entwicklung 2–3 Wochen, bevor du etwas anpasst. Dieser Leitfaden ersetzt keine professionelle Beratung.",
"Ejemplo práctico de un día con cantidades aproximadas. Puedes cambiar alimentos por las alternativas indicadas. Ajusta las raciones a tus objetivos y a tu hambre.":"Praktisches Tagesbeispiel mit ungefähren Mengen. Du kannst Lebensmittel durch die angegebenen Alternativen ersetzen. Passe die Portionen an deine Ziele und deinen Hunger an.",
"Calcula tus objetivos para ver el reparto por comida.":"Berechne deine Ziele, um die Verteilung pro Mahlzeit zu sehen.",
"Alternativas: pollo ↔ pavo ↔ tofu; arroz ↔ patata ↔ pasta; yogur skyr ↔ queso fresco batido; fruta según temporada. La crema de arroz (50–60 g) puede sustituir a la avena o a parte del arroz, no hace falta añadirla además.":"Alternativen: Hähnchen ↔ Pute ↔ Tofu; Reis ↔ Kartoffeln ↔ Nudeln; Skyr ↔ Quark; Obst der Saison. Reiscreme (50–60 g) kann Haferflocken oder einen Teil des Reises ersetzen.",
"La voz utiliza las voces disponibles en tu dispositivo. La selección masculina depende de las voces instaladas.":"Die Sprachausgabe nutzt die auf deinem Gerät verfügbaren Stimmen. Eine männliche Stimme hängt von den installierten Stimmen ab.",
"Dificultad automática: los retos se ajustan de forma orientativa al nivel de tu perfil.":"Automatischer Schwierigkeitsgrad: Herausforderungen orientieren sich am Niveau deines Profils.",
"Asistente local de demostración. La conexión a un motor de IA real se integrará en una fase posterior.":"Lokaler Demo-Assistent. Die Verbindung zu einer echten KI wird später integriert.",
"Registra las medidas siempre en condiciones parecidas, sin apretar la cinta.":"Miss immer unter ähnlichen Bedingungen und ziehe das Maßband nicht fest.",
"Guarda un archivo de respaldo para no perder perfil, rutinas registradas, medidas, peso y retos. La restauración reemplaza los datos actuales de esta app.":"Erstelle eine Sicherungsdatei für Profil, Trainingseinträge, Maße, Gewicht und Herausforderungen. Beim Wiederherstellen werden die aktuellen App-Daten ersetzt.",
"Esta versión guarda perfil, comidas e historial en este dispositivo. Todavía no hay cuentas ni sincronización en la nube.":"Diese Version speichert Profil, Mahlzeiten und Verlauf auf diesem Gerät. Konten und Cloud-Synchronisierung sind noch nicht verfügbar.",
"▶ Escuchar mensaje":"▶ Nachricht anhören",
"■ Silenciar":"■ Stummschalten",
"Fase normal: 3 series y RIR 1–3.":"Normale Phase: 3 Sätze und RIR 1–3.",
"Has completado el rango alto con margen suficiente. Puedes probar el incremento mínimo la próxima vez.":"Du hast den oberen Wiederholungsbereich mit genügend Reserve erreicht. Beim nächsten Mal kannst du die kleinste Erhöhung testen.",
"Mantén la carga y busca mejorar poco a poco, sin perder técnica.":"Behalte das Gewicht bei und verbessere dich schrittweise mit sauberer Technik.",
"Registro actualizado en esta sesión.":"Eintrag in dieser Einheit aktualisiert.",
"Guardado en esta sesión.":"In dieser Einheit gespeichert.",
"Aún no has registrado ejercicios.":"Du hast noch keine Übungen eingetragen.",
"Aún no hay sesiones guardadas.":"Noch keine Einheiten gespeichert.",
"Revisa la medida de":"Prüfe das Maß für",
"Introduce al menos una medida.":"Gib mindestens ein Maß ein.",
"Medidas guardadas.":"Maße gespeichert.",
"Misión semanal cumplida":"Wochenmission erfüllt",
"Misión cumplida":"Mission erfüllt",
"Pendiente de completar":"Noch offen",
"Tu dispositivo no ofrece lectura de voz en este navegador.":"Dein Gerät unterstützt in diesem Browser keine Sprachausgabe.",
"Perfil guardado correctamente. Nutrición actualizada.":"Profil gespeichert. Ernährung aktualisiert.",
"Idioma / Language":"Sprache",
"Selecciona el idioma de la aplicación":"Wähle die App-Sprache",
"El cambio se guarda en este dispositivo. Puedes volver al español cuando quieras.":"Deine Auswahl wird auf diesem Gerät gespeichert. Du kannst jederzeit zu Spanisch zurückwechseln."
,
"Descarga una copia cada 7 días y guárdala fuera de este dispositivo.":"Lade alle 7 Tage eine Sicherung herunter und speichere sie außerhalb dieses Geräts.",
"Última copia descargada: ":"Letzte heruntergeladene Sicherung: ",
"No se pudo guardar el estado de sincronización en este dispositivo. La app intentará sincronizar de nuevo mientras siga abierta.":"Der Synchronisierungsstatus konnte auf diesem Gerät nicht gespeichert werden. Die App versucht es erneut, solange sie geöffnet bleibt.",
"No se pudo registrar la sincronización pendiente en este dispositivo.":"Die ausstehende Synchronisierung konnte auf diesem Gerät nicht gespeichert werden.",
},
"it":{"Ejercicios del día":"Esercizi del giorno","3 ejercicios":"3 esercizi","4 ejercicios":"4 esercizi","5 ejercicios":"5 esercizi","Todos":"Tutti","Espera a que termine la sincronización antes de eliminar la cuenta.":"Attendi il completamento della sincronizzazione prima di eliminare l'account.","La cuenta se ha eliminado en el servidor, pero no se pudo limpiar todo el almacenamiento local. Revisa los datos guardados de este sitio en el navegador.":"L'account è stato eliminato dal server, ma non è stato possibile cancellare alcuni dati locali. Controlla i dati salvati di questo sito nel browser.","Eliminar cuenta y todos mis datos":"Elimina account e tutti i miei dati","Esta acción elimina tu cuenta de acceso y los datos asociados almacenados en GYM EVOLUTION. No elimina los archivos JSON que hayas descargado ni copias que puedan conservar los proveedores durante sus plazos técnicos o legales.":"Questa azione elimina l'account GYM EVOLUTION e i dati associati. Non elimina i backup JSON scaricati né le copie che i fornitori possono conservare per obblighi tecnici o legali.","Solicitar eliminación definitiva":"Richiedi eliminazione definitiva","Para evitar una eliminación accidental, vuelve a verificar tu contraseña y escribe exactamente ELIMINAR CUENTA.":"Per evitare eliminazioni accidentali, verifica di nuovo la password e digita esattamente ELIMINAR CUENTA.","Contraseña actual":"Password attuale","Escribe ELIMINAR CUENTA para confirmar":"Digita ELIMINAR CUENTA per confermare","Confirmar eliminación definitiva":"Conferma eliminazione definitiva","Cancelar":"Annulla","Inicia sesión con tu cuenta para solicitar la eliminación.":"Accedi al tuo account per richiedere l'eliminazione.","Debes escribir exactamente ELIMINAR CUENTA.":"Devi digitare esattamente ELIMINAR CUENTA.","Introduce tu contraseña actual para verificar tu identidad.":"Inserisci la password attuale per verificare la tua identità.","Verificando tu identidad…":"Verifica dell'identità…","No se pudo verificar la contraseña. No se ha eliminado nada.":"Impossibile verificare la password. Non è stato eliminato nulla.","Solicitando eliminación segura…":"Richiesta di eliminazione sicura…","El servidor no pudo completar la eliminación.":"Il server non è riuscito a completare l'eliminazione.","El servidor no confirmó la eliminación.":"Il server non ha confermato l'eliminazione.","La cuenta se ha eliminado. Los datos locales asociados a esa cuenta se han borrado de este dispositivo.":"L'account è stato eliminato. I dati locali associati sono stati rimossi da questo dispositivo.","No se ha confirmado la eliminación. Tus datos locales se han conservado.":"L'eliminazione non è stata confermata. I dati locali sono stati conservati.","Modo de pruebas":"Modalità di prova","Prueba guardados, sesiones, temporizador, medidas y progreso con datos separados. Tu perfil y tu historial reales no se modifican.":"Prova salvataggi, sessioni, timer, misure e progressi con dati separati. Il tuo profilo e la cronologia reali non verranno modificati.","Activar modo de pruebas":"Attiva modalità di prova","Cargar ejemplo ficticio":"Carica dati di esempio","MODO DE PRUEBAS ACTIVO · Los datos son ficticios y están separados de tu progreso real.":"MODALITÀ DI PROVA ATTIVA · Dati fittizi separati dai tuoi progressi reali.","Estás usando datos de prueba aislados. Tus datos reales siguen protegidos.":"Stai usando dati di prova isolati. I tuoi dati reali sono protetti.","Modo normal: estás usando tu perfil e historial reales.":"Modalità normale: stai usando il tuo profilo e la cronologia reali.","Poner datos de prueba a cero":"Azzera i dati di prova","Finalizar pruebas y volver a mis datos reales":"Termina le prove e torna ai miei dati reali","Activa primero el modo de pruebas.":"Attiva prima la modalità di prova.","Cargar el ejemplo sustituirá solo los datos de prueba actuales. Tus datos reales no se tocarán.":"Il caricamento dell’esempio sostituirà solo i dati di prova attuali. I tuoi dati reali non verranno toccati.","¿Poner a cero todos los datos de prueba? Tus datos reales no se modificarán.":"Azzerare tutti i dati di prova? I tuoi dati reali non verranno modificati.","¿Finalizar las pruebas y borrar los datos ficticios? Tus datos reales se conservarán.":"Terminare le prove ed eliminare i dati fittizi? I tuoi dati reali saranno conservati.",
"Idioma":"Lingua",
"Inicio":"Home","Rutina":"Allenamento","Nutrición":"Nutrizione","Progreso":"Progressi","Perfil":"Profilo","Tu evolución empieza aquí":"La tua evoluzione inizia qui","Tu misión de hoy":"La tua missione di oggi","Abrir MODO SUPERVIVENCIA":"Apri MODALITÀ SOPRAVVIVENZA","Plan semanal · 4 días":"Programma settimanale · 4 giorni","Regla de progresión":"Regola di progressione","Mi rutina":"Il mio allenamento","Día":"Giorno","Fase":"Fase","Vuelta · 2 series":"Ripresa · 2 serie","Normal · 3 series":"Normale · 3 serie","Vuelta progresiva: 2 series y RIR 3–4.":"Ripresa graduale: 2 serie e RIR 3–4.","Sesión de entrenamiento":"Sessione di allenamento","Sesión sin iniciar":"Sessione non iniziata","Iniciar sesión":"Inizia sessione","Finalizar y guardar":"Termina e salva","Nutrición Evolution":"Nutrizione Evolution","Configura tus comidas":"Configura i tuoi pasti","Elige cuántas comidas quieres repartir durante el día. Puedes cambiarlo cuando quieras.":"Scegli in quanti pasti suddividere la giornata. Puoi cambiarlo quando vuoi.","Comidas al día":"Pasti al giorno","3 comidas":"3 pasti","4 comidas":"4 pasti","5 comidas":"5 pasti","Guardar alimentación":"Salva piano alimentare","Calculadora de nutrición":"Calcolatore nutrizionale","Fórmula fisiológica":"Formula fisiologica","Masculina":"Maschile","Femenina":"Femminile","Actividad habitual":"Attività abituale","Muy baja":"Molto bassa","Ligera (1–3 días)":"Leggera (1–3 giorni)","Moderada (3–5 días)":"Moderata (3–5 giorni)","Alta (6–7 días)":"Alta (6–7 giorni)","Calcular mis objetivos":"Calcola i miei obiettivi","Guía sencilla":"Guida semplice","Menú orientativo y lista de compra":"Menu indicativo e lista della spesa","Lista de compra del día":"Lista della spesa del giorno","Copiar lista de compra":"Copia lista della spesa","EVO AI COMMANDER":"EVO AI COMMANDER","VOZ DE COMANDANTE":"VOCE DEL COMANDANTE","MODO SUPERVIVENCIA":"MODALITÀ SOPRAVVIVENZA","Disciplina. Constancia. Evolución.":"Disciplina. Costanza. Evoluzione.","Escuchar mensaje":"Ascolta il messaggio","Silenciar":"Silenzia","Reto diario":"Sfida giornaliera","Reto semanal":"Sfida settimanale","Generar nuevos retos":"Genera nuove sfide","Órdenes del comandante":"Ordini del comandante","¿Qué necesitas?":"Di cosa hai bisogno?","Motivación para entrenar":"Motivazione per allenarti","Estoy cansado":"Sono stanco","Cómo progresar":"Come migliorare","Consejo de alimentación":"Consiglio alimentare","Dar orden":"Dai ordine","Registrar peso corporal":"Registra il peso corporeo","Peso de hoy (kg)":"Peso di oggi (kg)","Guardar peso":"Salva peso","Medidas corporales":"Misure corporee","Cintura (cm)":"Vita (cm)","Pecho (cm)":"Petto (cm)","Brazo (cm)":"Braccio (cm)","Muslo (cm)":"Coscia (cm)","Guardar medidas":"Salva misure","Sesiones completadas":"Sessioni completate","Historial de ejercicios":"Cronologia esercizi","Crear copia de seguridad":"Crea backup","Restaurar copia":"Ripristina backup","Borrar historial":"Cancella registri esercizi","Mi perfil":"Il mio profilo","Nombre":"Nome","Edad":"Età","Altura (cm)":"Altezza (cm)","Peso actual (kg)":"Peso attuale (kg)","Peso objetivo (kg)":"Peso obiettivo (kg)","Nivel":"Livello","Principiante":"Principiante","Intermedio":"Intermedio","Avanzado":"Avanzato","Objetivo":"Obiettivo","Ganar masa muscular":"Aumentare la massa muscolare","Definir y ganar músculo":"Definire e aumentare i muscoli","Mejorar fuerza":"Migliorare la forza","Guardar perfil":"Salva profilo","Privacidad y datos":"Privacy e dati","Desayuno":"Colazione","Comida":"Pranzo","Cena":"Cena","Media mañana":"Spuntino mattutino","Merienda":"Merenda","Pecho":"Petto","Espalda":"Schiena","Hombros":"Spalle","Bíceps":"Bicipiti","Tríceps":"Tricipiti","Máquina":"Macchina","Polea":"Cavo","Guardar ejercicio":"Salva esercizio","Totales del menú":"Totali del menu","Proteínas":"Proteine","Grasas":"Grassi","Hidratos":"Carboidrati","Energía":"Energia","Mantenimiento":"Mantenimento","Objetivo orientativo":"Obiettivo indicativo","Lista copiada.":"Lista copiata.","Aún no hay registros.":"Non ci sono ancora registrazioni.","Todavía no hay pesos registrados.":"Non ci sono ancora pesi registrati.",
"Press de pecho en máquina":"Chest press alla macchina",
"Jalón al pecho":"Lat machine",
"Remo sentado":"Rematore da seduto",
"Elevación lateral":"Alzate laterali",
"Curl de bíceps":"Curl per bicipiti",
"Extensión de tríceps":"Estensione tricipiti",
"Prensa de piernas":"Leg press",
"Curl femoral sentado":"Leg curl da seduto",
"Extensión de cuádriceps":"Leg extension",
"Gemelos en prensa":"Polpacci alla pressa",
"Crunch abdominal":"Crunch addominale",
"Press inclinado en máquina":"Chest press inclinata alla macchina",
"Remo con apoyo de pecho":"Rematore con supporto al petto",
"Jalón agarre neutro":"Lat machine presa neutra",
"Press de hombros":"Shoulder press",
"Curl de bíceps en polea":"Curl bicipiti ai cavi",
"Extensión de tríceps sobre cabeza":"Estensione tricipiti sopra la testa",
"Sentadilla hack o prensa":"Hack squat o leg press",
"Curl femoral tumbado":"Leg curl sdraiato",
"Abductores":"Abduttori",
"Gemelos sentado":"Calf raise da seduto",
"Plancha":"Plank",
"Sesión en curso":"Sessione in corso",
"Torso/pierna, con máquinas como base y sin press banca con barra. Ajusta los días a tus turnos de trabajo.":"Split parte superiore/inferiore, principalmente con macchine e senza panca con bilanciere. Adatta i giorni ai tuoi turni di lavoro.",
"Primeras 2 semanas de vuelta: 2 series por ejercicio, técnica controlada y 3–4 repeticiones en reserva. No busques récords todavía.":"Prime 2 settimane di ripresa: 2 serie per esercizio, tecnica controllata e 3–4 ripetizioni in riserva. Non cercare record per ora.",
"Cuando completes todas las series en el rango alto, con técnica limpia y al menos 2 repeticiones en reserva, prueba el incremento mínimo de la máquina en la siguiente sesión.":"Quando completi tutte le serie nella parte alta dell'intervallo con tecnica corretta e almeno 2 ripetizioni in riserva, prova il minimo aumento di peso alla sessione successiva.",
"Seleccionar":"Seleziona",
"Completa edad, altura y peso en tu perfil para calcular una estimación.":"Inserisci età, altezza e peso nel profilo per calcolare una stima.",
"Incluye una fuente de proteína en cada comida, hidratos suficientes para entrenar y frutas/verduras a diario. Ajusta las cantidades según evolución del peso, hambre y rendimiento.":"Includi una fonte proteica in ogni pasto, carboidrati sufficienti per allenarti e frutta e verdura ogni giorno. Regola le porzioni in base a peso, fame e prestazioni.",
"La calculadora de arriba estima tus calorías y macronutrientes. Usa el resultado como punto de partida y revisa tu evolución durante 2–3 semanas antes de ajustar. Esta guía es orientativa y no sustituye una valoración profesional.":"Il calcolatore stima calorie e macronutrienti. Usa il risultato come punto di partenza e controlla i progressi per 2–3 settimane prima di modificare. Questa guida è indicativa e non sostituisce un parere professionale.",
"Ejemplo práctico de un día con cantidades aproximadas. Puedes cambiar alimentos por las alternativas indicadas. Ajusta las raciones a tus objetivos y a tu hambre.":"Esempio pratico di una giornata con quantità approssimative. Puoi sostituire gli alimenti con le alternative indicate. Regola le porzioni in base ai tuoi obiettivi e alla fame.",
"Calcula tus objetivos para ver el reparto por comida.":"Calcola i tuoi obiettivi per vedere la ripartizione per pasto.",
"Alternativas: pollo ↔ pavo ↔ tofu; arroz ↔ patata ↔ pasta; yogur skyr ↔ queso fresco batido; fruta según temporada. La crema de arroz (50–60 g) puede sustituir a la avena o a parte del arroz, no hace falta añadirla además.":"Alternative: pollo ↔ tacchino ↔ tofu; riso ↔ patate ↔ pasta; yogurt skyr ↔ formaggio fresco; frutta di stagione. La crema di riso (50–60 g) può sostituire l'avena o parte del riso.",
"La voz utiliza las voces disponibles en tu dispositivo. La selección masculina depende de las voces instaladas.":"La voce usa quelle disponibili sul dispositivo. La selezione di una voce maschile dipende dalle voci installate.",
"Dificultad automática: los retos se ajustan de forma orientativa al nivel de tu perfil.":"Difficoltà automatica: le sfide si adattano indicativamente al livello del tuo profilo.",
"Asistente local de demostración. La conexión a un motor de IA real se integrará en una fase posterior.":"Assistente locale dimostrativo. Il collegamento a un vero motore IA sarà integrato in una fase successiva.",
"Registra las medidas siempre en condiciones parecidas, sin apretar la cinta.":"Registra le misure sempre in condizioni simili, senza stringere il metro.",
"Guarda un archivo de respaldo para no perder perfil, rutinas registradas, medidas, peso y retos. La restauración reemplaza los datos actuales de esta app.":"Salva un backup per proteggere profilo, allenamenti, misure, peso e sfide. Il ripristino sostituisce i dati attuali dell'app.",
"Esta versión guarda perfil, comidas e historial en este dispositivo. Todavía no hay cuentas ni sincronización en la nube.":"Questa versione salva profilo, pasti e cronologia su questo dispositivo. Account e sincronizzazione cloud non sono ancora disponibili.",
"▶ Escuchar mensaje":"▶ Ascolta il messaggio",
"■ Silenciar":"■ Silenzia",
"Fase normal: 3 series y RIR 1–3.":"Fase normale: 3 serie e RIR 1–3.",
"Has completado el rango alto con margen suficiente. Puedes probar el incremento mínimo la próxima vez.":"Hai completato il range alto con margine sufficiente. La prossima volta puoi provare il minimo aumento.",
"Mantén la carga y busca mejorar poco a poco, sin perder técnica.":"Mantieni il carico e migliora gradualmente senza perdere la tecnica.",
"Registro actualizado en esta sesión.":"Voce aggiornata in questa sessione.",
"Guardado en esta sesión.":"Salvato in questa sessione.",
"Aún no has registrado ejercicios.":"Non hai ancora registrato esercizi.",
"Aún no hay sesiones guardadas.":"Non ci sono ancora sessioni salvate.",
"Revisa la medida de":"Controlla la misura di",
"Introduce al menos una medida.":"Inserisci almeno una misura.",
"Medidas guardadas.":"Misure salvate.",
"Misión semanal cumplida":"Missione settimanale completata",
"Misión cumplida":"Missione completata",
"Pendiente de completar":"Da completare",
"Tu dispositivo no ofrece lectura de voz en este navegador.":"Il dispositivo non supporta la lettura vocale in questo browser.",
"Perfil guardado correctamente. Nutrición actualizada.":"Profilo salvato. Nutrizione aggiornata.",
"Idioma / Language":"Lingua",
"Selecciona el idioma de la aplicación":"Seleziona la lingua dell'app",
"El cambio se guarda en este dispositivo. Puedes volver al español cuando quieras.":"La scelta viene salvata su questo dispositivo. Puoi tornare allo spagnolo in qualsiasi momento."
,
"Descarga una copia cada 7 días y guárdala fuera de este dispositivo.":"Scarica una copia di backup ogni 7 giorni e conservala al di fuori di questo dispositivo.",
"Última copia descargada: ":"Ultimo backup scaricato: ",
"No se pudo guardar el estado de sincronización en este dispositivo. La app intentará sincronizar de nuevo mientras siga abierta.":"Non è stato possibile salvare lo stato di sincronizzazione su questo dispositivo. L’app riproverà finché resterà aperta.",
"No se pudo registrar la sincronización pendiente en este dispositivo.":"Non è stato possibile registrare la sincronizzazione in sospeso su questo dispositivo.",
},
"pt":{"Ejercicios del día":"Exercícios do dia","3 ejercicios":"3 exercícios","4 ejercicios":"4 exercícios","5 ejercicios":"5 exercícios","Todos":"Todos","Espera a que termine la sincronización antes de eliminar la cuenta.":"Aguarda que a sincronização termine antes de eliminar a conta.","La cuenta se ha eliminado en el servidor, pero no se pudo limpiar todo el almacenamiento local. Revisa los datos guardados de este sitio en el navegador.":"A conta foi eliminada no servidor, mas não foi possível limpar alguns dados locais. Verifica os dados guardados deste site no navegador.","Eliminar cuenta y todos mis datos":"Eliminar conta e todos os meus dados","Esta acción elimina tu cuenta de acceso y los datos asociados almacenados en GYM EVOLUTION. No elimina los archivos JSON que hayas descargado ni copias que puedan conservar los proveedores durante sus plazos técnicos o legales.":"Esta ação elimina a tua conta GYM EVOLUTION e os dados associados. Não elimina cópias JSON que tenhas descarregado nem cópias que os fornecedores possam conservar por motivos técnicos ou legais.","Solicitar eliminación definitiva":"Solicitar eliminação definitiva","Para evitar una eliminación accidental, vuelve a verificar tu contraseña y escribe exactamente ELIMINAR CUENTA.":"Para evitar uma eliminação acidental, verifica novamente a tua palavra-passe e escreve exatamente ELIMINAR CUENTA.","Contraseña actual":"Palavra-passe atual","Escribe ELIMINAR CUENTA para confirmar":"Escreve ELIMINAR CUENTA para confirmar","Confirmar eliminación definitiva":"Confirmar eliminação definitiva","Cancelar":"Cancelar","Inicia sesión con tu cuenta para solicitar la eliminación.":"Inicia sessão na tua conta para solicitar a eliminação.","Debes escribir exactamente ELIMINAR CUENTA.":"Tens de escrever exatamente ELIMINAR CUENTA.","Introduce tu contraseña actual para verificar tu identidad.":"Introduz a tua palavra-passe atual para verificar a tua identidade.","Verificando tu identidad…":"A verificar a tua identidade…","No se pudo verificar la contraseña. No se ha eliminado nada.":"Não foi possível verificar a palavra-passe. Nada foi eliminado.","Solicitando eliminación segura…":"A solicitar a eliminação segura…","El servidor no pudo completar la eliminación.":"O servidor não conseguiu concluir a eliminação.","El servidor no confirmó la eliminación.":"O servidor não confirmou a eliminação.","La cuenta se ha eliminado. Los datos locales asociados a esa cuenta se han borrado de este dispositivo.":"A conta foi eliminada. Os dados locais associados foram removidos deste dispositivo.","No se ha confirmado la eliminación. Tus datos locales se han conservado.":"A eliminação não foi confirmada. Os teus dados locais foram preservados.","Modo de pruebas":"Modo de teste","Prueba guardados, sesiones, temporizador, medidas y progreso con datos separados. Tu perfil y tu historial reales no se modifican.":"Teste gravações, sessões, temporizador, medidas e progresso com dados separados. O teu perfil e histórico reais não serão alterados.","Activar modo de pruebas":"Ativar modo de teste","Cargar ejemplo ficticio":"Carregar dados de exemplo","MODO DE PRUEBAS ACTIVO · Los datos son ficticios y están separados de tu progreso real.":"MODO DE TESTE ATIVO · Dados fictícios separados do teu progresso real.","Estás usando datos de prueba aislados. Tus datos reales siguen protegidos.":"Estás a usar dados de teste isolados. Os teus dados reais continuam protegidos.","Modo normal: estás usando tu perfil e historial reales.":"Modo normal: estás a usar o teu perfil e histórico reais.","Poner datos de prueba a cero":"Repor dados de teste a zero","Finalizar pruebas y volver a mis datos reales":"Terminar os testes e voltar aos meus dados reais","Activa primero el modo de pruebas.":"Ativa primeiro o modo de teste.","Cargar el ejemplo sustituirá solo los datos de prueba actuales. Tus datos reales no se tocarán.":"Carregar o exemplo substituirá apenas os dados de teste atuais. Os teus dados reais não serão afetados.","¿Poner a cero todos los datos de prueba? Tus datos reales no se modificarán.":"Repor todos os dados de teste a zero? Os teus dados reais não serão alterados.","¿Finalizar las pruebas y borrar los datos ficticios? Tus datos reales se conservarán.":"Terminar os testes e apagar os dados fictícios? Os teus dados reais serão mantidos.",
"Idioma":"Idioma",
"Inicio":"Início","Rutina":"Treino","Nutrición":"Nutrição","Progreso":"Progresso","Perfil":"Perfil","Tu evolución empieza aquí":"A tua evolução começa aqui","Tu misión de hoy":"A tua missão de hoje","Abrir MODO SUPERVIVENCIA":"Abrir MODO SOBREVIVÊNCIA","Plan semanal · 4 días":"Plano semanal · 4 dias","Regla de progresión":"Regra de progressão","Mi rutina":"O meu treino","Día":"Dia","Fase":"Fase","Vuelta · 2 series":"Regresso · 2 séries","Normal · 3 series":"Normal · 3 séries","Vuelta progresiva: 2 series y RIR 3–4.":"Regresso gradual: 2 séries e RIR 3–4.","Sesión de entrenamiento":"Sessão de treino","Sesión sin iniciar":"Sessão não iniciada","Iniciar sesión":"Iniciar sessão","Finalizar y guardar":"Terminar e guardar","Nutrición Evolution":"Nutrição Evolution","Configura tus comidas":"Configura as tuas refeições","Elige cuántas comidas quieres repartir durante el día. Puedes cambiarlo cuando quieras.":"Escolhe quantas refeições queres distribuir ao longo do dia. Podes alterar quando quiseres.","Comidas al día":"Refeições por dia","3 comidas":"3 refeições","4 comidas":"4 refeições","5 comidas":"5 refeições","Guardar alimentación":"Guardar plano alimentar","Calculadora de nutrición":"Calculadora de nutrição","Fórmula fisiológica":"Fórmula fisiológica","Masculina":"Masculina","Femenina":"Feminina","Actividad habitual":"Atividade habitual","Muy baja":"Muito baixa","Ligera (1–3 días)":"Ligeira (1–3 dias)","Moderada (3–5 días)":"Moderada (3–5 dias)","Alta (6–7 días)":"Alta (6–7 dias)","Calcular mis objetivos":"Calcular os meus objetivos","Guía sencilla":"Guia simples","Menú orientativo y lista de compra":"Menu orientativo e lista de compras","Lista de compra del día":"Lista de compras do dia","Copiar lista de compra":"Copiar lista de compras","EVO AI COMMANDER":"EVO AI COMMANDER","VOZ DE COMANDANTE":"VOZ DE COMANDANTE","MODO SUPERVIVENCIA":"MODO SOBREVIVÊNCIA","Disciplina. Constancia. Evolución.":"Disciplina. Consistência. Evolução.","Escuchar mensaje":"Ouvir mensagem","Silenciar":"Silenciar","Reto diario":"Desafio diário","Reto semanal":"Desafio semanal","Generar nuevos retos":"Gerar novos desafios","Órdenes del comandante":"Ordens do comandante","¿Qué necesitas?":"Do que precisas?","Motivación para entrenar":"Motivação para treinar","Estoy cansado":"Estou cansado","Cómo progresar":"Como progredir","Consejo de alimentación":"Conselho alimentar","Dar orden":"Dar ordem","Registrar peso corporal":"Registar peso corporal","Peso de hoy (kg)":"Peso de hoje (kg)","Guardar peso":"Guardar peso","Medidas corporales":"Medidas corporais","Cintura (cm)":"Cintura (cm)","Pecho (cm)":"Peito (cm)","Brazo (cm)":"Braço (cm)","Muslo (cm)":"Coxa (cm)","Guardar medidas":"Guardar medidas","Sesiones completadas":"Sessões concluídas","Historial de ejercicios":"Histórico de exercícios","Crear copia de seguridad":"Criar cópia de segurança","Restaurar copia":"Restaurar cópia","Borrar historial":"Apagar registos de exercícios","Mi perfil":"O meu perfil","Nombre":"Nome","Edad":"Idade","Altura (cm)":"Altura (cm)","Peso actual (kg)":"Peso atual (kg)","Peso objetivo (kg)":"Peso desejado (kg)","Nivel":"Nível","Principiante":"Iniciante","Intermedio":"Intermédio","Avanzado":"Avançado","Objetivo":"Objetivo","Ganar masa muscular":"Ganhar massa muscular","Definir y ganar músculo":"Definir e ganhar músculo","Mejorar fuerza":"Melhorar força","Guardar perfil":"Guardar perfil","Privacidad y datos":"Privacidade e dados","Desayuno":"Pequeno-almoço","Comida":"Almoço","Cena":"Jantar","Media mañana":"Lanche da manhã","Merienda":"Lanche","Pecho":"Peito","Espalda":"Costas","Hombros":"Ombros","Bíceps":"Bíceps","Tríceps":"Tríceps","Máquina":"Máquina","Polea":"Polia","Guardar ejercicio":"Guardar exercício","Totales del menú":"Totais do menu","Proteínas":"Proteínas","Grasas":"Gorduras","Hidratos":"Hidratos de carbono","Energía":"Energia","Mantenimiento":"Manutenção","Objetivo orientativo":"Objetivo indicativo","Lista copiada.":"Lista copiada.","Aún no hay registros.":"Ainda não existem registos.","Todavía no hay pesos registrados.":"Ainda não existem pesos registados.",
"Press de pecho en máquina":"Chest press na máquina",
"Jalón al pecho":"Puxada frontal",
"Remo sentado":"Remada sentada",
"Elevación lateral":"Elevação lateral",
"Curl de bíceps":"Rosca de bíceps",
"Extensión de tríceps":"Extensão de tríceps",
"Prensa de piernas":"Leg press",
"Curl femoral sentado":"Flexora sentada",
"Extensión de cuádriceps":"Extensora",
"Gemelos en prensa":"Gémeos na prensa",
"Crunch abdominal":"Abdominal crunch",
"Press inclinado en máquina":"Chest press inclinado na máquina",
"Remo con apoyo de pecho":"Remada com apoio no peito",
"Jalón agarre neutro":"Puxada com pega neutra",
"Press de hombros":"Desenvolvimento de ombros",
"Curl de bíceps en polea":"Rosca de bíceps na polia",
"Extensión de tríceps sobre cabeza":"Extensão de tríceps acima da cabeça",
"Sentadilla hack o prensa":"Agachamento hack ou leg press",
"Curl femoral tumbado":"Flexora deitada",
"Abductores":"Abdutores",
"Gemelos sentado":"Gémeos sentado",
"Plancha":"Prancha",
"Sesión en curso":"Sessão em curso",
"Torso/pierna, con máquinas como base y sin press banca con barra. Ajusta los días a tus turnos de trabajo.":"Divisão superior/inferior, principalmente com máquinas e sem supino com barra. Ajusta os dias aos teus turnos de trabalho.",
"Primeras 2 semanas de vuelta: 2 series por ejercicio, técnica controlada y 3–4 repeticiones en reserva. No busques récords todavía.":"Primeiras 2 semanas de regresso: 2 séries por exercício, técnica controlada e 3–4 repetições em reserva. Ainda não procures recordes.",
"Cuando completes todas las series en el rango alto, con técnica limpia y al menos 2 repeticiones en reserva, prueba el incremento mínimo de la máquina en la siguiente sesión.":"Quando completares todas as séries no limite superior com boa técnica e pelo menos 2 repetições em reserva, experimenta o menor aumento de peso na próxima sessão.",
"Seleccionar":"Selecionar",
"Completa edad, altura y peso en tu perfil para calcular una estimación.":"Introduz a tua idade, altura e peso no perfil para calcular uma estimativa.",
"Incluye una fuente de proteína en cada comida, hidratos suficientes para entrenar y frutas/verduras a diario. Ajusta las cantidades según evolución del peso, hambre y rendimiento.":"Inclui uma fonte de proteína em cada refeição, hidratos suficientes para treinar e fruta e legumes diariamente. Ajusta as quantidades conforme o peso, a fome e o desempenho.",
"La calculadora de arriba estima tus calorías y macronutrientes. Usa el resultado como punto de partida y revisa tu evolución durante 2–3 semanas antes de ajustar. Esta guía es orientativa y no sustituye una valoración profesional.":"A calculadora estima as tuas calorias e macronutrientes. Usa o resultado como ponto de partida e acompanha a evolução durante 2–3 semanas antes de ajustar. Este guia é informativo e não substitui aconselhamento profissional.",
"Ejemplo práctico de un día con cantidades aproximadas. Puedes cambiar alimentos por las alternativas indicadas. Ajusta las raciones a tus objetivos y a tu hambre.":"Exemplo prático de um dia com quantidades aproximadas. Podes trocar alimentos pelas alternativas indicadas. Ajusta as porções aos teus objetivos e à tua fome.",
"Calcula tus objetivos para ver el reparto por comida.":"Calcula os teus objetivos para ver a distribuição por refeição.",
"Alternativas: pollo ↔ pavo ↔ tofu; arroz ↔ patata ↔ pasta; yogur skyr ↔ queso fresco batido; fruta según temporada. La crema de arroz (50–60 g) puede sustituir a la avena o a parte del arroz, no hace falta añadirla además.":"Alternativas: frango ↔ peru ↔ tofu; arroz ↔ batata ↔ massa; iogurte skyr ↔ queijo fresco batido; fruta da época. O creme de arroz (50–60 g) pode substituir a aveia ou parte do arroz.",
"La voz utiliza las voces disponibles en tu dispositivo. La selección masculina depende de las voces instaladas.":"A voz utiliza as vozes disponíveis no teu dispositivo. A seleção masculina depende das vozes instaladas.",
"Dificultad automática: los retos se ajustan de forma orientativa al nivel de tu perfil.":"Dificuldade automática: os desafios são ajustados de forma indicativa ao nível do teu perfil.",
"Asistente local de demostración. La conexión a un motor de IA real se integrará en una fase posterior.":"Assistente local de demonstração. A ligação a um motor de IA real será integrada numa fase posterior.",
"Registra las medidas siempre en condiciones parecidas, sin apretar la cinta.":"Regista as medidas sempre em condições semelhantes, sem apertar a fita métrica.",
"Guarda un archivo de respaldo para no perder perfil, rutinas registradas, medidas, peso y retos. La restauración reemplaza los datos actuales de esta app.":"Guarda um ficheiro de cópia de segurança para proteger o perfil, treinos, medidas, peso e desafios. A reposição substitui os dados atuais da aplicação.",
"Esta versión guarda perfil, comidas e historial en este dispositivo. Todavía no hay cuentas ni sincronización en la nube.":"Esta versão guarda o perfil, refeições e histórico neste dispositivo. Ainda não existem contas nem sincronização na nuvem.",
"▶ Escuchar mensaje":"▶ Ouvir mensagem",
"■ Silenciar":"■ Silenciar",
"Fase normal: 3 series y RIR 1–3.":"Fase normal: 3 séries e RIR 1–3.",
"Has completado el rango alto con margen suficiente. Puedes probar el incremento mínimo la próxima vez.":"Completaste o limite superior com margem suficiente. Podes experimentar o menor aumento na próxima vez.",
"Mantén la carga y busca mejorar poco a poco, sin perder técnica.":"Mantém a carga e procura melhorar gradualmente sem perder a técnica.",
"Registro actualizado en esta sesión.":"Registo atualizado nesta sessão.",
"Guardado en esta sesión.":"Guardado nesta sessão.",
"Aún no has registrado ejercicios.":"Ainda não registaste exercícios.",
"Aún no hay sesiones guardadas.":"Ainda não existem sessões guardadas.",
"Revisa la medida de":"Verifica a medida de",
"Introduce al menos una medida.":"Introduz pelo menos uma medida.",
"Medidas guardadas.":"Medidas guardadas.",
"Misión semanal cumplida":"Missão semanal cumprida",
"Misión cumplida":"Missão cumprida",
"Pendiente de completar":"Por concluir",
"Tu dispositivo no ofrece lectura de voz en este navegador.":"O teu dispositivo não suporta leitura de voz neste navegador.",
"Perfil guardado correctamente. Nutrición actualizada.":"Perfil guardado. Nutrição atualizada.",
"Idioma / Language":"Idioma",
"Selecciona el idioma de la aplicación":"Seleciona o idioma da aplicação",
"El cambio se guarda en este dispositivo. Puedes volver al español cuando quieras.":"A tua escolha fica guardada neste dispositivo. Podes voltar ao espanhol quando quiseres."
,
"Descarga una copia cada 7 días y guárdala fuera de este dispositivo.":"Descarrega uma cópia de segurança a cada 7 dias e guarda-a fora deste dispositivo.",
"Última copia descargada: ":"Última cópia descarregada: ",
"No se pudo guardar el estado de sincronización en este dispositivo. La app intentará sincronizar de nuevo mientras siga abierta.":"Não foi possível guardar o estado de sincronização neste dispositivo. A aplicação tentará sincronizar novamente enquanto permanecer aberta.",
"No se pudo registrar la sincronización pendiente en este dispositivo.":"Não foi possível registar a sincronização pendente neste dispositivo.",
}};

const nutritionExtra={
en:{
"Estimación orientativa de energía y macronutrientes, con superávit moderado para ganar masa. No es una prescripción médica ni sustituye a un dietista-nutricionista.":"Approximate estimate of energy and macronutrients, with a moderate surplus for muscle gain. This is not a medical prescription and does not replace advice from a registered dietitian.",
"Estimación diaria · {{version}}":"Daily estimate · {{version}}","Mantenimiento:":"Maintenance:","Objetivo orientativo:":"Suggested target:","Cálculo realizado con:":"Calculated using:","Estimación orientativa. Revisa la media del peso, el hambre, la energía y el rendimiento durante 2–3 semanas.":"Approximate estimate. Review average weight, hunger, energy and performance over 2–3 weeks.",
"Objetivo diario:":"Daily target:","Cada comida muestra los valores calculados de sus propias raciones.":"Each meal shows the calculated values for its own portions.",
"Totales del menú":"Menu totals","Energía:":"Energy:","objetivo ":"target ","proteína":"protein","grasas":"fat","hidratos":"carbs","Aviso:":"Notice:","Los objetivos se salen del rango de ajuste de esta plantilla. Las cantidades mostradas son orientativas y los macros pueden desviarse; revisa el menú antes de usarlo.":"These targets are outside this template's adjustment range. Portions are estimates and macros may vary; review the menu before using it.",
"Para alcanzar estos objetivos algunas raciones pueden quedar pequeñas o grandes. Revisa las cantidades y utiliza equivalencias si lo necesitas.":"To meet these targets, some portions may be too small or too large. Review quantities and use substitutions if needed.",
"Las cantidades y macros son aproximados y pueden variar por marca y preparación.":"Quantities and macros are approximate and may vary by brand and preparation.",
"Calcula primero tus objetivos para generar un menú con cantidades adaptadas.":"Calculate your targets first to generate a menu with adjusted portions.",
"Comida 1":"Meal 1","Comida 2":"Meal 2","Comida 3":"Meal 3","Comida 4":"Meal 4","Comida 5":"Meal 5",
"Proteína whey":"Whey protein","Crema de arroz (en seco)":"Cream of rice (dry)","Plátano":"Banana","Leche entera":"Whole milk","Almendras":"Almonds","Pollo":"Chicken","Arroz (en seco)":"Rice (dry)","Verduras variadas":"Mixed vegetables","Manzana":"Apple","Aguacate":"Avocado","Aceite de oliva":"Olive oil","Atún al natural escurrido":"Drained tuna in water","Pan integral":"Wholemeal bread","Patata":"Potato"
},
fr:{
"Estimación orientativa de energía y macronutrientes, con superávit moderado para ganar masa. No es una prescripción médica ni sustituye a un dietista-nutricionista.":"Estimation indicative de l’énergie et des macronutriments, avec un léger surplus pour prendre du muscle. Ceci ne constitue pas une prescription médicale et ne remplace pas l’avis d’un diététicien-nutritionniste.",
"Estimación diaria · {{version}}":"Estimation quotidienne · {{version}}","Mantenimiento:":"Maintien :","Objetivo orientativo:":"Objectif indicatif :","Cálculo realizado con:":"Calcul effectué avec :","Estimación orientativa. Revisa la media del peso, el hambre, la energía y el rendimiento durante 2–3 semanas.":"Estimation indicative. Suivez le poids moyen, la faim, l’énergie et les performances pendant 2 à 3 semaines.",
"Objetivo diario:":"Objectif quotidien :","Cada comida muestra los valores calculados de sus propias raciones.":"Chaque repas affiche les valeurs calculées pour ses propres portions.",
"Totales del menú":"Totaux du menu","Energía:":"Énergie :","objetivo ":"objectif ","proteína":"protéines","grasas":"lipides","hidratos":"glucides","Aviso:":"Attention :","Los objetivos se salen del rango de ajuste de esta plantilla. Las cantidades mostradas son orientativas y los macros pueden desviarse; revisa el menú antes de usarlo.":"Ces objectifs dépassent la plage prévue par ce modèle. Les portions sont indicatives et les macros peuvent varier ; vérifiez le menu avant utilisation.",
"Para alcanzar estos objetivos algunas raciones pueden quedar pequeñas o grandes. Revisa las cantidades y utiliza equivalencias si lo necesitas.":"Pour atteindre ces objectifs, certaines portions peuvent être trop petites ou trop grandes. Vérifiez les quantités et utilisez des équivalences si nécessaire.",
"Las cantidades y macros son aproximados y pueden variar por marca y preparación.":"Les quantités et les macros sont approximatifs et peuvent varier selon la marque et la préparation.",
"Calcula primero tus objetivos para generar un menú con cantidades adaptadas.":"Calculez d’abord vos objectifs pour générer un menu avec des portions adaptées.",
"Comida 1":"Repas 1","Comida 2":"Repas 2","Comida 3":"Repas 3","Comida 4":"Repas 4","Comida 5":"Repas 5",
"Proteína whey":"Protéine whey","Crema de arroz (en seco)":"Crème de riz (sèche)","Plátano":"Banane","Leche entera":"Lait entier","Almendras":"Amandes","Pollo":"Poulet","Arroz (en seco)":"Riz (sec)","Verduras variadas":"Légumes variés","Manzana":"Pomme","Aguacate":"Avocat","Aceite de oliva":"Huile d’olive","Atún al natural escurrido":"Thon au naturel égoutté","Pan integral":"Pain complet","Patata":"Pomme de terre"
},
de:{
"Estimación orientativa de energía y macronutrientes, con superávit moderado para ganar masa. No es una prescripción médica ni sustituye a un dietista-nutricionista.":"Ungefähre Schätzung von Energie und Makronährstoffen mit moderatem Überschuss für Muskelaufbau. Dies ist keine medizinische Verordnung und ersetzt keine Ernährungsberatung.",
"Estimación diaria · {{version}}":"Tages-Schätzung · {{version}}","Mantenimiento:":"Erhaltungsbedarf:","Objetivo orientativo:":"Empfohlener Zielwert:","Cálculo realizado con:":"Berechnet mit:","Estimación orientativa. Revisa la media del peso, el hambre, la energía y el rendimiento durante 2–3 semanas.":"Ungefähre Schätzung. Beobachte Durchschnittsgewicht, Hunger, Energie und Leistung über 2–3 Wochen.",
"Objetivo diario:":"Tagesziel:","Cada comida muestra los valores calculados de sus propias raciones.":"Jede Mahlzeit zeigt die berechneten Werte ihrer eigenen Portionen.",
"Totales del menú":"Menü-Gesamtwerte","Energía:":"Energie:","objetivo ":"Ziel ","proteína":"Protein","grasas":"Fett","hidratos":"Kohlenhydrate","Aviso:":"Hinweis:","Los objetivos se salen del rango de ajuste de esta plantilla. Las cantidades mostradas son orientativas y los macros pueden desviarse; revisa el menú antes de usarlo.":"Diese Ziele liegen außerhalb des Anpassungsbereichs dieser Vorlage. Mengen sind Richtwerte und Makros können abweichen; prüfe den Menüplan vor der Verwendung.",
"Para alcanzar estos objetivos algunas raciones pueden quedar pequeñas o grandes. Revisa las cantidades y utiliza equivalencias si lo necesitas.":"Um diese Ziele zu erreichen, können manche Portionen zu klein oder zu groß sein. Prüfe die Mengen und nutze bei Bedarf Alternativen.",
"Las cantidades y macros son aproximados y pueden variar por marca y preparación.":"Mengen und Makros sind Näherungswerte und können je nach Marke und Zubereitung variieren.",
"Calcula primero tus objetivos para generar un menú con cantidades adaptadas.":"Berechne zuerst deine Ziele, um einen Menüplan mit angepassten Mengen zu erstellen.",
"Comida 1":"Mahlzeit 1","Comida 2":"Mahlzeit 2","Comida 3":"Mahlzeit 3","Comida 4":"Mahlzeit 4","Comida 5":"Mahlzeit 5",
"Proteína whey":"Whey-Protein","Crema de arroz (en seco)":"Reiscreme (Trockengewicht)","Plátano":"Banane","Leche entera":"Vollmilch","Almendras":"Mandeln","Pollo":"Hähnchen","Arroz (en seco)":"Reis (Trockengewicht)","Verduras variadas":"Gemischtes Gemüse","Manzana":"Apfel","Aguacate":"Avocado","Aceite de oliva":"Olivenöl","Atún al natural escurrido":"Thunfisch in Wasser, abgetropft","Pan integral":"Vollkornbrot","Patata":"Kartoffel"
},
it:{
"Estimación orientativa de energía y macronutrientes, con superávit moderado para ganar masa. No es una prescripción médica ni sustituye a un dietista-nutricionista.":"Stima indicativa di energia e macronutrienti, con un surplus moderato per aumentare la massa muscolare. Non è una prescrizione medica e non sostituisce il parere di un dietista.",
"Estimación diaria · {{version}}":"Stima giornaliera · {{version}}","Mantenimiento:":"Mantenimento:","Objetivo orientativo:":"Obiettivo consigliato:","Cálculo realizado con:":"Calcolo effettuato con:","Estimación orientativa. Revisa la media del peso, el hambre, la energía y el rendimiento durante 2–3 semanas.":"Stima indicativa. Controlla il peso medio, la fame, l’energia e le prestazioni per 2–3 settimane.",
"Objetivo diario:":"Obiettivo giornaliero:","Cada comida muestra los valores calculados de sus propias raciones.":"Ogni pasto mostra i valori calcolati per le proprie porzioni.",
"Totales del menú":"Totali del menu","Energía:":"Energia:","objetivo ":"obiettivo ","proteína":"proteine","grasas":"grassi","hidratos":"carboidrati","Aviso:":"Avviso:","Los objetivos se salen del rango de ajuste de esta plantilla. Las cantidades mostradas son orientativas y los macros pueden desviarse; revisa el menú antes de usarlo.":"Questi obiettivi sono fuori dall’intervallo previsto dal modello. Le quantità sono indicative e i macronutrienti possono variare; controlla il menu prima di usarlo.",
"Para alcanzar estos objetivos algunas raciones pueden quedar pequeñas o grandes. Revisa las cantidades y utiliza equivalencias si lo necesitas.":"Per raggiungere questi obiettivi alcune porzioni potrebbero essere troppo piccole o grandi. Controlla le quantità e usa equivalenze se necessario.",
"Las cantidades y macros son aproximados y pueden variar por marca y preparación.":"Quantità e macronutrienti sono approssimativi e possono variare in base alla marca e alla preparazione.",
"Calcula primero tus objetivos para generar un menú con cantidades adaptadas.":"Calcola prima i tuoi obiettivi per generare un menu con quantità personalizzate.",
"Comida 1":"Pasto 1","Comida 2":"Pasto 2","Comida 3":"Pasto 3","Comida 4":"Pasto 4","Comida 5":"Pasto 5",
"Proteína whey":"Proteine whey","Crema de arroz (en seco)":"Crema di riso (peso a secco)","Plátano":"Banana","Leche entera":"Latte intero","Almendras":"Mandorle","Pollo":"Pollo","Arroz (en seco)":"Riso (peso a secco)","Verduras variadas":"Verdure miste","Manzana":"Mela","Aguacate":"Avocado","Aceite de oliva":"Olio d’oliva","Atún al natural escurrido":"Tonno al naturale sgocciolato","Pan integral":"Pane integrale","Patata":"Patata"
},
pt:{
"Estimación orientativa de energía y macronutrientes, con superávit moderado para ganar masa. No es una prescripción médica ni sustituye a un dietista-nutricionista.":"Estimativa indicativa de energia e macronutrientes, com um excedente moderado para ganhar massa muscular. Não é uma prescrição médica nem substitui o aconselhamento de um nutricionista.",
"Estimación diaria · {{version}}":"Estimativa diária · {{version}}","Mantenimiento:":"Manutenção:","Objetivo orientativo:":"Objetivo sugerido:","Cálculo realizado con:":"Cálculo efetuado com:","Estimación orientativa. Revisa la media del peso, el hambre, la energía y el rendimiento durante 2–3 semanas.":"Estimativa indicativa. Acompanha o peso médio, a fome, a energia e o desempenho durante 2–3 semanas.",
"Objetivo diario:":"Objetivo diário:","Cada comida muestra los valores calculados de sus propias raciones.":"Cada refeição apresenta os valores calculados para as suas próprias porções.",
"Totales del menú":"Totais do menu","Energía:":"Energia:","objetivo ":"objetivo ","proteína":"proteína","grasas":"gorduras","hidratos":"hidratos de carbono","Aviso:":"Aviso:","Los objetivos se salen del rango de ajuste de esta plantilla. Las cantidades mostradas son orientativas y los macros pueden desviarse; revisa el menú antes de usarlo.":"Estes objetivos estão fora do intervalo de ajuste deste modelo. As quantidades são indicativas e os macronutrientes podem variar; revê o menu antes de o utilizar.",
"Para alcanzar estos objetivos algunas raciones pueden quedar pequeñas o grandes. Revisa las cantidades y utiliza equivalencias si lo necesitas.":"Para atingir estes objetivos, algumas porções podem ser pequenas ou grandes. Revê as quantidades e utiliza equivalências se necessário.",
"Las cantidades y macros son aproximados y pueden variar por marca y preparación.":"As quantidades e os macronutrientes são aproximados e podem variar conforme a marca e a preparação.",
"Calcula primero tus objetivos para generar un menú con cantidades adaptadas.":"Calcula primeiro os teus objetivos para gerar um menu com quantidades ajustadas.",
"Comida 1":"Refeição 1","Comida 2":"Refeição 2","Comida 3":"Refeição 3","Comida 4":"Refeição 4","Comida 5":"Refeição 5",
"Proteína whey":"Proteína whey","Crema de arroz (en seco)":"Creme de arroz (peso seco)","Plátano":"Banana","Leche entera":"Leite gordo","Almendras":"Amêndoas","Pollo":"Frango","Arroz (en seco)":"Arroz (peso seco)","Verduras variadas":"Legumes variados","Manzana":"Maçã","Aguacate":"Abacate","Aceite de oliva":"Azeite","Atún al natural escurrido":"Atum ao natural escorrido","Pan integral":"Pão integral","Patata":"Batata"
}};
Object.keys(nutritionExtra).forEach(k=>Object.assign(labels[k],nutritionExtra[k]));
const nutritionNotes={"en":"Macros and kcal are calculated using the app’s internal nutrition database; brands and preparation methods may vary. Rice, oats and cream of rice are weighed dry; tuna is drained; potatoes and vegetables are weighed raw. Milk is measured in ml.","fr":"Les macros et les kcal sont calculés à partir de la base nutritionnelle interne de l’application ; les marques et les modes de préparation peuvent varier. Le riz, l’avoine et la crème de riz sont pesés secs ; le thon égoutté ; les pommes de terre et les légumes crus. Le lait est mesuré en ml.","de":"Makros und kcal werden anhand der internen Nährwertdatenbank der App berechnet; Marken und Zubereitung können variieren. Reis, Haferflocken und Reiscreme werden trocken gewogen; Thunfisch abgetropft; Kartoffeln und Gemüse roh. Milch wird in ml gemessen.","it":"I macronutrienti e le kcal sono calcolati con il database nutrizionale interno dell’app; marche e preparazioni possono variare. Riso, avena e crema di riso si pesano a secco; il tonno sgocciolato; patate e verdure crude. Il latte si misura in ml.","pt":"Os macronutrientes e as kcal são calculados com a base nutricional interna da aplicação; as marcas e preparações podem variar. Arroz, aveia e creme de arroz são pesados secos; atum escorrido; batata e legumes crus. O leite é medido em ml."};
const nutritionNoteKey="Los macros y kcal se calculan con la base nutricional interna de la app; las marcas y preparaciones pueden variar. Arroz, avena y crema de arroz se pesan en seco; atún escurrido; patata y verduras en crudo. Leche en ml.";
Object.keys(nutritionNotes).forEach(k=>{labels[k][nutritionNoteKey]=nutritionNotes[k];});
Object.assign(labels.en,{
"Tu plan actual":"Your current plan",
"GRATIS ACTIVO":"FREE ACTIVE",
"Plan Gratis":"Free plan",
"Acceso permanente y sin tarjeta. Puedes seguir entrenando y registrando tu evolución.":"Permanent access, no card required. Keep training and tracking your progress.",
"Entrenamientos y rutinas básicas":"Basic workouts and routines",
"Registro de sesiones e historial básico":"Workout logging and basic history",
"Seguimiento de peso y retos básicos":"Weight tracking and basic challenges",
"Guía general y calculadora nutricional orientativa":"General guide and basic nutrition calculator",
"GYM EVOLUTION PREMIUM":"GYM EVOLUTION PREMIUM",
"BLOQUEADO TEMPORALMENTE":"TEMPORARILY LOCKED",
"7 días de prueba gratuita":"7-day free trial",
"La prueba será voluntaria: empezará solo cuando pulses «Activar prueba gratuita» después del lanzamiento.":"The trial will be optional: it will start only when you tap “Start free trial” after launch.",
"Nutrición personalizada: objetivos y macros adaptados":"Personalized nutrition: tailored goals and macros",
"Menús con cantidades y sustituciones":"Menus with portions and substitutions",
"Lista de la compra":"Shopping list",
"Estadísticas avanzadas":"Advanced statistics",
"Retos especiales y recompensas":"Special challenges and rewards",
"EVO AI personalizado cuando esté disponible":"Personalized EVO AI when available",
"Próximamente":"Coming soon",
"Las suscripciones y la prueba aún no están activas. No se realizará ningún cobro. Durante esta fase no bloquearemos herramientas que ya están disponibles; los permisos seguros se activarán después de probarlos en el servidor.":"Subscriptions and the trial are not active yet. No payment will be taken. During this phase, existing tools will remain available; secure access controls will be enabled after server-side testing."
});
Object.assign(labels.fr,{
"Tu plan actual":"Votre offre actuelle",
"GRATIS ACTIVO":"GRATUIT ACTIF",
"Plan Gratis":"Offre gratuite",
"Acceso permanente y sin tarjeta. Puedes seguir entrenando y registrando tu evolución.":"Accès permanent sans carte bancaire. Continuez à vous entraîner et à suivre vos progrès.",
"Entrenamientos y rutinas básicas":"Entraînements et programmes de base",
"Registro de sesiones e historial básico":"Enregistrement des séances et historique de base",
"Seguimiento de peso y retos básicos":"Suivi du poids et défis de base",
"Guía general y calculadora nutricional orientativa":"Guide général et calculateur nutritionnel indicatif",
"GYM EVOLUTION PREMIUM":"GYM EVOLUTION PREMIUM",
"BLOQUEADO TEMPORALMENTE":"TEMPORAIREMENT BLOQUÉ",
"7 días de prueba gratuita":"7 jours d’essai gratuit",
"La prueba será voluntaria: empezará solo cuando pulses «Activar prueba gratuita» después del lanzamiento.":"L’essai sera facultatif : il commencera uniquement lorsque vous appuierez sur « Activer l’essai gratuit » après le lancement.",
"Nutrición personalizada: objetivos y macros adaptados":"Nutrition personnalisée : objectifs et macros adaptés",
"Menús con cantidades y sustituciones":"Menus avec quantités et substitutions",
"Lista de la compra":"Liste de courses",
"Estadísticas avanzadas":"Statistiques avancées",
"Retos especiales y recompensas":"Défis spéciaux et récompenses",
"EVO AI personalizado cuando esté disponible":"EVO AI personnalisé lorsqu’il sera disponible",
"Próximamente":"Prochainement",
"Las suscripciones y la prueba aún no están activas. No se realizará ningún cobro. Durante esta fase no bloquearemos herramientas que ya están disponibles; los permisos seguros se activarán después de probarlos en el servidor.":"Les abonnements et l’essai ne sont pas encore actifs. Aucun paiement ne sera effectué. Les outils déjà disponibles resteront accessibles pendant cette phase ; les contrôles d’accès sécurisés seront activés après des tests côté serveur."
});
Object.assign(labels.de,{
"Tu plan actual":"Dein aktueller Tarif",
"GRATIS ACTIVO":"KOSTENLOS AKTIV",
"Plan Gratis":"Kostenloser Tarif",
"Acceso permanente y sin tarjeta. Puedes seguir entrenando y registrando tu evolución.":"Dauerhafter Zugang ohne Karte. Trainiere weiter und verfolge deine Fortschritte.",
"Entrenamientos y rutinas básicas":"Grundlegende Trainings und Routinen",
"Registro de sesiones e historial básico":"Trainingseinträge und grundlegender Verlauf",
"Seguimiento de peso y retos básicos":"Gewichtsverfolgung und grundlegende Herausforderungen",
"Guía general y calculadora nutricional orientativa":"Allgemeiner Leitfaden und einfacher Ernährungsrechner",
"GYM EVOLUTION PREMIUM":"GYM EVOLUTION PREMIUM",
"BLOQUEADO TEMPORALMENTE":"VORÜBERGEHEND GESPERRT",
"7 días de prueba gratuita":"7 Tage kostenlos testen",
"La prueba será voluntaria: empezará solo cuando pulses «Activar prueba gratuita» después del lanzamiento.":"Der Testzeitraum ist freiwillig und beginnt erst nach dem Start, wenn du auf „Kostenlosen Test starten“ tippst.",
"Nutrición personalizada: objetivos y macros adaptados":"Personalisierte Ernährung: angepasste Ziele und Makros",
"Menús con cantidades y sustituciones":"Menüs mit Mengen und Alternativen",
"Lista de la compra":"Einkaufsliste",
"Estadísticas avanzadas":"Erweiterte Statistiken",
"Retos especiales y recompensas":"Spezielle Herausforderungen und Belohnungen",
"EVO AI personalizado cuando esté disponible":"Personalisiertes EVO AI, sobald verfügbar",
"Próximamente":"Demnächst",
"Las suscripciones y la prueba aún no están activas. No se realizará ningún cobro. Durante esta fase no bloquearemos herramientas que ya están disponibles; los permisos seguros se activarán después de probarlos en el servidor.":"Abonnements und Testphase sind noch nicht aktiv. Es erfolgt keine Abbuchung. Bereits verfügbare Funktionen bleiben in dieser Phase zugänglich; sichere Zugriffsrechte werden nach Servertests aktiviert."
});
Object.assign(labels.it,{
"Tu plan actual":"Il tuo piano attuale",
"GRATIS ACTIVO":"GRATIS ATTIVO",
"Plan Gratis":"Piano gratuito",
"Acceso permanente y sin tarjeta. Puedes seguir entrenando y registrando tu evolución.":"Accesso permanente senza carta. Puoi continuare ad allenarti e monitorare i tuoi progressi.",
"Entrenamientos y rutinas básicas":"Allenamenti e programmi di base",
"Registro de sesiones e historial básico":"Registrazione delle sessioni e cronologia di base",
"Seguimiento de peso y retos básicos":"Monitoraggio del peso e sfide di base",
"Guía general y calculadora nutricional orientativa":"Guida generale e calcolatore nutrizionale indicativo",
"GYM EVOLUTION PREMIUM":"GYM EVOLUTION PREMIUM",
"BLOQUEADO TEMPORALMENTE":"TEMPORANEAMENTE BLOCCATO",
"7 días de prueba gratuita":"7 giorni di prova gratuita",
"La prueba será voluntaria: empezará solo cuando pulses «Activar prueba gratuita» después del lanzamiento.":"La prova sarà facoltativa: inizierà solo quando toccherai «Attiva prova gratuita» dopo il lancio.",
"Nutrición personalizada: objetivos y macros adaptados":"Nutrizione personalizzata: obiettivi e macro adattati",
"Menús con cantidades y sustituciones":"Menu con quantità e sostituzioni",
"Lista de la compra":"Lista della spesa",
"Estadísticas avanzadas":"Statistiche avanzate",
"Retos especiales y recompensas":"Sfide speciali e premi",
"EVO AI personalizado cuando esté disponible":"EVO AI personalizzato quando sarà disponibile",
"Próximamente":"Prossimamente",
"Las suscripciones y la prueba aún no están activas. No se realizará ningún cobro. Durante esta fase no bloquearemos herramientas que ya están disponibles; los permisos seguros se activarán después de probarlos en el servidor.":"Gli abbonamenti e la prova non sono ancora attivi. Non verrà effettuato alcun addebito. In questa fase gli strumenti già disponibili resteranno accessibili; i controlli sicuri saranno attivati dopo i test sul server."
});
Object.assign(labels.pt,{
"Tu plan actual":"O teu plano atual",
"GRATIS ACTIVO":"GRÁTIS ATIVO",
"Plan Gratis":"Plano gratuito",
"Acceso permanente y sin tarjeta. Puedes seguir entrenando y registrando tu evolución.":"Acesso permanente sem cartão. Continua a treinar e a acompanhar a tua evolução.",
"Entrenamientos y rutinas básicas":"Treinos e rotinas básicas",
"Registro de sesiones e historial básico":"Registo de sessões e histórico básico",
"Seguimiento de peso y retos básicos":"Acompanhamento do peso e desafios básicos",
"Guía general y calculadora nutricional orientativa":"Guia geral e calculadora nutricional indicativa",
"GYM EVOLUTION PREMIUM":"GYM EVOLUTION PREMIUM",
"BLOQUEADO TEMPORALMENTE":"TEMPORARIAMENTE BLOQUEADO",
"7 días de prueba gratuita":"7 dias de teste gratuito",
"La prueba será voluntaria: empezará solo cuando pulses «Activar prueba gratuita» después del lanzamiento.":"O teste será opcional: só começa quando tocares em «Ativar teste gratuito» após o lançamento.",
"Nutrición personalizada: objetivos y macros adaptados":"Nutrição personalizada: objetivos e macros adaptados",
"Menús con cantidades y sustituciones":"Menus com quantidades e substituições",
"Lista de la compra":"Lista de compras",
"Estadísticas avanzadas":"Estatísticas avançadas",
"Retos especiales y recompensas":"Desafios especiais e recompensas",
"EVO AI personalizado cuando esté disponible":"EVO AI personalizado quando estiver disponível",
"Próximamente":"Em breve",
"Las suscripciones y la prueba aún no están activas. No se realizará ningún cobro. Durante esta fase no bloquearemos herramientas que ya están disponibles; los permisos seguros se activarán después de probarlos en el servidor.":"As subscrições e o teste ainda não estão ativos. Não será efetuada qualquer cobrança. Nesta fase, as ferramentas já disponíveis continuarão acessíveis; os controlos seguros serão ativados depois de testados no servidor."
});
const nutritionPhrases={"en":{" g proteínas · ":" g protein · "," años · ":" years · "," · actividad ":" · activity ","proteína · ":"protein · "," grasas · ":" fat · "," hidratos. Cada comida":"carbs. Each meal"," g proteína · ":" g protein · "," g grasas · ":" g fat · "," g hidratos":" g carbs","Proteínas:":"Protein:","Proteínas: ":"Protein: ","Grasas:":"Fat:","Grasas: ":"Fat: ","Hidratos:":"Carbs:","Hidratos: ":"Carbs: ","Objetivo diario: ":"Daily target: ","Comida 1":"Meal 1","Comida 2":"Meal 2","Comida 3":"Meal 3","Comida 4":"Meal 4","Comida 5":"Meal 5"},"fr":{" g proteínas · ":" g protéines · "," años · ":" ans · "," · actividad ":" · activité ","proteína · ":"protéines · "," grasas · ":" lipides · "," hidratos. Cada comida":"glucides. Chaque repas"," g proteína · ":" g protéines · "," g grasas · ":" g lipides · "," g hidratos":" g glucides","Proteínas:":"Protéines :","Proteínas: ":"Protéines : ","Grasas:":"Lipides :","Grasas: ":"Lipides : ","Hidratos:":"Glucides :","Hidratos: ":"Glucides : ","Objetivo diario: ":"Objectif quotidien : ","Comida 1":"Repas 1","Comida 2":"Repas 2","Comida 3":"Repas 3","Comida 4":"Repas 4","Comida 5":"Repas 5"},"de":{" g proteínas · ":" g Protein · "," años · ":" Jahre · "," · actividad ":" · Aktivität ","proteína · ":"Protein · "," grasas · ":" Fett · "," hidratos. Cada comida":"Kohlenhydrate. Jede Mahlzeit"," g proteína · ":" g Protein · "," g grasas · ":" g Fett · "," g hidratos":" g Kohlenhydrate","Proteínas:":"Protein:","Proteínas: ":"Protein: ","Grasas:":"Fett:","Grasas: ":"Fett: ","Hidratos:":"Kohlenhydrate:","Hidratos: ":"Kohlenhydrate: ","Objetivo diario: ":"Tagesziel: ","Comida 1":"Mahlzeit 1","Comida 2":"Mahlzeit 2","Comida 3":"Mahlzeit 3","Comida 4":"Mahlzeit 4","Comida 5":"Mahlzeit 5"},"it":{" g proteínas · ":" g proteine · "," años · ":" anni · "," · actividad ":" · attività ","proteína · ":"proteine · "," grasas · ":" grassi · "," hidratos. Cada comida":"carboidrati. Ogni pasto"," g proteína · ":" g proteine · "," g grasas · ":" g grassi · "," g hidratos":" g carboidrati","Proteínas:":"Proteine:","Proteínas: ":"Proteine: ","Grasas:":"Grassi:","Grasas: ":"Grassi: ","Hidratos:":"Carboidrati:","Hidratos: ":"Carboidrati: ","Objetivo diario: ":"Obiettivo giornaliero: ","Comida 1":"Pasto 1","Comida 2":"Pasto 2","Comida 3":"Pasto 3","Comida 4":"Pasto 4","Comida 5":"Pasto 5"},"pt":{" g proteínas · ":" g proteína · "," años · ":" anos · "," · actividad ":" · atividade ","proteína · ":"proteína · "," grasas · ":" gorduras · "," hidratos. Cada comida":"hidratos de carbono. Cada refeição"," g proteína · ":" g proteína · "," g grasas · ":" g gorduras · "," g hidratos":" g hidratos de carbono","Proteínas:":"Proteínas:","Proteínas: ":"Proteínas: ","Grasas:":"Gorduras:","Grasas: ":"Gorduras: ","Hidratos:":"Hidratos de carbono:","Hidratos: ":"Hidratos de carbono: ","Objetivo diario: ":"Objetivo diário: ","Comida 1":"Refeição 1","Comida 2":"Refeição 2","Comida 3":"Refeição 3","Comida 4":"Refeição 4","Comida 5":"Refeição 5"}};
const nutritionFoodWords={
en:{"Plátano":"Banana","Leche entera":"Whole milk","Pollo":"Chicken","Arroz (en seco)":"Rice (dry)","Manzana":"Apple","Aguacate":"Avocado","Atún al natural escurrido":"Tuna in water, drained","Patata":"Potato","Avena":"Oats","proteínas":"protein","grasas":"fat","hidratos":"carbs","proteína":"protein"},
fr:{"Plátano":"Banane","Leche entera":"Lait entier","Pollo":"Poulet","Arroz (en seco)":"Riz (sec)","Manzana":"Pomme","Aguacate":"Avocat","Atún al natural escurrido":"Thon au naturel égoutté","Patata":"Pomme de terre","Avena":"Avoine","proteínas":"protéines","grasas":"lipides","hidratos":"glucides","proteína":"protéines"},
de:{"Plátano":"Banane","Leche entera":"Vollmilch","Pollo":"Hähnchen","Arroz (en seco)":"Reis (trocken)","Manzana":"Apfel","Aguacate":"Avocado","Atún al natural escurrido":"Thunfisch in Wasser, abgetropft","Patata":"Kartoffel","Avena":"Haferflocken","proteínas":"Protein","grasas":"Fett","hidratos":"Kohlenhydrate","proteína":"Protein"},
it:{"Plátano":"Banana","Leche entera":"Latte intero","Pollo":"Pollo","Arroz (en seco)":"Riso (secco)","Manzana":"Mela","Aguacate":"Avocado","Atún al natural escurrido":"Tonno al naturale sgocciolato","Patata":"Patata","Avena":"Avena","proteínas":"proteine","grasas":"grassi","hidratos":"carboidrati","proteína":"proteine"},
pt:{"Plátano":"Banana","Leche entera":"Leite gordo","Pollo":"Frango","Arroz (en seco)":"Arroz (seco)","Manzana":"Maçã","Aguacate":"Abacate","Atún al natural escurrido":"Atum ao natural escorrido","Patata":"Batata","Avena":"Aveia","proteínas":"proteína","grasas":"gorduras","hidratos":"hidratos de carbono","proteína":"proteína"}
};
Object.keys(nutritionFoodWords).forEach(k=>Object.assign(labels[k],nutritionFoodWords[k]));
const extraNutritionFoodWords={
en:{"Proteína whey":"Whey protein","Crema de arroz (en seco)":"Cream of rice (dry)","Verduras variadas":"Mixed vegetables","Almendras":"Almonds","Aceite de oliva":"Olive oil","Pan integral":"Wholemeal bread","Yogur tipo skyr natural":"Plain skyr yogurt","Pavo":"Turkey","Salmón":"Salmon"},
fr:{"Proteína whey":"Protéine whey","Crema de arroz (en seco)":"Crème de riz (sec)","Verduras variadas":"Légumes variés","Almendras":"Amandes","Aceite de oliva":"Huile d’olive","Pan integral":"Pain complet","Yogur tipo skyr natural":"Yaourt skyr nature","Pavo":"Dinde","Salmón":"Saumon"},
de:{"Proteína whey":"Whey-Protein","Crema de arroz (en seco)":"Reiscreme (trocken)","Verduras variadas":"Gemischtes Gemüse","Almendras":"Mandeln","Aceite de oliva":"Olivenöl","Pan integral":"Vollkornbrot","Yogur tipo skyr natural":"Natur-Skyr","Pavo":"Pute","Salmón":"Lachs"},
it:{"Proteína whey":"Proteine del siero","Crema de arroz (en seco)":"Crema di riso (secca)","Verduras variadas":"Verdure miste","Almendras":"Mandorle","Aceite de oliva":"Olio d’oliva","Pan integral":"Pane integrale","Yogur tipo skyr natural":"Yogurt skyr naturale","Pavo":"Tacchino","Salmón":"Salmone"},
pt:{"Proteína whey":"Proteína whey","Crema de arroz (en seco)":"Creme de arroz (seco)","Verduras variadas":"Legumes variados","Almendras":"Amêndoas","Aceite de oliva":"Azeite","Pan integral":"Pão integral","Yogur tipo skyr natural":"Iogurte skyr natural","Pavo":"Peru","Salmón":"Salmão"}
};
Object.keys(extraNutritionFoodWords).forEach(k=>Object.assign(labels[k],extraNutritionFoodWords[k]));

Object.assign(nutritionPhrases.en,{"años":"years","actividad":"activity","los objetivos se salen del rango de ajuste de esta plantilla. las cantidades mostradas son orientativas y los macros pueden desviarse; revisa el menú antes de usarlo.":"targets are outside this template's adjustment range. Amounts are approximate and macros may vary; review the menu before using it.","Para alcanzar estos objetivos algunas raciones pueden quedar pequeñas o grandes. Revisa las cantidades y utiliza equivalencias si lo necesitas.":"Some portions may be too small or too large to meet these targets. Review amounts and use substitutions if needed.","Mantén pulsada la lista para copiarla.":"Press and hold the list to copy it."});
Object.assign(nutritionPhrases.fr,{"años":"ans","actividad":"activité","los objetivos se salen del rango de ajuste de esta plantilla. las cantidades mostradas son orientativas y los macros pueden desviarse; revisa el menú antes de usarlo.":"les objectifs dépassent la plage d’ajustement de ce modèle. Les quantités sont indicatives et les macros peuvent varier ; vérifiez le menu avant utilisation.","Para alcanzar estos objetivos algunas raciones pueden quedar pequeñas o grandes. Revisa las cantidades y utiliza equivalencias si lo necesitas.":"Certaines portions peuvent être trop petites ou trop grandes pour atteindre ces objectifs. Vérifiez les quantités et utilisez des équivalences si nécessaire.","Mantén pulsada la lista para copiarla.":"Maintenez la liste appuyée pour la copier."});
Object.assign(nutritionPhrases.de,{"años":"Jahre","actividad":"Aktivität","los objetivos se salen del rango de ajuste de esta plantilla. las cantidades mostradas son orientativas y los macros pueden desviarse; revisa el menú antes de usarlo.":"Die Ziele liegen außerhalb des Anpassungsbereichs dieser Vorlage. Mengen sind Richtwerte und Makros können abweichen; prüfe den Menüplan vor der Verwendung.","Para alcanzar estos objetivos algunas raciones pueden quedar pequeñas o grandes. Revisa las cantidades y utiliza equivalencias si lo necesitas.":"Einige Portionen können zu klein oder zu groß sein, um diese Ziele zu erreichen. Prüfe die Mengen und nutze bei Bedarf Alternativen.","Mantén pulsada la lista para copiarla.":"Halte die Liste gedrückt, um sie zu kopieren."});
Object.assign(nutritionPhrases.it,{"años":"anni","actividad":"attività","los objetivos se salen del rango de ajuste de esta plantilla. las cantidades mostradas son orientativas y los macros pueden desviarse; revisa el menú antes de usarlo.":"Gli obiettivi sono fuori dall’intervallo di regolazione del modello. Le quantità sono indicative e i macro possono variare; controlla il menu prima di utilizzarlo.","Para alcanzar estos objetivos algunas raciones pueden quedar pequeñas o grandes. Revisa las cantidades y utiliza equivalencias si lo necesitas.":"Alcune porzioni potrebbero essere troppo piccole o grandi per raggiungere questi obiettivi. Controlla le quantità e usa equivalenze se necessario.","Mantén pulsada la lista para copiarla.":"Tieni premuto l’elenco per copiarlo."});
Object.assign(nutritionPhrases.pt,{"años":"anos","actividad":"atividade","los objetivos se salen del rango de ajuste de esta plantilla. las cantidades mostradas son orientativas y los macros pueden desviarse; revisa el menú antes de usarlo.":"Os objetivos estão fora do intervalo de ajuste deste modelo. As quantidades são indicativas e os macronutrientes podem variar; revê o menu antes de o utilizar.","Para alcanzar estos objetivos algunas raciones pueden quedar pequeñas o grandes. Revisa las cantidades y utiliza equivalencias si lo necesitas.":"Algumas porções podem ser demasiado pequenas ou grandes para atingir estes objetivos. Revê as quantidades e utiliza equivalências se necessário.","Mantén pulsada la lista para copiarla.":"Mantém a lista premida para a copiar."});

Object.keys(nutritionPhrases).forEach(k=>Object.assign(labels[k],nutritionPhrases[k]));
// Correcciones de textos de marca y nombres de comidas.
const globalUiTranslations={
 en:{"TU EVOLUCIÓN NO TIENE TECHO. · {{version}}":"YOUR EVOLUTION HAS NO LIMITS. · {{version}}","GYM EVOLUTION · Versión {{version}} · Desarrollo profesional":"GYM EVOLUTION · Version {{version}} · Professional development","Comida":"Lunch"},
 fr:{"TU EVOLUCIÓN NO TIENE TECHO. · {{version}}":"TON ÉVOLUTION N’A PAS DE LIMITES. · {{version}}","GYM EVOLUTION · Versión {{version}} · Desarrollo profesional":"GYM EVOLUTION · Version {{version}} · Développement professionnel","Comida":"Déjeuner"},
 de:{"TU EVOLUCIÓN NO TIENE TECHO. · {{version}}":"DEINE ENTWICKLUNG KENNT KEINE GRENZEN. · {{version}}","GYM EVOLUTION · Versión {{version}} · Desarrollo profesional":"GYM EVOLUTION · Version {{version}} · Professionelle Entwicklung","Comida":"Mittagessen"},
 it:{"TU EVOLUCIÓN NO TIENE TECHO. · {{version}}":"LA TUA EVOLUZIONE NON HA LIMITI. · {{version}}","GYM EVOLUTION · Versión {{version}} · Desarrollo profesional":"GYM EVOLUTION · Versione {{version}} · Sviluppo professionale","Comida":"Pranzo"},
 pt:{"TU EVOLUCIÓN NO TIENE TECHO. · {{version}}":"A TUA EVOLUÇÃO NÃO TEM LIMITES. · {{version}}","GYM EVOLUTION · Versión {{version}} · Desarrollo profesional":"GYM EVOLUTION · Versão {{version}} · Desenvolvimento profissional","Comida":"Almoço"}
};
Object.keys(globalUiTranslations).forEach(k=>Object.assign(labels[k],globalUiTranslations[k]));

/* Cobertura centralizada de textos generados por las secciones de la app. */
const sectionLabels={
en:{
"Glúteos":"Glutes","Cuádriceps":"Quadriceps","Máquina/polea":"Machine/cable","Misión semanal":"Weekly mission","Activación diaria":"Daily activation","Reto de disciplina":"Discipline challenge","Consistencia de la semana":"Weekly consistency","Formato no válido":"Invalid format","Introduce un peso válido.":"Enter a valid weight.","Primero inicia la sesión de entrenamiento.":"Start the training session first.","Ya tienes una sesión iniciada.":"You already have a session in progress.","Todavía no hay medidas registradas.":"No measurements recorded yet.","Peso guardado y nutrición actualizada.":"Weight saved and nutrition updated.","¿Reiniciar el historial de entrenamientos? Se borrarán las sesiones y los ejercicios registrados. Tu perfil, nutrición, peso, medidas y retos se conservarán.":"Delete only the exercise logs? Sessions, routines, profile, nutrition, weight, measurements and challenges will be kept.","GYM EVOLUTION: entrenamiento, nutrición, progreso y retos.":"GYM EVOLUTION: training, nutrition, progress and challenges.","Registros guardados. Busca mejoras pequeñas y constantes.":"records saved. Look for small, consistent improvements.","Marcar activación como completada":"Mark activation as complete","Misión semanal cumplida":"Weekly mission completed","Pendiente de completar":"Pending completion","Sesión guardada sin ejercicios registrados; no contará para la misión semanal.":"Session saved without logged exercises; it will not count toward the weekly mission.","¿Restaurar esta copia? Los datos actuales de GYM EVOLUTION serán sustituidos.":"Restore this backup? Current GYM EVOLUTION data will be replaced.","Planifica y completa 3 sesiones de entrenamiento o actividad física adaptada a tu recuperación.":"Plan and complete 3 training sessions or physical activities adapted to your recovery.","Orden: registra cargas y repeticiones. Sube el peso solo cuando completes el rango con técnica limpia y margen suficiente.":"Order: log your weights and reps. Increase the load only when you complete the range with clean technique and enough reps in reserve.","Comandante. Ponte en marcha. Hoy no buscamos excusas ni récords. Cumple tu misión con técnica, constancia y cabeza. Evoluciona.":"Commander. Move out. Today is not about excuses or records. Complete your mission with good technique, consistency and focus. Evolve.","Orden: reparte proteína en tus comidas, acompaña con hidratos y mantén una alimentación variada. Ajustaremos cantidades según tu evolución.":"Order: include protein in your meals, add carbohydrates and keep your diet varied. We will adjust portions according to your progress.","Orden: escucha al cuerpo. Si hay fatiga intensa, dolor o mal descanso, baja la intensidad o recupera. La disciplina también es saber descansar.":"Order: listen to your body. If you feel intense fatigue, pain or poor sleep, reduce intensity or recover. Discipline also means knowing when to rest.","Los macros y kcal se calculan con la base nutricional interna de la app; las marcas y preparaciones pueden variar. Arroz, avena y crema de arroz se pesan en seco; atún escurrido; patata y verduras en crudo. Leche en ml.":"Macros and kcal are calculated using the app's internal nutrition database; brands and preparation methods may vary. Rice, oats and cream of rice are weighed dry; tuna drained; potatoes and vegetables raw. Milk is measured in ml."
},
fr:{
"Glúteos":"Fessiers","Cuádriceps":"Quadriceps","Máquina/polea":"Machine/poulie","Misión semanal":"Mission hebdomadaire","Activación diaria":"Activation quotidienne","Reto de disciplina":"Défi de discipline","Consistencia de la semana":"Régularité de la semaine","Formato no válido":"Format invalide","Introduce un peso válido.":"Saisissez un poids valide.","Primero inicia la sesión de entrenamiento.":"Commencez d’abord la séance d’entraînement.","Ya tienes una sesión iniciada.":"Une séance est déjà en cours.","Todavía no hay medidas registradas.":"Aucune mesure enregistrée pour le moment.","Peso guardado y nutrición actualizada.":"Poids enregistré et nutrition mise à jour.","¿Reiniciar el historial de entrenamientos? Se borrarán las sesiones y los ejercicios registrados. Tu perfil, nutrición, peso, medidas y retos se conservarán.":"Supprimer uniquement les exercices enregistrés ? Les séances, les programmes, le profil, la nutrition, le poids, les mensurations et les défis seront conservés.","GYM EVOLUTION: entrenamiento, nutrición, progreso y retos.":"GYM EVOLUTION : entraînement, nutrition, progrès et défis.","Registros guardados. Busca mejoras pequeñas y constantes.":"enregistrements sauvegardés. Cherchez de petites améliorations régulières.","Marcar activación como completada":"Marquer l’activation comme terminée","Misión semanal cumplida":"Mission hebdomadaire accomplie","Pendiente de completar":"À terminer","Sesión guardada sin ejercicios registrados; no contará para la misión semanal.":"Séance enregistrée sans exercice saisi ; elle ne comptera pas pour la mission hebdomadaire.","¿Restaurar esta copia? Los datos actuales de GYM EVOLUTION serán sustituidos.":"Restaurer cette sauvegarde ? Les données actuelles de GYM EVOLUTION seront remplacées.","Planifica y completa 3 sesiones de entrenamiento o actividad física adaptada a tu recuperación.":"Planifiez et effectuez 3 séances d’entraînement ou activités physiques adaptées à votre récupération.","Orden: registra cargas y repeticiones. Sube el peso solo cuando completes el rango con técnica limpia y margen suficiente.":"Ordre : notez les charges et les répétitions. Augmentez le poids uniquement lorsque vous terminez la plage avec une technique propre et une marge suffisante.","Comandante. Ponte en marcha. Hoy no buscamos excusas ni récords. Cumple tu misión con técnica, constancia y cabeza. Evoluciona.":"Commandant. En avant. Aujourd’hui, pas d’excuses ni de records. Accomplissez votre mission avec technique, régularité et bon sens. Évoluez.","Orden: reparte proteína en tus comidas, acompaña con hidratos y mantén una alimentación variada. Ajustaremos cantidades según tu evolución.":"Ordre : répartissez les protéines dans vos repas, ajoutez des glucides et gardez une alimentation variée. Nous ajusterons les quantités selon vos progrès.","Orden: escucha al cuerpo. Si hay fatiga intensa, dolor o mal descanso, baja la intensidad o recupera. La disciplina también es saber descansar.":"Ordre : écoutez votre corps. En cas de fatigue intense, de douleur ou de mauvais sommeil, réduisez l’intensité ou récupérez. La discipline consiste aussi à savoir se reposer.","Los macros y kcal se calculan con la base nutricional interna de la app; las marcas y preparaciones pueden variar. Arroz, avena y crema de arroz se pesan en seco; atún escurrido; patata y verduras en crudo. Leche en ml.":"Les macros et les kcal sont calculés à partir de la base nutritionnelle interne de l’application ; les marques et préparations peuvent varier. Le riz, l’avoine et la crème de riz sont pesés secs ; le thon égoutté ; les pommes de terre et légumes crus. Le lait est mesuré en ml."
},
de:{
"Glúteos":"Gesäß","Cuádriceps":"Quadrizeps","Máquina/polea":"Maschine/Kabelzug","Misión semanal":"Wochenmission","Activación diaria":"Tägliche Aktivierung","Reto de disciplina":"Disziplin-Challenge","Consistencia de la semana":"Wöchentliche Beständigkeit","Formato no válido":"Ungültiges Format","Introduce un peso válido.":"Gib ein gültiges Gewicht ein.","Primero inicia la sesión de entrenamiento.":"Starte zuerst die Trainingseinheit.","Ya tienes una sesión iniciada.":"Du hast bereits eine Sitzung gestartet.","Todavía no hay medidas registradas.":"Noch keine Messwerte gespeichert.","Peso guardado y nutrición actualizada.":"Gewicht gespeichert und Ernährung aktualisiert.","¿Reiniciar el historial de entrenamientos? Se borrarán las sesiones y los ejercicios registrados. Tu perfil, nutrición, peso, medidas y retos se conservarán.":"Nur Übungsprotokolle löschen? Einheiten, Trainingspläne, Profil, Ernährung, Gewicht, Messungen und Challenges bleiben erhalten.","GYM EVOLUTION: entrenamiento, nutrición, progreso y retos.":"GYM EVOLUTION: Training, Ernährung, Fortschritt und Challenges.","Registros guardados. Busca mejoras pequeñas y constantes.":"Einträge gespeichert. Achte auf kleine, stetige Verbesserungen.","Marcar activación como completada":"Aktivierung als erledigt markieren","Misión semanal cumplida":"Wochenmission erfüllt","Pendiente de completar":"Noch offen","Sesión guardada sin ejercicios registrados; no contará para la misión semanal.":"Einheit ohne protokollierte Übungen gespeichert; sie zählt nicht für die Wochenmission.","¿Restaurar esta copia? Los datos actuales de GYM EVOLUTION serán sustituidos.":"Dieses Backup wiederherstellen? Die aktuellen GYM-EVOLUTION-Daten werden ersetzt.","Planifica y completa 3 sesiones de entrenamiento o actividad física adaptada a tu recuperación.":"Plane und absolviere 3 Trainingseinheiten oder an deine Erholung angepasste körperliche Aktivitäten.","Orden: registra cargas y repeticiones. Sube el peso solo cuando completes el rango con técnica limpia y margen suficiente.":"Anweisung: Notiere Gewichte und Wiederholungen. Erhöhe das Gewicht erst, wenn du den Bereich mit sauberer Technik und ausreichender Reserve schaffst.","Comandante. Ponte en marcha. Hoy no buscamos excusas ni récords. Cumple tu misión con técnica, constancia y cabeza. Evoluciona.":"Kommandant. Los geht’s. Heute geht es nicht um Ausreden oder Rekorde. Erfülle deine Mission mit Technik, Beständigkeit und Köpfchen. Entwickle dich weiter.","Orden: reparte proteína en tus comidas, acompaña con hidratos y mantén una alimentación variada. Ajustaremos cantidades según tu evolución.":"Anweisung: Verteile Protein auf deine Mahlzeiten, ergänze Kohlenhydrate und ernähre dich abwechslungsreich. Wir passen die Mengen an deinen Fortschritt an.","Orden: escucha al cuerpo. Si hay fatiga intensa, dolor o mal descanso, baja la intensidad o recupera. La disciplina también es saber descansar.":"Anweisung: Höre auf deinen Körper. Bei starker Müdigkeit, Schmerzen oder schlechtem Schlaf reduziere die Intensität oder erhole dich. Disziplin bedeutet auch, Pausen zu kennen.","Los macros y kcal se calculan con la base nutricional interna de la app; las marcas y preparaciones pueden variar. Arroz, avena y crema de arroz se pesan en seco; atún escurrido; patata y verduras en crudo. Leche en ml.":"Makros und kcal werden anhand der internen Nährwertdatenbank der App berechnet; Marken und Zubereitung können variieren. Reis, Haferflocken und Reiscreme werden trocken gewogen; Thunfisch abgetropft; Kartoffeln und Gemüse roh. Milch wird in ml gemessen."
},
it:{
"Glúteos":"Glutei","Cuádriceps":"Quadricipiti","Máquina/polea":"Macchina/cavo","Misión semanal":"Missione settimanale","Activación diaria":"Attivazione quotidiana","Reto de disciplina":"Sfida di disciplina","Consistencia de la semana":"Costanza settimanale","Formato no válido":"Formato non valido","Introduce un peso válido.":"Inserisci un peso valido.","Primero inicia la sesión de entrenamiento.":"Avvia prima la sessione di allenamento.","Ya tienes una sesión iniciada.":"Hai già una sessione in corso.","Todavía no hay medidas registradas.":"Non ci sono ancora misurazioni registrate.","Peso guardado y nutrición actualizada.":"Peso salvato e nutrizione aggiornata.","¿Reiniciar el historial de entrenamientos? Se borrarán las sesiones y los ejercicios registrados. Tu perfil, nutrición, peso, medidas y retos se conservarán.":"Cancellare solo i registri degli esercizi? Sessioni, programmi, profilo, nutrizione, peso, misurazioni e sfide saranno conservati.","GYM EVOLUTION: entrenamiento, nutrición, progreso y retos.":"GYM EVOLUTION: allenamento, nutrizione, progressi e sfide.","Registros guardados. Busca mejoras pequeñas y constantes.":"registrazioni salvate. Cerca piccoli miglioramenti costanti.","Marcar activación como completada":"Segna l’attivazione come completata","Misión semanal cumplida":"Missione settimanale completata","Pendiente de completar":"Da completare","Sesión guardada sin ejercicios registrados; no contará para la misión semanal.":"Sessione salvata senza esercizi registrati; non conterà per la missione settimanale.","¿Restaurar esta copia? Los datos actuales de GYM EVOLUTION serán sustituidos.":"Ripristinare questo backup? I dati attuali di GYM EVOLUTION verranno sostituiti.","Planifica y completa 3 sesiones de entrenamiento o actividad física adaptada a tu recuperación.":"Pianifica e completa 3 sessioni di allenamento o attività fisica adatte al tuo recupero.","Orden: registra cargas y repeticiones. Sube el peso solo cuando completes el rango con técnica limpia y margen suficiente.":"Ordine: registra carichi e ripetizioni. Aumenta il peso solo quando completi il range con tecnica corretta e margine sufficiente.","Comandante. Ponte en marcha. Hoy no buscamos excusas ni récords. Cumple tu misión con técnica, constancia y cabeza. Evoluciona.":"Comandante. Si parte. Oggi niente scuse né record. Completa la missione con tecnica, costanza e lucidità. Evolviti.","Orden: reparte proteína en tus comidas, acompaña con hidratos y mantén una alimentación variada. Ajustaremos cantidades según tu evolución.":"Ordine: distribuisci le proteine nei pasti, aggiungi carboidrati e mantieni un’alimentazione varia. Adatteremo le quantità in base ai tuoi progressi.","Orden: escucha al cuerpo. Si hay fatiga intensa, dolor o mal descanso, baja la intensidad o recupera. La disciplina también es saber descansar.":"Ordine: ascolta il tuo corpo. In caso di forte stanchezza, dolore o poco riposo, riduci l’intensità o recupera. La disciplina significa anche saper riposare.","Los macros y kcal se calculan con la base nutricional interna de la app; las marcas y preparaciones pueden variar. Arroz, avena y crema de arroz se pesan en seco; atún escurrido; patata y verduras en crudo. Leche en ml.":"I macro e le kcal sono calcolati con il database nutrizionale interno dell’app; marche e preparazioni possono variare. Riso, avena e crema di riso si pesano a secco; tonno sgocciolato; patate e verdure crude. Il latte si misura in ml."
},
pt:{
"Glúteos":"Glúteos","Cuádriceps":"Quadríceps","Máquina/polea":"Máquina/cabo","Misión semanal":"Missão semanal","Activación diaria":"Ativação diária","Reto de disciplina":"Desafio de disciplina","Consistencia de la semana":"Consistência da semana","Formato no válido":"Formato inválido","Introduce un peso válido.":"Introduz um peso válido.","Primero inicia la sesión de entrenamiento.":"Começa primeiro a sessão de treino.","Ya tienes una sesión iniciada.":"Já tens uma sessão iniciada.","Todavía no hay medidas registradas.":"Ainda não existem medidas registadas.","Peso guardado y nutrición actualizada.":"Peso guardado e nutrição atualizada.","¿Reiniciar el historial de entrenamientos? Se borrarán las sesiones y los ejercicios registrados. Tu perfil, nutrición, peso, medidas y retos se conservarán.":"Apagar apenas os registos de exercícios? As sessões, rotinas, perfil, nutrição, peso, medidas e desafios serão mantidos.","GYM EVOLUTION: entrenamiento, nutrición, progreso y retos.":"GYM EVOLUTION: treino, nutrição, progresso e desafios.","Registros guardados. Busca mejoras pequeñas y constantes.":"registos guardados. Procura pequenas melhorias constantes.","Marcar activación como completada":"Marcar ativação como concluída","Misión semanal cumplida":"Missão semanal cumprida","Pendiente de completar":"Por concluir","Sesión guardada sin ejercicios registrados; no contará para la misión semanal.":"Sessão guardada sem exercícios registados; não contará para a missão semanal.","¿Restaurar esta copia? Los datos actuales de GYM EVOLUTION serán sustituidos.":"Restaurar esta cópia de segurança? Os dados atuais do GYM EVOLUTION serão substituídos.","Planifica y completa 3 sesiones de entrenamiento o actividad física adaptada a tu recuperación.":"Planeia e completa 3 sessões de treino ou atividade física adaptada à tua recuperação.","Orden: registra cargas y repeticiones. Sube el peso solo cuando completes el rango con técnica limpia y margen suficiente.":"Ordem: regista cargas e repetições. Aumenta o peso apenas quando completares o intervalo com técnica correta e margem suficiente.","Comandante. Ponte en marcha. Hoy no buscamos excusas ni récords. Cumple tu misión con técnica, constancia y cabeza. Evoluciona.":"Comandante. Vamos a isso. Hoje não procuramos desculpas nem recordes. Cumpre a tua missão com técnica, consistência e cabeça. Evolui.","Orden: reparte proteína en tus comidas, acompaña con hidratos y mantén una alimentación variada. Ajustaremos cantidades según tu evolución.":"Ordem: distribui proteína pelas refeições, acompanha com hidratos e mantém uma alimentação variada. Ajustaremos as quantidades conforme a tua evolução.","Orden: escucha al cuerpo. Si hay fatiga intensa, dolor o mal descanso, baja la intensidad o recupera. La disciplina también es saber descansar.":"Ordem: ouve o teu corpo. Se sentires fadiga intensa, dor ou dormires mal, reduz a intensidade ou recupera. A disciplina também é saber descansar.","Los macros y kcal se calculan con la base nutricional interna de la app; las marcas y preparaciones pueden variar. Arroz, avena y crema de arroz se pesan en seco; atún escurrido; patata y verduras en crudo. Leche en ml.":"Os macros e as kcal são calculados com a base nutricional interna da aplicação; as marcas e preparações podem variar. Arroz, aveia e creme de arroz são pesados secos; atum escorrido; batata e legumes crus. O leite é medido em ml."
}};
Object.keys(sectionLabels).forEach(code=>Object.assign(labels[code],sectionLabels[code]));

const alertLabels={
en:{"Completa 3 sesiones de entrenamiento registradas durante la semana.":"Complete 3 logged training sessions during the week.","Copia restaurada correctamente.":"Backup restored successfully.","No se pudo restaurar el archivo. Comprueba que sea una copia de GYM EVOLUTION.":"Could not restore the file. Make sure it is a GYM EVOLUTION backup.","Orden: ponte la ropa de entrenar y empieza con el calentamiento. Solo tienes que completar el siguiente paso.":"Order: put on your workout clothes and start warming up. You only need to complete the next step."},
fr:{"Completa 3 sesiones de entrenamiento registradas durante la semana.":"Effectuez 3 séances d’entraînement enregistrées pendant la semaine.","Copia restaurada correctamente.":"Sauvegarde restaurée avec succès.","No se pudo restaurar el archivo. Comprueba que sea una copia de GYM EVOLUTION.":"Impossible de restaurer le fichier. Vérifiez qu’il s’agit d’une sauvegarde GYM EVOLUTION.","Orden: ponte la ropa de entrenar y empieza con el calentamiento. Solo tienes que completar el siguiente paso.":"Ordre : enfilez votre tenue et commencez l’échauffement. Vous n’avez qu’à accomplir l’étape suivante."},
de:{"Completa 3 sesiones de entrenamiento registradas durante la semana.":"Absolviere 3 protokollierte Trainingseinheiten während der Woche.","Copia restaurada correctamente.":"Backup erfolgreich wiederhergestellt.","No se pudo restaurar el archivo. Comprueba que sea una copia de GYM EVOLUTION.":"Datei konnte nicht wiederhergestellt werden. Prüfe, ob es ein GYM-EVOLUTION-Backup ist.","Orden: ponte la ropa de entrenar y empieza con el calentamiento. Solo tienes que completar el siguiente paso.":"Anweisung: Zieh deine Trainingskleidung an und beginne mit dem Aufwärmen. Erledige einfach den nächsten Schritt."},
it:{"Completa 3 sesiones de entrenamiento registradas durante la semana.":"Completa 3 sessioni di allenamento registrate durante la settimana.","Copia restaurada correctamente.":"Backup ripristinato correttamente.","No se pudo restaurar el archivo. Comprueba que sea una copia de GYM EVOLUTION.":"Impossibile ripristinare il file. Verifica che sia un backup di GYM EVOLUTION.","Orden: ponte la ropa de entrenar y empieza con el calentamiento. Solo tienes que completar el siguiente paso.":"Ordine: indossa l’abbigliamento da allenamento e inizia il riscaldamento. Devi solo completare il passo successivo."},
pt:{"Completa 3 sesiones de entrenamiento registradas durante la semana.":"Completa 3 sessões de treino registadas durante a semana.","Copia restaurada correctamente.":"Cópia de segurança restaurada com sucesso.","No se pudo restaurar el archivo. Comprueba que sea una copia de GYM EVOLUTION.":"Não foi possível restaurar o ficheiro. Confirma que é uma cópia de segurança do GYM EVOLUTION.","Orden: ponte la ropa de entrenar y empieza con el calentamiento. Solo tienes que completar el siguiente paso.":"Ordem: veste a roupa de treino e começa o aquecimento. Só tens de cumprir o próximo passo."}
};
Object.keys(alertLabels).forEach(code=>Object.assign(labels[code],alertLabels[code]));

const finalUiCoverage={
en:{
"Comandante, tu misión empieza hoy. No necesitas hacerlo perfecto; necesitas cumplir el siguiente paso.":"Commander, your mission starts today. You don't need to be perfect; you need to take the next step.",
"Ej. 53.0":"E.g. 53.0","Opcional":"Optional"
},
fr:{
"Comandante, tu misión empieza hoy. No necesitas hacerlo perfecto; necesitas cumplir el siguiente paso.":"Commandant, ta mission commence aujourd’hui. Tu n’as pas besoin d’être parfait : accomplis simplement l’étape suivante.",
"Ej. 53.0":"Ex. 53,0","Opcional":"Facultatif"
},
de:{
"Comandante, tu misión empieza hoy. No necesitas hacerlo perfecto; necesitas cumplir el siguiente paso.":"Kommandant, deine Mission beginnt heute. Du musst nicht perfekt sein; erledige einfach den nächsten Schritt.",
"Ej. 53.0":"Z. B. 53,0","Opcional":"Optional"
},
it:{
"Comandante, tu misión empieza hoy. No necesitas hacerlo perfecto; necesitas cumplir el siguiente paso.":"Comandante, la tua missione inizia oggi. Non devi essere perfetto: devi solo compiere il prossimo passo.",
"Ej. 53.0":"Es. 53,0","Opcional":"Facoltativo"
},
pt:{
"Comandante, tu misión empieza hoy. No necesitas hacerlo perfecto; necesitas cumplir el siguiente paso.":"Comandante, a tua missão começa hoje. Não precisas de ser perfeito; basta cumprires o próximo passo.",
"Ej. 53.0":"Ex.: 53,0","Opcional":"Opcional"
}
};
Object.keys(finalUiCoverage).forEach(code=>Object.assign(labels[code],finalUiCoverage[code]));

const dynamicText={
en:{
mealCount:n=>`Your ${n}-meal plan has been saved.`,
sessionState:d=>`Workout in progress · ${t(d)}`,
sessionSaved:(m,e)=>`Session saved: ${m} minutes and ${e} ${e==="1"?"exercise":"exercises"} logged.`,
savedRecords:n=>`${n} records saved. Look for small, consistent improvements.`,
sessionDay:d=>`This session belongs to ${t(d)}. Finish it before changing the day.`,
dailyTitle:s=>`Daily challenge · ${t(s)}`,
weeklyTitle:s=>`Weekly challenge · ${t(s)}`,
weeklyCount:n=>`${n} of 3 sessions completed`,
savedExercise:s=>`Saved in this session. ${t(s)}`,
updatedExercise:s=>`Updated in this session. ${t(s)}`
},
fr:{
mealCount:n=>`Votre répartition de ${n} repas est enregistrée.`,
sessionState:d=>`Séance en cours · ${t(d)}`,
sessionSaved:(m,e)=>`Séance enregistrée : ${m} minutes et ${e} ${e==="1"?"exercice saisi":"exercices saisis"}.`,
savedRecords:n=>`${n} enregistrements sauvegardés. Cherchez de petites améliorations régulières.`,
sessionDay:d=>`Cette séance correspond à ${t(d)}. Terminez-la avant de changer de jour.`,
dailyTitle:s=>`Défi quotidien · ${t(s)}`,
weeklyTitle:s=>`Défi hebdomadaire · ${t(s)}`,
weeklyCount:n=>`${n} sur 3 séances terminées`,
savedExercise:s=>`Enregistré dans cette séance. ${t(s)}`,
updatedExercise:s=>`Mis à jour dans cette séance. ${t(s)}`
},
de:{
mealCount:n=>`Dein Plan mit ${n} Mahlzeiten wurde gespeichert.`,
sessionState:d=>`Einheit läuft · ${t(d)}`,
sessionSaved:(m,e)=>`Einheit gespeichert: ${m} Minuten und ${e} ${e==="1"?"Übung protokolliert":"Übungen protokolliert"}.`,
savedRecords:n=>`${n} Einträge gespeichert. Achte auf kleine, stetige Verbesserungen.`,
sessionDay:d=>`Diese Einheit gehört zu ${t(d)}. Beende sie, bevor du den Tag wechselst.`,
dailyTitle:s=>`Tägliche Challenge · ${t(s)}`,
weeklyTitle:s=>`Wochen-Challenge · ${t(s)}`,
weeklyCount:n=>`${n} von 3 Einheiten abgeschlossen`,
savedExercise:s=>`In dieser Einheit gespeichert. ${t(s)}`,
updatedExercise:s=>`In dieser Einheit aktualisiert. ${t(s)}`
},
it:{
mealCount:n=>`Il tuo piano da ${n} pasti è stato salvato.`,
sessionState:d=>`Sessione in corso · ${t(d)}`,
sessionSaved:(m,e)=>`Sessione salvata: ${m} minuti e ${e} ${e==="1"?"esercizio registrato":"esercizi registrati"}.`,
savedRecords:n=>`${n} registrazioni salvate. Cerca piccoli miglioramenti costanti.`,
sessionDay:d=>`Questa sessione appartiene a ${t(d)}. Concludila prima di cambiare giorno.`,
dailyTitle:s=>`Sfida quotidiana · ${t(s)}`,
weeklyTitle:s=>`Sfida settimanale · ${t(s)}`,
weeklyCount:n=>`${n} di 3 sessioni completate`,
savedExercise:s=>`Salvato in questa sessione. ${t(s)}`,
updatedExercise:s=>`Aggiornato in questa sessione. ${t(s)}`
},
pt:{
mealCount:n=>`O teu plano de ${n} refeições foi guardado.`,
sessionState:d=>`Sessão em curso · ${t(d)}`,
sessionSaved:(m,e)=>`Sessão guardada: ${m} minutos e ${e} ${e==="1"?"exercício registado":"exercícios registados"}.`,
savedRecords:n=>`${n} registos guardados. Procura pequenas melhorias constantes.`,
sessionDay:d=>`Esta sessão pertence a ${t(d)}. Termina-a antes de mudares de dia.`,
dailyTitle:s=>`Desafio diário · ${t(s)}`,
weeklyTitle:s=>`Desafio semanal · ${t(s)}`,
weeklyCount:n=>`${n} de 3 sessões concluídas`,
savedExercise:s=>`Guardado nesta sessão. ${t(s)}`,
updatedExercise:s=>`Atualizado nesta sessão. ${t(s)}`
}
};
const sectionCommon={
en:{"series":"sets","repeticiones":"reps","segundos":"seconds","Nombre de la comida":"Meal name"},
fr:{"series":"séries","repeticiones":"répétitions","segundos":"secondes","Nombre de la comida":"Nom du repas"},
de:{"series":"Sätze","repeticiones":"Wiederholungen","segundos":"Sekunden","Nombre de la comida":"Mahlzeitenname"},
it:{"series":"serie","repeticiones":"ripetizioni","segundos":"secondi","Nombre de la comida":"Nome del pasto"},
pt:{"series":"séries","repeticiones":"repetições","segundos":"segundos","Nombre de la comida":"Nome da refeição"}
};
Object.keys(sectionCommon).forEach(code=>Object.assign(labels[code],sectionCommon[code]));
const challengeDynamicText={
en:{dailySquats:n=>`Complete ${n} controlled squats and 5 minutes of mobility.`,dailyPushups:n=>`Do ${n} adapted push-ups (knees down if needed) or an equivalent pain-free alternative, and 5 minutes of mobility.`},
fr:{dailySquats:n=>`Effectuez ${n} squats contrôlés et 5 minutes de mobilité.`,dailyPushups:n=>`Faites ${n} pompes adaptées (sur les genoux si nécessaire) ou une alternative équivalente sans douleur, puis 5 minutes de mobilité.`},
de:{dailySquats:n=>`Absolviere ${n} kontrollierte Kniebeugen und 5 Minuten Mobilität.`,dailyPushups:n=>`Mache ${n} angepasste Liegestütze (bei Bedarf auf den Knien) oder eine gleichwertige schmerzfreie Alternative sowie 5 Minuten Mobilität.`},
it:{dailySquats:n=>`Completa ${n} squat controllati e 5 minuti di mobilità.`,dailyPushups:n=>`Esegui ${n} piegamenti adattati (con le ginocchia a terra se necessario) o un’alternativa equivalente senza dolore, e 5 minuti di mobilità.`},
pt:{dailySquats:n=>`Completa ${n} agachamentos controlados e 5 minutos de mobilidade.`,dailyPushups:n=>`Faz ${n} flexões adaptadas (com os joelhos apoiados, se necessário) ou uma alternativa equivalente sem dor, e 5 minutos de mobilidade.`}
};
Object.keys(challengeDynamicText).forEach(code=>Object.assign(dynamicText[code],challengeDynamicText[code]));

function translateDynamic(source){
 const p=dynamicText[lang];if(!p)return source;let m;
 if((m=source.match(/^Tu distribución de (\d+) comidas está guardada\.$/)))return p.mealCount(m[1]);
 if((m=source.match(/^Revisa la medida de (Cintura|Pecho|Brazo|Muslo)\.$/)))return ({
  en:{Cintura:"Check the waist measurement.",Pecho:"Check the chest measurement.",Brazo:"Check the arm measurement.",Muslo:"Check the thigh measurement."},
  fr:{Cintura:"Vérifiez la mesure du tour de taille.",Pecho:"Vérifiez la mesure du tour de poitrine.",Brazo:"Vérifiez la mesure du bras.",Muslo:"Vérifiez la mesure de la cuisse."},
  de:{Cintura:"Überprüfe den Taillenumfang.",Pecho:"Überprüfe den Brustumfang.",Brazo:"Überprüfe den Armumfang.",Muslo:"Überprüfe den Oberschenkelumfang."},
  it:{Cintura:"Controlla la misura della vita.",Pecho:"Controlla la misura del torace.",Brazo:"Controlla la misura del braccio.",Muslo:"Controlla la misura della coscia."},
  pt:{Cintura:"Verifica a medida da cintura.",Pecho:"Verifica a medida do peito.",Brazo:"Verifica a medida do braço.",Muslo:"Verifica a medida da coxa."}
 })[lang][m[1]];
 if((m=source.match(/^Sesión en curso · (.+)$/)))return p.sessionState(m[1]);
 if((m=source.match(/^Completa (\d+) sentadillas controladas y 5 minutos de movilidad\.$/)))return p.dailySquats(m[1]);
 if((m=source.match(/^Haz (\d+) flexiones adaptadas \(apoyando rodillas si hace falta\) o una alternativa equivalente sin dolor, y 5 minutos de movilidad\.$/)))return p.dailyPushups(m[1]);

 if((m=source.match(/^Revisa los datos: carga entre 0 y 1000 kg, (\d+) series con valores enteros entre (\d+) y (\d+)( segundos| repeticiones), y RIR entero entre 0 y 10\.$/)))return ({
  en:`Check the data: load must be between 0 and 1000 kg, ${m[1]} sets with whole-number values between ${m[2]} and ${m[3]}${m[4]===" segundos"?" seconds":" reps"}, and RIR must be a whole number between 0 and 10.`,
  fr:`Vérifiez les données : charge entre 0 et 1000 kg, ${m[1]} séries avec des valeurs entières entre ${m[2]} et ${m[3]}${m[4]===" segundos"?" secondes":" répétitions"}, et RIR entier entre 0 et 10.`,
  de:`Prüfe die Angaben: Gewicht zwischen 0 und 1000 kg, ${m[1]} Sätze mit ganzen Zahlen zwischen ${m[2]} und ${m[3]}${m[4]===" segundos"?" Sekunden":" Wiederholungen"} und RIR als ganze Zahl zwischen 0 und 10.`,
  it:`Controlla i dati: carico tra 0 e 1000 kg, ${m[1]} serie con valori interi tra ${m[2]} e ${m[3]}${m[4]===" segundos"?" secondi":" ripetizioni"} e RIR intero tra 0 e 10.`,
  pt:`Verifica os dados: carga entre 0 e 1000 kg, ${m[1]} séries com valores inteiros entre ${m[2]} e ${m[3]}${m[4]===" segundos"?" segundos":" repetições"}, e RIR inteiro entre 0 e 10.`
 })[lang];

 if((m=source.match(/^Sesión guardada: (\d+) minutos y (\d+) ejercicio(?:s)? registrado(?:s)?\.$/)))return p.sessionSaved(m[1],m[2]);
 if((m=source.match(/^(\d+) registros guardados\. Busca mejoras pequeñas y constantes\.$/)))return p.savedRecords(m[1]);
 if((m=source.match(/^Esta sesión pertenece a (.+)\. Finalízala antes de cambiar de día\.$/)))return p.sessionDay(m[1]);
 if((m=source.match(/^Reto diario · (.+)$/)))return p.dailyTitle(m[1]);
 if((m=source.match(/^Reto semanal · (.+)$/)))return p.weeklyTitle(m[1]);
 if((m=source.match(/^(\d+) de 3 sesiones completadas$/)))return p.weeklyCount(m[1]);
 if((m=source.match(/^Guardado en esta sesión\. (.+)$/)))return p.savedExercise(m[1]);
 if((m=source.match(/^Registro actualizado en esta sesión\. (.+)$/)))return p.updatedExercise(m[1]);
 return source;
}


const workoutDayLabels={
en:{"Torso A":"Upper body A","Pierna A":"Legs A","Torso B":"Upper body B","Pierna B":"Legs B","Lunes":"Monday","Martes":"Tuesday","Jueves":"Thursday","Viernes":"Friday"},
fr:{"Torso A":"Haut du corps A","Pierna A":"Jambes A","Torso B":"Haut du corps B","Pierna B":"Jambes B","Lunes":"Lundi","Martes":"Mardi","Jueves":"Jeudi","Viernes":"Vendredi"},
de:{"Torso A":"Oberkörper A","Pierna A":"Beine A","Torso B":"Oberkörper B","Pierna B":"Beine B","Lunes":"Montag","Martes":"Dienstag","Jueves":"Donnerstag","Viernes":"Freitag"},
it:{"Torso A":"Parte superiore A","Pierna A":"Gambe A","Torso B":"Parte superiore B","Pierna B":"Gambe B","Lunes":"Lunedì","Martes":"Martedì","Jueves":"Giovedì","Viernes":"Venerdì"},
pt:{"Torso A":"Parte superior A","Pierna A":"Pernas A","Torso B":"Parte superior B","Pierna B":"Pernas B","Lunes":"Segunda-feira","Martes":"Terça-feira","Jueves":"Quinta-feira","Viernes":"Sexta-feira"}
};
Object.keys(workoutDayLabels).forEach(code=>Object.assign(labels[code],workoutDayLabels[code]));


const finalSectionCoverage={
en:{
"Cintura":"Waist",
"Brazo":"Arm",
"Muslo":"Thigh",
"Marcar como completado":"Mark as completed",
"Introduce un valor por serie, separado por comas. Ejemplo:":"Enter one value per set, separated by commas. Example:",
"Registra las medidas siempre en condiciones parecidas, sin apretar la cinta.":"Take measurements under similar conditions each time, without tightening the tape.",
"registros":"records","seg":"sec","reps":"reps"
},
fr:{
"Cintura":"Tour de taille",
"Brazo":"Bras",
"Muslo":"Cuisse",
"Marcar como completado":"Marquer comme terminé",
"Introduce un valor por serie, separado por comas. Ejemplo:":"Saisissez une valeur par série, séparée par des virgules. Exemple :",
"Registra las medidas siempre en condiciones parecidas, sin apretar la cinta.":"Prenez vos mesures dans des conditions similaires à chaque fois, sans serrer le mètre.",
"registros":"enregistrements","seg":"s","reps":"rép."
},
de:{
"Cintura":"Taille",
"Brazo":"Arm",
"Muslo":"Oberschenkel",
"Marcar como completado":"Als erledigt markieren",
"Introduce un valor por serie, separado por comas. Ejemplo:":"Gib für jeden Satz einen durch Kommas getrennten Wert ein. Beispiel:",
"Registra las medidas siempre en condiciones parecidas, sin apretar la cinta.":"Miss immer unter ähnlichen Bedingungen und ziehe das Maßband nicht fest.",
"registros":"Einträge","seg":"Sek.","reps":"Wdh."
},
it:{
"Cintura":"Vita",
"Brazo":"Braccio",
"Muslo":"Coscia",
"Marcar como completado":"Segna come completato",
"Introduce un valor por serie, separado por comas. Ejemplo:":"Inserisci un valore per serie, separato da virgole. Esempio:",
"Registra las medidas siempre en condiciones parecidas, sin apretar la cinta.":"Prendi le misure sempre in condizioni simili, senza stringere il metro.",
"registros":"registrazioni","seg":"sec","reps":"rip."
},
pt:{
"Cintura":"Cintura",
"Brazo":"Braço",
"Muslo":"Coxa",
"Marcar como completado":"Marcar como concluído",
"Introduce un valor por serie, separado por comas. Ejemplo:":"Introduz um valor por série, separado por vírgulas. Exemplo:",
"Registra las medidas siempre en condiciones parecidas, sin apretar la cinta.":"Regista as medidas sempre em condições semelhantes, sem apertar a fita métrica.",
"registros":"registos","seg":"seg.","reps":"rep."
}
};
Object.keys(finalSectionCoverage).forEach(code=>Object.assign(labels[code],finalSectionCoverage[code]));

const nutritionFallbackCoverage={
fr:{
"La lista de compra aparecerá después de calcular tus objetivos.":"La liste de courses apparaîtra après le calcul de vos objectifs.",
"Reparto real del menú por comida":"Répartition réelle du menu par repas",
"La estimación guardada necesita actualizarse. Comprueba tu perfil y los ajustes de nutrición.":"L’estimation enregistrée doit être mise à jour. Vérifiez votre profil et les paramètres nutritionnels.",
"Completa edad, altura y peso en Mi perfil y selecciona la fórmula fisiológica para calcular una estimación.":"Renseignez l’âge, la taille et le poids dans Mon profil et sélectionnez la formule physiologique pour obtenir une estimation.",
"No se ha podido calcular. Revisa edad, altura y peso en Mi perfil; deben ser valores válidos.":"Impossible d’effectuer le calcul. Vérifiez l’âge, la taille et le poids dans Mon profil ; les valeurs doivent être valides."
},
de:{
"La lista de compra aparecerá después de calcular tus objetivos.":"Die Einkaufsliste wird angezeigt, sobald du deine Ziele berechnet hast.",
"Reparto real del menú por comida":"Tatsächliche Menüaufteilung pro Mahlzeit",
"La estimación guardada necesita actualizarse. Comprueba tu perfil y los ajustes de nutrición.":"Die gespeicherte Schätzung muss aktualisiert werden. Prüfe dein Profil und die Ernährungseinstellungen.",
"Completa edad, altura y peso en Mi perfil y selecciona la fórmula fisiológica para calcular una estimación.":"Gib Alter, Größe und Gewicht in Mein Profil ein und wähle die physiologische Formel, um eine Schätzung zu berechnen.",
"No se ha podido calcular. Revisa edad, altura y peso en Mi perfil; deben ser valores válidos.":"Die Berechnung war nicht möglich. Prüfe Alter, Größe und Gewicht in Mein Profil; alle Werte müssen gültig sein."
},
it:{
"La lista de compra aparecerá después de calcular tus objetivos.":"La lista della spesa apparirà dopo aver calcolato i tuoi obiettivi.",
"Reparto real del menú por comida":"Ripartizione effettiva del menu per pasto",
"La estimación guardada necesita actualizarse. Comprueba tu perfil y los ajustes de nutrición.":"La stima salvata deve essere aggiornata. Controlla il profilo e le impostazioni nutrizionali.",
"Completa edad, altura y peso en Mi perfil y selecciona la fórmula fisiológica para calcular una estimación.":"Inserisci età, altezza e peso in Il mio profilo e seleziona la formula fisiologica per calcolare una stima.",
"No se ha podido calcular. Revisa edad, altura y peso en Mi perfil; deben ser valores válidos.":"Impossibile eseguire il calcolo. Controlla età, altezza e peso in Il mio profilo: i valori devono essere validi."
},
pt:{
"La lista de compra aparecerá después de calcular tus objetivos.":"A lista de compras aparecerá depois de calculares os teus objetivos.",
"Reparto real del menú por comida":"Distribuição real do menu por refeição",
"La estimación guardada necesita actualizarse. Comprueba tu perfil y los ajustes de nutrición.":"A estimativa guardada precisa de ser atualizada. Verifica o teu perfil e as definições de nutrição.",
"Completa edad, altura y peso en Mi perfil y selecciona la fórmula fisiológica para calcular una estimación.":"Introduz a idade, a altura e o peso em O meu perfil e seleciona a fórmula fisiológica para calcular uma estimativa.",
"No se ha podido calcular. Revisa edad, altura y peso en Mi perfil; deben ser valores válidos.":"Não foi possível calcular. Verifica a idade, a altura e o peso em O meu perfil; os valores têm de ser válidos."
}
};
Object.keys(nutritionFallbackCoverage).forEach(code=>Object.assign(labels[code],nutritionFallbackCoverage[code]));

const practicalPortionCoverage={
 en:{"Se priorizan raciones mínimas prácticas; por eso los macronutrientes pueden diferir del objetivo. Las calorías se reajustan para mantenerse cerca del objetivo diario.":"Practical minimum portions are prioritised, so macros may differ from the target. Calories are adjusted to stay close to the daily target."},
 fr:{"Se priorizan raciones mínimas prácticas; por eso los macronutrientes pueden diferir del objetivo. Las calorías se reajustan para mantenerse cerca del objetivo diario.":"Les portions minimales pratiques sont privilégiées ; les macronutriments peuvent donc différer de l’objectif. Les calories sont ajustées pour rester proches de l’objectif quotidien."},
 de:{"Se priorizan raciones mínimas prácticas; por eso los macronutrientes pueden diferir del objetivo. Las calorías se reajustan para mantenerse cerca del objetivo diario.":"Praktische Mindestportionen haben Vorrang; daher können die Makros vom Ziel abweichen. Die Kalorien werden angepasst, damit sie nahe am Tagesziel bleiben."},
 it:{"Se priorizan raciones mínimas prácticas; por eso los macronutrientes pueden diferir del objetivo. Las calorías se reajustan para mantenerse cerca del objetivo diario.":"Si privilegiano porzioni minime pratiche, quindi i macronutrienti possono differire dall’obiettivo. Le calorie vengono regolate per restare vicine all’obiettivo giornaliero."},
 pt:{"Se priorizan raciones mínimas prácticas; por eso los macronutrientes pueden diferir del objetivo. Las calorías se reajustan para mantenerse cerca del objetivo diario.":"São priorizadas porções mínimas práticas; por isso, os macronutrientes podem diferir do objetivo. As calorias são ajustadas para se manterem próximas do objetivo diário."}
};
Object.keys(practicalPortionCoverage).forEach(code=>Object.assign(labels[code],practicalPortionCoverage[code]));

const nutritionDisplayCoverage={
 en:{
  "Calcula tus objetivos para ver el reparto por comida.":"Calculate your targets to see the meal breakdown.",
  "La lista de compra aparecerá después de calcular tus objetivos.":"Your shopping list will appear after you calculate your targets.",
  "No hay alimentos en la lista de compra.":"There are no items in the shopping list."
 },
 fr:{
  "Calcula tus objetivos para ver el reparto por comida.":"Calculez vos objectifs pour afficher la répartition par repas.",
  "La lista de compra aparecerá después de calcular tus objetivos.":"Votre liste de courses apparaîtra après le calcul de vos objectifs.",
  "No hay alimentos en la lista de compra.":"La liste de courses ne contient aucun article."
 },
 de:{
  "Calcula tus objetivos para ver el reparto por comida.":"Berechne deine Ziele, um die Aufteilung nach Mahlzeiten zu sehen.",
  "La lista de compra aparecerá después de calcular tus objetivos.":"Deine Einkaufsliste erscheint, nachdem du deine Ziele berechnet hast.",
  "No hay alimentos en la lista de compra.":"Die Einkaufsliste enthält keine Artikel."
 },
 it:{
  "Calcula tus objetivos para ver el reparto por comida.":"Calcola i tuoi obiettivi per visualizzare la ripartizione per pasto.",
  "La lista de compra aparecerá después de calcular tus objetivos.":"La lista della spesa apparirà dopo aver calcolato i tuoi obiettivi.",
  "No hay alimentos en la lista de compra.":"La lista della spesa non contiene articoli."
 },
 pt:{
  "Calcula tus objetivos para ver el reparto por comida.":"Calcula os teus objetivos para veres a distribuição por refeição.",
  "La lista de compra aparecerá después de calcular tus objetivos.":"A tua lista de compras aparecerá depois de calculares os teus objetivos.",
  "No hay alimentos en la lista de compra.":"A lista de compras não contém artigos."
 }
};
Object.keys(nutritionDisplayCoverage).forEach(code=>Object.assign(labels[code],nutritionDisplayCoverage[code]));

const nutritionSwapCoverage={
  "en": {
    "Cambiar alimento": "Change food",
    "Elige una sustitución en los selectores de cada comida para actualizar automáticamente las cantidades, los macros y la lista de compra. Las cantidades son orientativas.": "Choose a replacement in each meal selector to automatically update quantities, macros and the shopping list. Amounts are estimates.",
    "Pollo": "Chicken",
    "Pavo": "Turkey",
    "Tofu": "Tofu",
    "Arroz (en seco)": "Rice (dry)",
    "Patata": "Potato",
    "Pasta (en seco)": "Pasta (dry)",
    "Yogur tipo skyr natural": "Plain skyr yogurt",
    "Queso fresco batido": "Quark",
    "Manzana": "Apple",
    "Plátano": "Banana",
    "Pera": "Pear",
    "Avena": "Oats",
    "Crema de arroz (en seco)": "Cream of rice (dry)"
  },
  "fr": {
    "Cambiar alimento": "Changer l’aliment",
    "Elige una sustitución en los selectores de cada comida para actualizar automáticamente las cantidades, los macros y la lista de compra. Las cantidades son orientativas.": "Choisissez un remplacement dans chaque repas pour mettre automatiquement à jour les quantités, les macros et la liste de courses. Les quantités sont indicatives.",
    "Pollo": "Poulet",
    "Pavo": "Dinde",
    "Tofu": "Tofu",
    "Arroz (en seco)": "Riz (sec)",
    "Patata": "Pomme de terre",
    "Pasta (en seco)": "Pâtes (sèches)",
    "Yogur tipo skyr natural": "Yaourt skyr nature",
    "Queso fresco batido": "Fromage blanc",
    "Manzana": "Pomme",
    "Plátano": "Banane",
    "Pera": "Poire",
    "Avena": "Flocons d’avoine",
    "Crema de arroz (en seco)": "Crème de riz (sèche)"
  },
  "de": {
    "Cambiar alimento": "Lebensmittel ändern",
    "Elige una sustitución en los selectores de cada comida para actualizar automáticamente las cantidades, los macros y la lista de compra. Las cantidades son orientativas.": "Wähle in den Mahlzeiten eine Alternative aus, um Mengen, Makros und Einkaufsliste automatisch zu aktualisieren. Die Mengen sind Richtwerte.",
    "Pollo": "Hähnchen",
    "Pavo": "Pute",
    "Tofu": "Tofu",
    "Arroz (en seco)": "Reis (trocken)",
    "Patata": "Kartoffel",
    "Pasta (en seco)": "Nudeln (trocken)",
    "Yogur tipo skyr natural": "Natur-Skyr",
    "Queso fresco batido": "Magerquark",
    "Manzana": "Apfel",
    "Plátano": "Banane",
    "Pera": "Birne",
    "Avena": "Haferflocken",
    "Crema de arroz (en seco)": "Reiscreme (trocken)"
  },
  "it": {
    "Cambiar alimento": "Cambia alimento",
    "Elige una sustitución en los selectores de cada comida para actualizar automáticamente las cantidades, los macros y la lista de compra. Las cantidades son orientativas.": "Scegli una sostituzione nei selettori dei pasti per aggiornare automaticamente quantità, macro e lista della spesa. Le quantità sono indicative.",
    "Pollo": "Pollo",
    "Pavo": "Tacchino",
    "Tofu": "Tofu",
    "Arroz (en seco)": "Riso (secco)",
    "Patata": "Patata",
    "Pasta (en seco)": "Pasta (secca)",
    "Yogur tipo skyr natural": "Yogurt skyr naturale",
    "Queso fresco batido": "Quark",
    "Manzana": "Mela",
    "Plátano": "Banana",
    "Pera": "Pera",
    "Avena": "Avena",
    "Crema de arroz (en seco)": "Crema di riso (secca)"
  },
  "pt": {
    "Cambiar alimento": "Trocar alimento",
    "Elige una sustitución en los selectores de cada comida para actualizar automáticamente las cantidades, los macros y la lista de compra. Las cantidades son orientativas.": "Escolhe uma substituição nos seletores das refeições para atualizar automaticamente as quantidades, os macros e a lista de compras. As quantidades são indicativas.",
    "Pollo": "Frango",
    "Pavo": "Peru",
    "Tofu": "Tofu",
    "Arroz (en seco)": "Arroz (seco)",
    "Patata": "Batata",
    "Pasta (en seco)": "Massa (seca)",
    "Yogur tipo skyr natural": "Iogurte skyr natural",
    "Queso fresco batido": "Queijo quark",
    "Manzana": "Maçã",
    "Plátano": "Banana",
    "Pera": "Pera",
    "Avena": "Aveia",
    "Crema de arroz (en seco)": "Creme de arroz (seco)"
  }
};
Object.keys(nutritionSwapCoverage).forEach(code=>Object.assign(labels[code],nutritionSwapCoverage[code]));

const exerciseClearButtonCoverage = {
 en: {"Borrar registros de ejercicios":"Delete exercise records"},
 fr: {"Borrar registros de ejercicios":"Supprimer les enregistrements d’exercices"},
 de: {"Borrar registros de ejercicios":"Trainingsaufzeichnungen löschen"},
 it: {"Borrar registros de ejercicios":"Elimina i registri degli esercizi"},
 pt: {"Borrar registros de ejercicios":"Apagar registos de exercícios"}
};
Object.keys(exerciseClearButtonCoverage).forEach(code=>Object.assign(labels[code],exerciseClearButtonCoverage[code]));


const workoutFrenchCoverage = {
 en: {
  "Pectorales":"Chest","Espalda":"Back","Hombros":"Shoulders","Bíceps":"Biceps","Tríceps":"Triceps",
  "Máquina":"Machine","Polea":"Cable","Máquina/polea":"Machine/cable",
  "RIR final · objetivo 3–4":"Final RIR · target 3–4"
 },
 fr: {
  "Carga kg (0 si peso corporal)":"Charge (kg, 0 si poids du corps)",
  "Reps por serie":"Répétitions par série",
  "Pectorales":"Pectoraux","Espalda":"Dos","Hombros":"Épaules","Bíceps":"Biceps","Tríceps":"Triceps",
  "Máquina":"Machine","Polea":"Poulie","Máquina/polea":"Machine/poulie",
  "RIR final · objetivo 3–4":"RIR final · objectif 3–4"
 },
 de: {
  "Carga kg (0 si peso corporal)":"Gewicht (kg, 0 bei Körpergewicht)",
  "Reps por serie":"Wiederholungen pro Satz",
  "Pectorales":"Brust","Espalda":"Rücken","Hombros":"Schultern","Bíceps":"Bizeps","Tríceps":"Trizeps",
  "Máquina":"Maschine","Polea":"Kabelzug","Máquina/polea":"Maschine/Kabelzug",
  "RIR final · objetivo 3–4":"Letztes RIR · Ziel 3–4"
 },
 it: {
  "Carga kg (0 si peso corporal)":"Carico (kg, 0 se a corpo libero)",
  "Reps por serie":"Ripetizioni per serie",
  "Pectorales":"Petto","Espalda":"Schiena","Hombros":"Spalle","Bíceps":"Bicipiti","Tríceps":"Tricipiti",
  "Máquina":"Macchina","Polea":"Cavo","Máquina/polea":"Macchina/cavo",
  "RIR final · objetivo 3–4":"RIR finale · obiettivo 3–4"
 },
 pt: {
  "Carga kg (0 si peso corporal)":"Carga (kg, 0 se for peso corporal)",
  "Reps por serie":"Repetições por série",
  "Pectorales":"Peitorais","Espalda":"Costas","Hombros":"Ombros","Bíceps":"Bíceps","Tríceps":"Tríceps",
  "Máquina":"Máquina","Polea":"Polia","Máquina/polea":"Máquina/polia",
  "RIR final · objetivo 3–4":"RIR final · objetivo 3–4"
 }
};
Object.keys(workoutFrenchCoverage).forEach(code=>Object.assign(labels[code],workoutFrenchCoverage[code]));

const italianHomeCoverage = {
 it: {
  "Peso actual":"Peso attuale",
  "Marcar activación como completada":"Segna l'attivazione come completata",
  "Pendiente de completar":"Ancora da completare"
 }
};
Object.keys(italianHomeCoverage).forEach(code=>Object.assign(labels[code],italianHomeCoverage[code]));

const portugueseHomeCoverage = {
 pt: {
  "Peso actual":"Peso atual",
  "Marcar activación como completada":"Marca a ativação como concluída",
  "Pendiente de completar":"Ainda por concluir"
 }
};
Object.keys(portugueseHomeCoverage).forEach(code=>Object.assign(labels[code],portugueseHomeCoverage[code]));


// Cobertura final: grupos musculares, ejercicios de pierna y mensajes de estado.
const finalAuditCoverage = {
 fr: {
  "Peso actual":"Poids actuel",
  "Cuádriceps/glúteo":"Quadriceps/fessiers",
  "Isquios":"Ischio-jambiers",
  "Gemelos":"Mollets",
  "Abdomen":"Abdominaux",
  "Peso corporal":"Poids du corps",
  "Segundos por serie":"Secondes par série",
  "RIR final":"RIR final",
  "Marcar activación como completada":"Marquer l’activation comme terminée",
  "Sesión guardada sin ejercicios registrados; no contará para la misión semanal.":"Séance enregistrée sans exercice ; elle ne comptera pas pour le défi hebdomadaire.",
  "Revisa edad, altura y peso en Mi perfil":"Vérifiez l’âge, la taille et le poids dans Mon profil",
  "Revisa las cantidades y utiliza equivalencias si lo necesitas.":"Vérifiez les quantités et utilisez des équivalences si nécessaire.",
  "Las cantidades mostradas son orientativas y los macros pueden desviarse; revisa el menú antes de usarlo.":"Les quantités sont indicatives et les macros peuvent varier ; vérifiez le menu avant de l’utiliser."
 },
 de: {
  "Cuádriceps/glúteo":"Quadrizeps/Gesäß",
  "Isquios":"Beinbeuger",
  "Gemelos":"Waden",
  "Abdomen":"Bauch",
  "Peso corporal":"Körpergewicht",
  "Segundos por serie":"Sekunden pro Satz",
  "RIR final":"RIR am Satzende",
  "Marcar activación como completada":"Aktivierung als erledigt markieren",
  "Sesión guardada sin ejercicios registrados; no contará para la misión semanal.":"Trainingseinheit ohne gespeicherte Übungen gespeichert; sie zählt nicht für die Wochenmission.",
  "Revisa edad, altura y peso en Mi perfil":"Prüfe Alter, Größe und Gewicht in Mein Profil",
  "Revisa las cantidades y utiliza equivalencias si lo necesitas.":"Prüfe die Mengen und nutze bei Bedarf entsprechende Alternativen.",
  "Las cantidades mostradas son orientativas y los macros pueden desviarse; revisa el menú antes de usarlo.":"Die Mengen sind Richtwerte und die Makros können abweichen; prüfe den Speiseplan vor der Verwendung."
 },
 it: {
  "Cuádriceps/glúteo":"Quadricipiti/glutei",
  "Isquios":"Femorali",
  "Gemelos":"Polpacci",
  "Abdomen":"Addome",
  "Peso corporal":"Peso corporeo",
  "Segundos por serie":"Secondi per serie",
  "RIR final":"RIR finale",
  "Sesión guardada sin ejercicios registrados; no contará para la misión semanal.":"Sessione salvata senza esercizi registrati; non conterà per la missione settimanale.",
  "Revisa edad, altura y peso en Mi perfil":"Controlla età, altezza e peso in Il mio profilo",
  "Revisa las cantidades y utiliza equivalencias si lo necesitas.":"Controlla le quantità e usa equivalenze se necessario.",
  "Las cantidades mostradas son orientativas y los macros pueden desviarse; revisa el menú antes de usarlo.":"Le quantità sono indicative e i macro possono variare; controlla il menu prima di utilizzarlo."
 },
 pt: {
  "Cuádriceps/glúteo":"Quadríceps/glúteos",
  "Isquios":"Isquiotibiais",
  "Gemelos":"Gémeos",
  "Abdomen":"Abdómen",
  "Peso corporal":"Peso corporal",
  "Segundos por serie":"Segundos por série",
  "RIR final":"RIR final",
  "Sesión guardada sin ejercicios registrados; no contará para la misión semanal.":"Sessão guardada sem exercícios registados; não contará para o desafio semanal.",
  "Revisa edad, altura y peso en Mi perfil":"Verifica a idade, a altura e o peso no Meu perfil",
  "Revisa las cantidades y utiliza equivalencias si lo necesitas.":"Verifica as quantidades e utiliza equivalências, se necessário.",
  "Las cantidades mostradas son orientativas y los macros pueden desviarse; revisa el menú antes de usarlo.":"As quantidades são indicativas e os macros podem variar; verifica o menu antes de o utilizar."
 }
};
Object.keys(finalAuditCoverage).forEach(code=>Object.assign(labels[code],finalAuditCoverage[code]));



const frenchHomeLiteralCoverage = {
 fr: {
  "Mark activation as complete":"Marquer l’activation comme terminée",
  "Pending completion":"En attente de réalisation"
 }
};
Object.keys(frenchHomeLiteralCoverage).forEach(code=>Object.assign(labels[code],frenchHomeLiteralCoverage[code]));

Object.assign(labels.en,{"Es una estimación basada en tu sensación; la app no puede medirlo directamente.":"This is an estimate based on how you feel; the app cannot measure it directly."});
Object.assign(labels.fr,{"Es una estimación basada en tu sensación; la app no puede medirlo directamente.":"Il s'agit d'une estimation basée sur tes sensations ; l'application ne peut pas la mesurer directement."});
Object.assign(labels.de,{"Es una estimación basada en tu sensación; la app no puede medirlo directamente.":"Dies ist eine Schätzung anhand deines Empfindens; die App kann es nicht direkt messen."});
Object.assign(labels.it,{"Es una estimación basada en tu sensación; la app no puede medirlo directamente.":"È una stima basata sulle tue sensazioni; l'app non può misurarla direttamente."});
Object.assign(labels.pt,{"Es una estimación basada en tu sensación; la app no puede medirlo directamente.":"É uma estimativa baseada na tua perceção; a aplicação não consegue medi-la diretamente."});
Object.assign(labels.en,{"Cuenta y sincronización en la nube":"Account and cloud sync","Registra una cuenta para conservar tus datos y recuperarlos en otro dispositivo. El modo de pruebas nunca se sincroniza.":"Create an account to keep your data and restore it on another device. Test mode is never synced.","La conexión segura con Supabase está preparada, pero falta añadir la clave pública del proyecto para activar las cuentas.":"Supabase is prepared, but the project's public key must be added to enable accounts.","Correo electrónico":"Email address","Contraseña (mínimo 8 caracteres)":"Password (at least 8 characters)","Crear cuenta":"Create account","Iniciar sesión":"Sign in","Guardar los datos de este móvil en la nube":"Save this device's data to the cloud","Recuperar los datos de la nube en este móvil":"Restore cloud data to this device","Cerrar sesión":"Sign out","Sin conexión a una cuenta.":"Not signed in.","Falta configurar la clave pública de Supabase.":"The Supabase public key is not configured.","Copia guardada en la nube. Los cambios futuros se sincronizarán automáticamente.":"Cloud copy saved. Future changes will sync automatically.","Datos recuperados de la nube correctamente.":"Cloud data restored successfully."});
Object.assign(labels.fr,{"Cuenta y sincronización en la nube":"Compte et synchronisation cloud","Registra una cuenta para conservar tus datos y recuperarlos en otro dispositivo. El modo de pruebas nunca se sincroniza.":"Créez un compte pour conserver vos données et les récupérer sur un autre appareil. Le mode test n'est jamais synchronisé.","La conexión segura con Supabase está preparada, pero falta añadir la clave pública del proyecto para activar las cuentas.":"Supabase est prêt, mais la clé publique du projet doit être ajoutée pour activer les comptes.","Correo electrónico":"Adresse e-mail","Contraseña (mínimo 8 caracteres)":"Mot de passe (8 caractères minimum)","Crear cuenta":"Créer un compte","Iniciar sesión":"Se connecter","Guardar los datos de este móvil en la nube":"Enregistrer les données de ce mobile dans le cloud","Recuperar los datos de la nube en este móvil":"Récupérer les données du cloud sur ce mobile","Cerrar sesión":"Se déconnecter","Sin conexión a una cuenta.":"Aucun compte connecté.","Falta configurar la clave pública de Supabase.":"La clé publique Supabase n'est pas configurée.","Copia guardada en la nube. Los cambios futuros se sincronizarán automáticamente.":"Copie enregistrée dans le cloud. Les prochaines modifications seront synchronisées automatiquement.","Datos recuperados de la nube correctamente.":"Données récupérées du cloud avec succès."});
Object.assign(labels.de,{"Cuenta y sincronización en la nube":"Konto und Cloud-Synchronisierung","Registra una cuenta para conservar tus datos y recuperarlos en otro dispositivo. El modo de pruebas nunca se sincroniza.":"Erstelle ein Konto, um deine Daten zu sichern und auf einem anderen Gerät wiederherzustellen. Testdaten werden nie synchronisiert.","La conexión segura con Supabase está preparada, pero falta añadir la clave pública del proyecto para activar las cuentas.":"Supabase ist vorbereitet. Zum Aktivieren der Konten muss noch der öffentliche Projektschlüssel eingetragen werden.","Correo electrónico":"E-Mail-Adresse","Contraseña (mínimo 8 caracteres)":"Passwort (mindestens 8 Zeichen)","Crear cuenta":"Konto erstellen","Iniciar sesión":"Anmelden","Guardar los datos de este móvil en la nube":"Daten dieses Geräts in der Cloud speichern","Recuperar los datos de la nube en este móvil":"Cloud-Daten auf diesem Gerät wiederherstellen","Cerrar sesión":"Abmelden","Sin conexión a una cuenta.":"Nicht angemeldet.","Falta configurar la clave pública de Supabase.":"Der öffentliche Supabase-Schlüssel ist nicht konfiguriert.","Copia guardada en la nube. Los cambios futuros se sincronizarán automáticamente.":"Cloud-Sicherung gespeichert. Künftige Änderungen werden automatisch synchronisiert.","Datos recuperados de la nube correctamente.":"Cloud-Daten erfolgreich wiederhergestellt."});
Object.assign(labels.it,{"Cuenta y sincronización en la nube":"Account e sincronizzazione cloud","Registra una cuenta para conservar tus datos y recuperarlos en otro dispositivo. El modo de pruebas nunca se sincroniza.":"Crea un account per conservare i tuoi dati e recuperarli su un altro dispositivo. I dati di prova non vengono mai sincronizzati.","La conexión segura con Supabase está preparada, pero falta añadir la clave pública del proyecto para activar las cuentas.":"Supabase è pronto, ma per attivare gli account è necessario aggiungere la chiave pubblica del progetto.","Correo electrónico":"Indirizzo e-mail","Contraseña (mínimo 8 caracteres)":"Password (almeno 8 caratteri)","Crear cuenta":"Crea account","Iniciar sesión":"Accedi","Guardar los datos de este móvil en la nube":"Salva i dati di questo dispositivo nel cloud","Recuperar los datos de la nube en este móvil":"Ripristina i dati cloud su questo dispositivo","Cerrar sesión":"Esci","Sin conexión a una cuenta.":"Nessun account connesso.","Falta configurar la clave pública de Supabase.":"La chiave pubblica di Supabase non è configurata.","Copia guardada en la nube. Los cambios futuros se sincronizarán automáticamente.":"Copia salvata nel cloud. Le modifiche future verranno sincronizzate automaticamente.","Datos recuperados de la nube correctamente.":"Dati recuperati correttamente dal cloud."});
Object.assign(labels.pt,{"Cuenta y sincronización en la nube":"Conta e sincronização na nuvem","Registra una cuenta para conservar tus datos y recuperarlos en otro dispositivo. El modo de pruebas nunca se sincroniza.":"Cria uma conta para guardar os teus dados e recuperá-los noutro dispositivo. Os dados de teste nunca são sincronizados.","La conexión segura con Supabase está preparada, pero falta añadir la clave pública del proyecto para activar las cuentas.":"O Supabase está preparado, mas falta adicionar a chave pública do projeto para ativar as contas.","Correo electrónico":"Endereço de e-mail","Contraseña (mínimo 8 caracteres)":"Palavra-passe (mínimo 8 caracteres)","Crear cuenta":"Criar conta","Iniciar sesión":"Iniciar sessão","Guardar los datos de este móvil en la nube":"Guardar os dados deste telemóvel na nuvem","Recuperar los datos de la nube en este móvil":"Recuperar os dados da nuvem para este telemóvel","Cerrar sesión":"Terminar sessão","Sin conexión a una cuenta.":"Sem sessão iniciada.","Falta configurar la clave pública de Supabase.":"A chave pública do Supabase ainda não está configurada.","Copia guardada en la nube. Los cambios futuros se sincronizarán automáticamente.":"Cópia guardada na nuvem. As alterações futuras serão sincronizadas automaticamente.","Datos recuperados de la nube correctamente.":"Dados recuperados da nuvem com sucesso."});

Object.assign(labels.es,{"¿Olvidaste la contraseña?":"¿Olvidaste la contraseña?","Nueva contraseña":"Nueva contraseña","Guardar nueva contraseña":"Guardar nueva contraseña","Introduce tu correo electrónico para recuperar la contraseña.":"Introduce tu correo electrónico para recuperar la contraseña.","Escribe tu nueva contraseña.":"Escribe tu nueva contraseña.","La contraseña debe tener al menos 8 caracteres.":"La contraseña debe tener al menos 8 caracteres.","Contraseña actualizada.":"Contraseña actualizada.","La copia en la nube ha cambiado desde la última sincronización. Elige qué versión conservar.":"La copia en la nube ha cambiado desde la última sincronización. Elige qué versión conservar.","Sin conexión. Tus cambios siguen guardados en este móvil y se sincronizarán cuando vuelva internet.":"Sin conexión. Tus cambios siguen guardados en este móvil y se sincronizarán cuando vuelva internet.","Esto sustituirá los datos reales de este móvil por la copia de la nube. Antes se descargará una copia local de seguridad. ¿Continuar?":"Esto sustituirá los datos reales de este móvil por la copia de la nube. Antes se descargará una copia local de seguridad. ¿Continuar?"});
Object.assign(labels.en,{"¿Olvidaste la contraseña?":"Forgot password?","Nueva contraseña":"New password","Guardar nueva contraseña":"Save new password","Introduce tu correo electrónico para recuperar la contraseña.":"Enter your email address to reset your password.","Escribe tu nueva contraseña.":"Enter your new password.","La contraseña debe tener al menos 8 caracteres.":"Password must be at least 8 characters.","Contraseña actualizada.":"Password updated.","La copia en la nube ha cambiado desde la última sincronización. Elige qué versión conservar.":"The cloud copy changed since the last sync. Choose which version to keep.","Sin conexión. Tus cambios siguen guardados en este móvil y se sincronizarán cuando vuelva internet.":"Offline. Your changes remain saved on this device and will sync when internet returns.","Esto sustituirá los datos reales de este móvil por la copia de la nube. Antes se descargará una copia local de seguridad. ¿Continuar?":"This will replace this device's real data with the cloud copy. A local backup will be downloaded first. Continue?"});
Object.assign(labels.fr,{"¿Olvidaste la contraseña?":"Mot de passe oublié ?","Nueva contraseña":"Nouveau mot de passe","Guardar nueva contraseña":"Enregistrer le nouveau mot de passe","Introduce tu correo electrónico para recuperar la contraseña.":"Saisissez votre adresse e-mail pour réinitialiser le mot de passe.","Escribe tu nueva contraseña.":"Saisissez votre nouveau mot de passe.","La contraseña debe tener al menos 8 caracteres.":"Le mot de passe doit comporter au moins 8 caractères.","Contraseña actualizada.":"Mot de passe mis à jour.","La copia en la nube ha cambiado desde la última sincronización. Elige qué versión conservar.":"La copie cloud a changé depuis la dernière synchronisation. Choisissez la version à conserver.","Sin conexión. Tus cambios siguen guardados en este móvil y se sincronizarán cuando vuelva internet.":"Hors ligne. Les modifications restent sur cet appareil et seront synchronisées au retour d’Internet.","Esto sustituirá los datos reales de este móvil por la copia de la nube. Antes se descargará una copia local de seguridad. ¿Continuar?":"Les données réelles de cet appareil seront remplacées par la copie cloud. Une sauvegarde locale sera téléchargée avant. Continuer ?"});
Object.assign(labels.de,{"¿Olvidaste la contraseña?":"Passwort vergessen?","Nueva contraseña":"Neues Passwort","Guardar nueva contraseña":"Neues Passwort speichern","Introduce tu correo electrónico para recuperar la contraseña.":"Gib deine E-Mail-Adresse ein, um dein Passwort zurückzusetzen.","Escribe tu nueva contraseña.":"Gib dein neues Passwort ein.","La contraseña debe tener al menos 8 caracteres.":"Das Passwort muss mindestens 8 Zeichen lang sein.","Contraseña actualizada.":"Passwort aktualisiert.","La copia en la nube ha cambiado desde la última sincronización. Elige qué versión conservar.":"Die Cloud-Kopie wurde geändert. Wähle die Version aus, die bleiben soll.","Sin conexión. Tus cambios siguen guardados en este móvil y se sincronizarán cuando vuelva internet.":"Offline. Änderungen bleiben auf diesem Gerät gespeichert und werden bei Internetverbindung synchronisiert.","Esto sustituirá los datos reales de este móvil por la copia de la nube. Antes se descargará una copia local de seguridad. ¿Continuar?":"Die echten Gerätedaten werden durch die Cloud-Kopie ersetzt. Zuvor wird ein lokales Backup heruntergeladen. Fortfahren?"});
Object.assign(labels.it,{"¿Olvidaste la contraseña?":"Password dimenticata?","Nueva contraseña":"Nuova password","Guardar nueva contraseña":"Salva nuova password","Introduce tu correo electrónico para recuperar la contraseña.":"Inserisci il tuo indirizzo email per reimpostare la password.","Escribe tu nueva contraseña.":"Inserisci la nuova password.","La contraseña debe tener al menos 8 caracteres.":"La password deve contenere almeno 8 caratteri.","Contraseña actualizada.":"Password aggiornata.","La copia en la nube ha cambiado desde la última sincronización. Elige qué versión conservar.":"La copia cloud è cambiata. Scegli quale versione conservare.","Sin conexión. Tus cambios siguen guardados en este móvil y se sincronizarán cuando vuelva internet.":"Offline. Le modifiche restano salvate su questo dispositivo e verranno sincronizzate al ritorno di Internet.","Esto sustituirá los datos reales de este móvil por la copia de la nube. Antes se descargará una copia local de seguridad. ¿Continuar?":"I dati reali di questo dispositivo saranno sostituiti dalla copia cloud. Prima verrà scaricato un backup locale. Continuare?"});
Object.assign(labels.pt,{"¿Olvidaste la contraseña?":"Esqueceste-te da palavra-passe?","Nueva contraseña":"Nova palavra-passe","Guardar nueva contraseña":"Guardar nova palavra-passe","Introduce tu correo electrónico para recuperar la contraseña.":"Introduz o teu endereço de e-mail para recuperar a palavra-passe.","Escribe tu nueva contraseña.":"Introduz a tua nova palavra-passe.","La contraseña debe tener al menos 8 caracteres.":"A palavra-passe deve ter pelo menos 8 caracteres.","Contraseña actualizada.":"Palavra-passe atualizada.","La copia en la nube ha cambiado desde la última sincronización. Elige qué versión conservar.":"A cópia na nuvem mudou. Escolhe qual versão manter.","Sin conexión. Tus cambios siguen guardados en este móvil y se sincronizarán cuando vuelva internet.":"Sem ligação. As alterações continuam guardadas neste dispositivo e serão sincronizadas quando a internet voltar.","Esto sustituirá los datos reales de este móvil por la copia de la nube. Antes se descargará una copia local de seguridad. ¿Continuar?":"Os dados reais deste dispositivo serão substituídos pela cópia da nuvem. Primeiro será descarregada uma cópia local. Continuar?"});


Object.assign(labels.en,{
"¿Cuántas repeticiones más podrías hacer al terminar la última serie?":"How many more reps could you do after your final set?",
"Elige tu esfuerzo":"Choose your effort",
"No podría hacer ninguna más (fallo)":"I could not do another rep (failure)",
"1 repetición más":"1 more rep","2 repeticiones más":"2 more reps","3 repeticiones más":"3 more reps","4 repeticiones más":"4 more reps","5 o más repeticiones":"5 or more reps",
"Esfuerzo muy alto: no llegues al fallo de forma habitual. Reduce un poco la carga o las repeticiones si pierdes técnica.":"Very high effort: avoid regularly training to failure. Reduce the weight or reps if your technique suffers.",
"Has trabajado más cerca del límite de lo previsto. Mantén o reduce ligeramente la carga para respetar la fase.":"You worked closer to your limit than planned. Keep or slightly reduce the weight to respect this phase.",
"Te han quedado muchas repeticiones. Puedes probar el incremento mínimo de carga en la próxima sesión.":"You had plenty of reps in reserve. You can try the smallest weight increase next session.",
"Te ha quedado bastante margen. Primero intenta completar el rango de repeticiones antes de subir carga.":"You had plenty in reserve. First aim to complete the rep range before increasing the weight.",
"Esfuerzo adecuado para esta fase. Mantén la carga y busca mejorar poco a poco, sin perder técnica.":"Effort is appropriate for this phase. Keep the weight and aim for gradual progress without losing technique."
});
Object.assign(labels.fr,{
"¿Cuántas repeticiones más podrías hacer al terminar la última serie?":"Combien de répétitions pourrais-tu encore faire après ta dernière série ?",
"Elige tu esfuerzo":"Choisis ton effort","No podría hacer ninguna más (fallo)":"Aucune répétition supplémentaire (échec)","1 repetición más":"1 répétition de plus","2 repeticiones más":"2 répétitions de plus","3 repeticiones más":"3 répétitions de plus","4 repeticiones más":"4 répétitions de plus","5 o más repeticiones":"5 répétitions ou plus",
"Esfuerzo muy alto: no llegues al fallo de forma habitual. Reduce un poco la carga o las repeticiones si pierdes técnica.":"Effort très élevé : évite l'échec régulier. Réduis légèrement la charge ou les répétitions si ta technique se dégrade.",
"Has trabajado más cerca del límite de lo previsto. Mantén o reduce ligeramente la carga para respetar la fase.":"Tu as travaillé plus près de ta limite que prévu. Garde ou réduis légèrement la charge pour respecter cette phase.",
"Te han quedado muchas repeticiones. Puedes probar el incremento mínimo de carga en la próxima sesión.":"Il te restait beaucoup de répétitions. Essaie la plus petite augmentation de charge à la prochaine séance.",
"Te ha quedado bastante margen. Primero intenta completar el rango de repeticiones antes de subir carga.":"Il te restait une bonne marge. Atteins d'abord la plage de répétitions avant d'augmenter la charge.",
"Esfuerzo adecuado para esta fase. Mantén la carga y busca mejorar poco a poco, sin perder técnica.":"Effort adapté à cette phase. Garde la charge et progresse progressivement sans perdre la technique."
});
Object.assign(labels.de,{
"¿Cuántas repeticiones más podrías hacer al terminar la última serie?":"Wie viele Wiederholungen könntest du nach deinem letzten Satz noch schaffen?",
"Elige tu esfuerzo":"Wähle deine Anstrengung","No podría hacer ninguna más (fallo)":"Keine weitere Wiederholung möglich (Muskelversagen)","1 repetición más":"1 weitere Wiederholung","2 repeticiones más":"2 weitere Wiederholungen","3 repeticiones más":"3 weitere Wiederholungen","4 repeticiones más":"4 weitere Wiederholungen","5 o más repeticiones":"5 oder mehr Wiederholungen",
"Esfuerzo muy alto: no llegues al fallo de forma habitual. Reduce un poco la carga o las repeticiones si pierdes técnica.":"Sehr hohe Belastung: Trainiere nicht regelmäßig bis zum Muskelversagen. Reduziere Gewicht oder Wiederholungen, wenn die Technik leidet.",
"Has trabajado más cerca del límite de lo previsto. Mantén o reduce ligeramente la carga para respetar la fase.":"Du warst näher an deiner Grenze als geplant. Behalte das Gewicht bei oder reduziere es leicht.",
"Te han quedado muchas repeticiones. Puedes probar el incremento mínimo de carga en la próxima sesión.":"Es waren noch viele Wiederholungen möglich. Probiere beim nächsten Training die kleinste Gewichtserhöhung.",
"Te ha quedado bastante margen. Primero intenta completar el rango de repeticiones antes de subir carga.":"Du hattest noch viel Reserve. Erreiche zuerst den Wiederholungsbereich, bevor du das Gewicht erhöhst.",
"Esfuerzo adecuado para esta fase. Mantén la carga y busca mejorar poco a poco, sin perder técnica.":"Die Belastung passt zu dieser Phase. Behalte das Gewicht bei und steigere dich schrittweise mit sauberer Technik."
});
Object.assign(labels.it,{
"¿Cuántas repeticiones más podrías hacer al terminar la última serie?":"Quante ripetizioni in più potresti fare dopo l'ultima serie?",
"Elige tu esfuerzo":"Scegli il tuo livello di sforzo","No podría hacer ninguna más (fallo)":"Non riuscirei a fare altre ripetizioni (cedimento)","1 repetición más":"1 ripetizione in più","2 repeticiones más":"2 ripetizioni in più","3 repeticiones más":"3 ripetizioni in più","4 repeticiones más":"4 ripetizioni in più","5 o más repeticiones":"5 o più ripetizioni",
"Esfuerzo muy alto: no llegues al fallo de forma habitual. Reduce un poco la carga o las repeticiones si pierdes técnica.":"Sforzo molto elevato: evita di allenarti regolarmente fino al cedimento. Riduci il carico o le ripetizioni se perdi la tecnica.",
"Has trabajado más cerca del límite de lo previsto. Mantén o reduce ligeramente la carga para respetar la fase.":"Hai lavorato più vicino al limite del previsto. Mantieni o riduci leggermente il carico.",
"Te han quedado muchas repeticiones. Puedes probar el incremento mínimo de carga en la próxima sesión.":"Ti restavano molte ripetizioni. Prova il minimo aumento di carico nella prossima sessione.",
"Te ha quedado bastante margen. Primero intenta completar el rango de repeticiones antes de subir carga.":"Avevi ancora molto margine. Completa prima l'intervallo di ripetizioni prima di aumentare il carico.",
"Esfuerzo adecuado para esta fase. Mantén la carga y busca mejorar poco a poco, sin perder técnica.":"Sforzo adeguato per questa fase. Mantieni il carico e migliora gradualmente senza perdere la tecnica."
});
Object.assign(labels.pt,{
"¿Cuántas repeticiones más podrías hacer al terminar la última serie?":"Quantas repetições a mais conseguirias fazer depois da última série?",
"Elige tu esfuerzo":"Escolhe o teu esforço","No podría hacer ninguna más (fallo)":"Não conseguiria fazer mais nenhuma (falha)","1 repetición más":"Mais 1 repetição","2 repeticiones más":"Mais 2 repetições","3 repeticiones más":"Mais 3 repetições","4 repeticiones más":"Mais 4 repetições","5 o más repeticiones":"5 ou mais repetições",
"Esfuerzo muy alto: no llegues al fallo de forma habitual. Reduce un poco la carga o las repeticiones si pierdes técnica.":"Esforço muito elevado: evita treinar regularmente até à falha. Reduz um pouco a carga ou as repetições se perderes a técnica.",
"Has trabajado más cerca del límite de lo previsto. Mantén o reduce ligeramente la carga para respetar la fase.":"Trabalhaste mais perto do limite do que o previsto. Mantém ou reduz ligeiramente a carga.",
"Te han quedado muchas repeticiones. Puedes probar el incremento mínimo de carga en la próxima sesión.":"Ainda tinhas muitas repetições. Experimenta o menor aumento de carga na próxima sessão.",
"Te ha quedado bastante margen. Primero intenta completar el rango de repeticiones antes de subir carga.":"Ainda tinhas bastante margem. Primeiro completa o intervalo de repetições antes de aumentar a carga.",
"Esfuerzo adecuado para esta fase. Mantén la carga y busca mejorar poco a poco, sin perder técnica.":"Esforço adequado para esta fase. Mantém a carga e melhora gradualmente sem perder a técnica."
});


Object.assign(labels.en,{
"CONSULTANDO PLAN":"CHECKING PLAN","GRATIS ACTIVO":"FREE ACTIVE","Plan Gratis":"Free plan","CREADOR · PREMIUM VITALICIO":"CREATOR · LIFETIME PREMIUM","PREMIUM ACTIVO":"PREMIUM ACTIVE","DISPONIBLE MÁS ADELANTE":"AVAILABLE LATER","BLOQUEADO TEMPORALMENTE":"TEMPORARILY UNAVAILABLE","Próximamente":"Coming soon","Beneficio de creador activo":"Creator benefit active","PLAN SIN VERIFICAR":"PLAN UNVERIFIED","Estado del plan no disponible":"Plan status unavailable","No se ha podido verificar tu plan en Supabase. Tus datos y tu sesión siguen intactos.":"Your plan could not be verified in Supabase. Your data and session remain intact.","ESTADO NO VERIFICADO":"STATUS UNVERIFIED","No se ha podido consultar el plan. No se han activado pagos ni se han cambiado tus permisos.":"The plan could not be checked. No payments were activated and your permissions were not changed.","Plan Premium · Creador":"Premium plan · Creator","Cuenta de creador: rol ADMIN y Premium activo sin fecha de caducidad. No pagas cuota ni consumes la prueba gratuita.":"Creator account: ADMIN role and active Premium with no expiry date. No subscription fee or free trial is charged.","El estado del plan se consulta en Supabase. Los pagos y las pruebas gratuitas todavía no están activados.":"Plan status is checked in Supabase. Payments and free trials are not active yet.","Rol ADMIN registrado. El plan Premium no está activo para esta cuenta.":"ADMIN role registered. Premium is not active for this account.","Las suscripciones y la prueba aún no están activas. No se realizará ningún cobro. Durante esta fase no bloquearemos herramientas que ya están disponibles.":"Subscriptions and trials are not active yet. No charge will be made. Existing features will not be restricted during this phase."
});
Object.assign(labels.fr,{
"CONSULTANDO PLAN":"VÉRIFICATION DU FORFAIT","GRATIS ACTIVO":"OFFRE GRATUITE ACTIVE","Plan Gratis":"Offre gratuite","CREADOR · PREMIUM VITALICIO":"CRÉATEUR · PREMIUM À VIE","PREMIUM ACTIVO":"PREMIUM ACTIF","DISPONIBLE MÁS ADELANTE":"BIENTÔT DISPONIBLE","BLOQUEADO TEMPORALMENTE":"TEMPORAIREMENT INDISPONIBLE","Próximamente":"Bientôt","Beneficio de creador activo":"Avantage créateur actif","PLAN SIN VERIFICAR":"FORFAIT NON VÉRIFIÉ","Estado del plan no disponible":"État du forfait indisponible","No se ha podido verificar tu plan en Supabase. Tus datos y tu sesión siguen intactos.":"Impossible de vérifier votre forfait dans Supabase. Vos données et votre session restent intactes.","ESTADO NO VERIFICADO":"ÉTAT NON VÉRIFIÉ","No se ha podido consultar el plan. No se han activado pagos ni se han cambiado tus permisos.":"Le forfait n'a pas pu être vérifié. Aucun paiement ni changement d'autorisation n'a été activé.","Plan Premium · Creador":"Forfait Premium · Créateur","Cuenta de creador: rol ADMIN y Premium activo sin fecha de caducidad. No pagas cuota ni consumes la prueba gratuita.":"Compte créateur : rôle ADMIN et Premium actif sans date d'expiration. Aucun abonnement ni essai gratuit consommé.","El estado del plan se consulta en Supabase. Los pagos y las pruebas gratuitas todavía no están activados.":"Le forfait est vérifié dans Supabase. Les paiements et essais gratuits ne sont pas encore actifs.","Rol ADMIN registrado. El plan Premium no está activo para esta cuenta.":"Rôle ADMIN enregistré. Le forfait Premium n'est pas actif pour ce compte.","Las suscripciones y la prueba aún no están activas. No se realizará ningún cobro. Durante esta fase no bloquearemos herramientas que ya están disponibles.":"Les abonnements et essais ne sont pas encore actifs. Aucun paiement ne sera effectué et les fonctions existantes restent accessibles."
});
Object.assign(labels.de,{
"CONSULTANDO PLAN":"TARIF WIRD GEPRÜFT","GRATIS ACTIVO":"KOSTENLOS AKTIV","Plan Gratis":"Kostenloser Tarif","CREADOR · PREMIUM VITALICIO":"ERSTELLER · PREMIUM AUF LEBENSZEIT","PREMIUM ACTIVO":"PREMIUM AKTIV","DISPONIBLE MÁS ADELANTE":"DEMNÄCHST VERFÜGBAR","BLOQUEADO TEMPORALMENTE":"VORÜBERGEHEND NICHT VERFÜGBAR","Próximamente":"Demnächst","Beneficio de creador activo":"Erstellervorteil aktiv","PLAN SIN VERIFICAR":"TARIF NICHT VERIFIZIERT","Estado del plan no disponible":"Tarifstatus nicht verfügbar","No se ha podido verificar tu plan en Supabase. Tus datos y tu sesión siguen intactos.":"Dein Tarif konnte in Supabase nicht überprüft werden. Deine Daten und Sitzung bleiben erhalten.","ESTADO NO VERIFICADO":"STATUS NICHT VERIFIZIERT","No se ha podido consultar el plan. No se han activado pagos ni se han cambiado tus permisos.":"Der Tarif konnte nicht abgefragt werden. Es wurden keine Zahlungen oder Berechtigungsänderungen aktiviert.","Plan Premium · Creador":"Premium-Tarif · Ersteller","Cuenta de creador: rol ADMIN y Premium activo sin fecha de caducidad. No pagas cuota ni consumes la prueba gratuita.":"Erstellerkonto: ADMIN-Rolle und aktives Premium ohne Ablaufdatum. Keine Gebühr und kein kostenloser Testzeitraum.","El estado del plan se consulta en Supabase. Los pagos y las pruebas gratuitas todavía no están activados.":"Der Tarifstatus wird in Supabase geprüft. Zahlungen und kostenlose Testzeiträume sind noch nicht aktiv.","Rol ADMIN registrado. El plan Premium no está activo para esta cuenta.":"ADMIN-Rolle registriert. Premium ist für dieses Konto nicht aktiv.","Las suscripciones y la prueba aún no están activas. No se realizará ningún cobro. Durante esta fase no bloquearemos herramientas que ya están disponibles.":"Abonnements und Testzeiträume sind noch nicht aktiv. Es erfolgt keine Abbuchung; vorhandene Funktionen bleiben verfügbar."
});
Object.assign(labels.it,{
"CONSULTANDO PLAN":"VERIFICA DEL PIANO","GRATIS ACTIVO":"GRATUITO ATTIVO","Plan Gratis":"Piano gratuito","CREADOR · PREMIUM VITALICIO":"CREATORE · PREMIUM A VITA","PREMIUM ACTIVO":"PREMIUM ATTIVO","DISPONIBLE MÁS ADELANTE":"DISPONIBILE PIÙ AVANTI","BLOQUEADO TEMPORALMENTE":"TEMPORANEAMENTE NON DISPONIBILE","Próximamente":"Prossimamente","Beneficio de creador activo":"Vantaggio creatore attivo","PLAN SIN VERIFICAR":"PIANO NON VERIFICATO","Estado del plan no disponible":"Stato del piano non disponibile","No se ha podido verificar tu plan en Supabase. Tus datos y tu sesión siguen intactos.":"Non è stato possibile verificare il piano su Supabase. I tuoi dati e la sessione restano intatti.","ESTADO NO VERIFICADO":"STATO NON VERIFICATO","No se ha podido consultar el plan. No se han activado pagos ni se han cambiado tus permisos.":"Impossibile verificare il piano. Non sono stati attivati pagamenti né modificati i permessi.","Plan Premium · Creador":"Piano Premium · Creatore","Cuenta de creador: rol ADMIN y Premium activo sin fecha de caducidad. No pagas cuota ni consumes la prueba gratuita.":"Account creatore: ruolo ADMIN e Premium attivo senza scadenza. Nessun costo e nessun periodo di prova consumato.","El estado del plan se consulta en Supabase. Los pagos y las pruebas gratuitas todavía no están activados.":"Lo stato del piano viene verificato su Supabase. Pagamenti e prove gratuite non sono ancora attivi.","Rol ADMIN registrado. El plan Premium no está activo para esta cuenta.":"Ruolo ADMIN registrato. Il piano Premium non è attivo per questo account.","Las suscripciones y la prueba aún no están activas. No se realizará ningún cobro. Durante esta fase no bloquearemos herramientas que ya están disponibles.":"Abbonamenti e prove non sono ancora attivi. Non verrà effettuato alcun addebito e le funzioni esistenti restano disponibili."
});
Object.assign(labels.pt,{
"CONSULTANDO PLAN":"A VERIFICAR PLANO","GRATIS ACTIVO":"GRÁTIS ATIVO","Plan Gratis":"Plano gratuito","CREADOR · PREMIUM VITALICIO":"CRIADOR · PREMIUM VITALÍCIO","PREMIUM ACTIVO":"PREMIUM ATIVO","DISPONIBLE MÁS ADELANTE":"DISPONÍVEL EM BREVE","BLOQUEADO TEMPORALMENTE":"TEMPORARIAMENTE INDISPONÍVEL","Próximamente":"Em breve","Beneficio de creador activo":"Benefício do criador ativo","PLAN SIN VERIFICAR":"PLANO NÃO VERIFICADO","Estado del plan no disponible":"Estado do plano indisponível","No se ha podido verificar tu plan en Supabase. Tus datos y tu sesión siguen intactos.":"Não foi possível verificar o teu plano no Supabase. Os teus dados e a sessão continuam intactos.","ESTADO NO VERIFICADO":"ESTADO NÃO VERIFICADO","No se ha podido consultar el plan. No se han activado pagos ni se han cambiado tus permisos.":"Não foi possível consultar o plano. Não foram ativados pagamentos nem alteradas permissões.","Plan Premium · Creador":"Plano Premium · Criador","Cuenta de creador: rol ADMIN y Premium activo sin fecha de caducidad. No pagas cuota ni consumes la prueba gratuita.":"Conta do criador: função ADMIN e Premium ativo sem data de validade. Não pagas mensalidade nem gastas o período experimental.","El estado del plan se consulta en Supabase. Los pagos y las pruebas gratuitas todavía no están activados.":"O estado do plano é consultado no Supabase. Os pagamentos e os períodos experimentais ainda não estão ativos.","Rol ADMIN registrado. El plan Premium no está activo para esta cuenta.":"Função ADMIN registada. O plano Premium não está ativo para esta conta.","Las suscripciones y la prueba aún no están activas. No se realizará ningún cobro. Durante esta fase no bloquearemos herramientas que ya están disponibles.":"As subscrições e o período experimental ainda não estão ativos. Não haverá cobranças e as funcionalidades existentes continuarão disponíveis."
});

// Cobertura final de textos que faltaban en los diccionarios de idiomas.
Object.assign(labels.fr,{"Peso actual":"Poids actuel","Cuádriceps/glúteo":"Quadriceps/fessiers","Isquios":"Ischio-jambiers","Gemelos":"Mollets","Abdomen":"Abdominaux","Peso corporal":"Poids du corps","Carga kg (0 si peso corporal)":"Charge en kg (0 si poids du corps)","Reps por serie":"Répétitions par série","Segundos por serie":"Secondes par série","RIR final":"RIR final","Calcula primero tus objetivos para generar un menú con cantidades adaptadas.":"Calculez d’abord vos objectifs pour générer un menu avec des quantités adaptées.","La lista de compra aparecerá después de calcular tus objetivos.":"La liste de courses apparaîtra après le calcul de vos objectifs.","Reparto real del menú por comida":"Répartition réelle du menu par repas","Comandante, tu misión empieza hoy. No necesitas hacerlo perfecto; necesitas cumplir el siguiente paso.":"Commandant, votre mission commence aujourd’hui. Pas besoin d’être parfait : accomplissez simplement la prochaine étape.","Ejemplo práctico de un día con cantidades aproximadas.":"Exemple pratique d’une journée avec des quantités approximatives.","Las cantidades y macros son aproximados y pueden variar por marca y preparación.":"Les quantités et les macros sont approximatifs et peuvent varier selon la marque et la préparation.","Tu distribución de":"Votre répartition de","comidas está guardada.":"repas est enregistrée.","La estimación guardada necesita actualizarse. Comprueba tu perfil y los ajustes de nutrición.":"L’estimation enregistrée doit être mise à jour. Vérifiez votre profil et vos paramètres nutritionnels.","Completa edad, altura y peso en Mi perfil y selecciona la fórmula fisiológica para calcular una estimación.":"Renseignez votre âge, votre taille et votre poids dans Mon profil, puis sélectionnez la formule physiologique pour obtenir une estimation.","No se ha podido calcular. Revisa edad, altura y peso en Mi perfil; deben ser valores válidos.":"Le calcul a échoué. Vérifiez que l’âge, la taille et le poids dans Mon profil sont valides."," de 3 sesiones completadas":" sur 3 séances terminées","Marcar activación como completada":"Marquer l’activation comme terminée","Sesión guardada sin ejercicios registrados; no contará para la misión semanal.":"Séance enregistrée sans exercice : elle ne comptera pas pour la mission hebdomadaire.","Revisa edad, altura y peso en Mi perfil":"Vérifiez l’âge, la taille et le poids dans Mon profil","Revisa las cantidades y utiliza equivalencias si lo necesitas.":"Vérifiez les quantités et utilisez des équivalences si nécessaire.","Las cantidades mostradas son orientativas y los macros pueden desviarse; revisa el menú antes de usarlo.":"Les quantités sont indicatives et les macros peuvent varier ; vérifiez le menu avant de l’utiliser."});
Object.assign(labels.de,{"Peso actual":"Aktuelles Gewicht","Cuádriceps/glúteo":"Quadrizeps/Gesäß","Isquios":"Beinbeuger","Gemelos":"Waden","Abdomen":"Bauch","Peso corporal":"Körpergewicht","Carga kg (0 si peso corporal)":"Gewicht in kg (0 bei Körpergewichtsübung)","Reps por serie":"Wiederholungen pro Satz","Segundos por serie":"Sekunden pro Satz","RIR final":"Abschließendes RIR","Calcula primero tus objetivos para generar un menú con cantidades adaptadas.":"Berechne zuerst deine Ziele, um einen Speiseplan mit angepassten Mengen zu erstellen.","La lista de compra aparecerá después de calcular tus objetivos.":"Die Einkaufsliste erscheint, nachdem du deine Ziele berechnet hast.","Reparto real del menú por comida":"Tatsächliche Menüaufteilung pro Mahlzeit","Comandante, tu misión empieza hoy. No necesitas hacerlo perfecto; necesitas cumplir el siguiente paso.":"Commander, deine Mission beginnt heute. Du musst nicht perfekt sein; entscheidend ist, den nächsten Schritt zu schaffen.","Ejemplo práctico de un día con cantidades aproximadas.":"Praktisches Tagesbeispiel mit ungefähren Mengen.","Las cantidades y macros son aproximados y pueden variar por marca y preparación.":"Mengen und Makros sind Näherungswerte und können je nach Marke und Zubereitung variieren.","Tu distribución de":"Deine Aufteilung von","comidas está guardada.":"Mahlzeiten wurde gespeichert.","La estimación guardada necesita actualizarse. Comprueba tu perfil y los ajustes de nutrición.":"Die gespeicherte Schätzung muss aktualisiert werden. Überprüfe dein Profil und die Ernährungseinstellungen.","Completa edad, altura y peso en Mi perfil y selecciona la fórmula fisiológica para calcular una estimación.":"Gib unter Mein Profil Alter, Größe und Gewicht ein und wähle die physiologische Formel, um eine Schätzung zu berechnen.","No se ha podido calcular. Revisa edad, altura y peso en Mi perfil; deben ser valores válidos.":"Die Berechnung war nicht möglich. Prüfe, ob Alter, Größe und Gewicht unter Mein Profil gültige Werte sind."," de 3 sesiones completadas":" von 3 abgeschlossenen Trainingseinheiten","Marcar activación como completada":"Aktivierung als abgeschlossen markieren","Sesión guardada sin ejercicios registrados; no contará para la misión semanal.":"Trainingseinheit ohne protokollierte Übungen gespeichert; sie zählt nicht für die Wochenmission.","Revisa edad, altura y peso en Mi perfil":"Überprüfe Alter, Größe und Gewicht unter Mein Profil","Revisa las cantidades y utiliza equivalencias si lo necesitas.":"Überprüfe die Mengen und nutze bei Bedarf entsprechende Alternativen.","Las cantidades mostradas son orientativas y los macros pueden desviarse; revisa el menú antes de usarlo.":"Die Mengen sind Richtwerte und die Makros können abweichen; prüfe den Speiseplan vor der Verwendung."});
Object.assign(labels.it,{"Peso actual":"Peso attuale","Cuádriceps/glúteo":"Quadricipiti/glutei","Isquios":"Femorali","Gemelos":"Polpacci","Abdomen":"Addome","Peso corporal":"Peso corporeo","Carga kg (0 si peso corporal)":"Carico in kg (0 per esercizi a corpo libero)","Reps por serie":"Ripetizioni per serie","Segundos por serie":"Secondi per serie","RIR final":"RIR finale","Calcula primero tus objetivos para generar un menú con cantidades adaptadas.":"Calcola prima i tuoi obiettivi per generare un menu con quantità personalizzate.","La lista de compra aparecerá después de calcular tus objetivos.":"La lista della spesa apparirà dopo aver calcolato i tuoi obiettivi.","Reparto real del menú por comida":"Ripartizione effettiva del menu per pasto","Comandante, tu misión empieza hoy. No necesitas hacerlo perfecto; necesitas cumplir el siguiente paso.":"Comandante, la tua missione inizia oggi. Non devi essere perfetto: devi compiere il prossimo passo.","Ejemplo práctico de un día con cantidades aproximadas.":"Esempio pratico di una giornata con quantità approssimative.","Las cantidades y macros son aproximados y pueden variar por marca y preparación.":"Le quantità e i macronutrienti sono approssimativi e possono variare in base alla marca e alla preparazione.","Tu distribución de":"La tua distribuzione di","comidas está guardada.":"pasti è stata salvata.","La estimación guardada necesita actualizarse. Comprueba tu perfil y los ajustes de nutrición.":"La stima salvata deve essere aggiornata. Controlla il tuo profilo e le impostazioni nutrizionali.","Completa edad, altura y peso en Mi perfil y selecciona la fórmula fisiológica para calcular una estimación.":"Inserisci età, altezza e peso in Il mio profilo e seleziona la formula fisiologica per calcolare una stima.","No se ha podido calcular. Revisa edad, altura y peso en Mi perfil; deben ser valores válidos.":"Impossibile calcolare. Controlla che età, altezza e peso in Il mio profilo siano valori validi."," de 3 sesiones completadas":" di 3 sessioni completate","Marcar activación como completada":"Segna l’attivazione come completata","Sesión guardada sin ejercicios registrados; no contará para la misión semanal.":"Sessione salvata senza esercizi registrati; non conterà per la missione settimanale.","Revisa edad, altura y peso en Mi perfil":"Controlla età, altezza e peso in Il mio profilo","Revisa las cantidades y utiliza equivalencias si lo necesitas.":"Controlla le quantità e usa le equivalenze se necessario.","Las cantidades mostradas son orientativas y los macros pueden desviarse; revisa el menú antes de usarlo.":"Le quantità sono indicative e i macronutrienti possono variare; controlla il menu prima di utilizzarlo."});
Object.assign(labels.pt,{"Peso actual":"Peso atual","Cuádriceps/glúteo":"Quadríceps/glúteos","Isquios":"Posteriores da coxa","Gemelos":"Gémeos","Abdomen":"Abdómen","Peso corporal":"Peso corporal","Carga kg (0 si peso corporal)":"Carga em kg (0 para exercícios com peso corporal)","Reps por serie":"Repetições por série","Segundos por serie":"Segundos por série","RIR final":"RIR final","Calcula primero tus objetivos para generar un menú con cantidades adaptadas.":"Calcula primeiro os teus objetivos para gerar um menu com quantidades ajustadas.","La lista de compra aparecerá después de calcular tus objetivos.":"A lista de compras aparecerá depois de calculares os teus objetivos.","Reparto real del menú por comida":"Distribuição real do menu por refeição","Comandante, tu misión empieza hoy. No necesitas hacerlo perfecto; necesitas cumplir el siguiente paso.":"Comandante, a tua missão começa hoje. Não precisas de fazer tudo na perfeição; precisas de cumprir o próximo passo.","Ejemplo práctico de un día con cantidades aproximadas.":"Exemplo prático de um dia com quantidades aproximadas.","Las cantidades y macros son aproximados y pueden variar por marca y preparación.":"As quantidades e os macronutrientes são aproximados e podem variar conforme a marca e a preparação.","Tu distribución de":"A tua distribuição de","comidas está guardada.":"refeições está guardada.","La estimación guardada necesita actualizarse. Comprueba tu perfil y los ajustes de nutrición.":"A estimativa guardada precisa de ser atualizada. Verifica o teu perfil e as definições de nutrição.","Completa edad, altura y peso en Mi perfil y selecciona la fórmula fisiológica para calcular una estimación.":"Preenche a idade, a altura e o peso em O meu perfil e seleciona a fórmula fisiológica para calcular uma estimativa.","No se ha podido calcular. Revisa edad, altura y peso en Mi perfil; deben ser valores válidos.":"Não foi possível calcular. Verifica se a idade, a altura e o peso em O meu perfil são valores válidos."," de 3 sesiones completadas":" de 3 sessões concluídas","Marcar activación como completada":"Marcar a ativação como concluída","Sesión guardada sin ejercicios registrados; no contará para la misión semanal.":"Sessão guardada sem exercícios registados; não contará para a missão semanal.","Revisa edad, altura y peso en Mi perfil":"Verifica a idade, a altura e o peso em O meu perfil","Revisa las cantidades y utiliza equivalencias si lo necesitas.":"Revê as quantidades e utiliza equivalências, se necessário.","Las cantidades mostradas son orientativas y los macros pueden desviarse; revisa el menú antes de usarlo.":"As quantidades são indicativas e os macronutrientes podem variar; revê o menu antes de o utilizar."});

Object.assign(labels.en,{"TU EVOLUCIÓN NO TIENE TECHO. · {{version}}":"Train smart. Evolve every week. · {{version}}","GYM EVOLUTION · Versión {{version}} · Desarrollo profesional":"GYM EVOLUTION · Version {{version}} · Professional development","Tus datos se guardan en este dispositivo y, si activas una cuenta, también pueden sincronizarse de forma segura en la nube. El modo de pruebas permanece separado.":"Your data is stored on this device and, if you enable an account, it can also be securely synced to the cloud. Test mode remains separate.","Sesión iniciada:":"Signed in:","Cambiar contraseña":"Change password"});
Object.assign(labels.fr,{"TU EVOLUCIÓN NO TIENE TECHO. · {{version}}":"Entraînez-vous intelligemment. Évoluez chaque semaine. · {{version}}","GYM EVOLUTION · Versión {{version}} · Desarrollo profesional":"GYM EVOLUTION · Version {{version}} · Développement professionnel","Tus datos se guardan en este dispositivo y, si activas una cuenta, también pueden sincronizarse de forma segura en la nube. El modo de pruebas permanece separado.":"Vos données sont enregistrées sur cet appareil et, si vous activez un compte, elles peuvent également être synchronisées en toute sécurité dans le cloud. Le mode test reste séparé.","Sesión iniciada:":"Session ouverte :","Cambiar contraseña":"Changer le mot de passe"});
Object.assign(labels.de,{"TU EVOLUCIÓN NO TIENE TECHO. · {{version}}":"Trainiere mit Köpfchen. Entwickle dich jede Woche weiter. · {{version}}","GYM EVOLUTION · Versión {{version}} · Desarrollo profesional":"GYM EVOLUTION · Version {{version}} · Professionelle Entwicklung","Tus datos se guardan en este dispositivo y, si activas una cuenta, también pueden sincronizarse de forma segura en la nube. El modo de pruebas permanece separado.":"Deine Daten werden auf diesem Gerät gespeichert und können, wenn du ein Konto aktivierst, auch sicher mit der Cloud synchronisiert werden. Der Testmodus bleibt davon getrennt.","Sesión iniciada:":"Angemeldet:","Cambiar contraseña":"Passwort ändern"});
Object.assign(labels.it,{"TU EVOLUCIÓN NO TIENE TECHO. · {{version}}":"Allenati con intelligenza. Evolviti ogni settimana. · {{version}}","GYM EVOLUTION · Versión {{version}} · Desarrollo profesional":"GYM EVOLUTION · Versione {{version}} · Sviluppo professionale","Tus datos se guardan en este dispositivo y, si activas una cuenta, también pueden sincronizarse de forma segura en la nube. El modo de pruebas permanece separado.":"I tuoi dati vengono salvati su questo dispositivo e, se attivi un account, possono anche essere sincronizzati in modo sicuro sul cloud. La modalità di test rimane separata.","Sesión iniciada:":"Accesso effettuato:","Cambiar contraseña":"Cambia password"});
Object.assign(labels.pt,{"TU EVOLUCIÓN NO TIENE TECHO. · {{version}}":"Treina com inteligência. Evolui a cada semana. · {{version}}","GYM EVOLUTION · Versión {{version}} · Desarrollo profesional":"GYM EVOLUTION · Versão {{version}} · Desenvolvimento profissional","Tus datos se guardan en este dispositivo y, si activas una cuenta, también pueden sincronizarse de forma segura en la nube. El modo de pruebas permanece separado.":"Os teus dados são guardados neste dispositivo e, se ativares uma conta, também podem ser sincronizados de forma segura na nuvem. O modo de teste permanece separado.","Sesión iniciada:":"Sessão iniciada:","Cambiar contraseña":"Alterar palavra-passe"});


Object.assign(labels.en,{"Comenzar entrenamiento":"Start session"});
Object.assign(labels.fr,{"Comenzar entrenamiento":"Commencer la séance"});
Object.assign(labels.de,{"Comenzar entrenamiento":"Training starten"});
Object.assign(labels.it,{"Comenzar entrenamiento":"Inizia allenamento"});
Object.assign(labels.pt,{"Comenzar entrenamiento":"Começar treino"});

Object.assign(labels.fr,{
"CREATOR · LIFETIME PREMIUM":"CRÉATEUR · PREMIUM À VIE",
"Premium plan · Creator":"Offre Premium · Créateur",
"Creator account: ADMIN role and active Premium with no expiry date. No subscription fee or free trial is charged.":"Compte créateur : rôle ADMIN et Premium actif sans date d’expiration. Aucun abonnement ni essai gratuit ne sera facturé.",
"PREMIUM VITALICIO":"PREMIUM À VIE",
"4,99 €/mes":"4,99 €/mois",
"Creator benefit active":"Avantage créateur actif",
"Plan status is checked in Supabase. Payments and free trials are not active yet.":"Le statut du forfait est vérifié dans Supabase. Les paiements et les essais gratuits ne sont pas encore actifs."
});
Object.assign(labels.es,{
"CREATOR · LIFETIME PREMIUM":"CREADOR · PREMIUM VITALICIO",
"Premium plan · Creator":"Plan Premium · Creador",
"Creator account: ADMIN role and active Premium with no expiry date. No subscription fee or free trial is charged.":"Cuenta de creador: rol ADMIN y Premium activo sin fecha de caducidad. No pagas cuota ni consumes la prueba gratuita.",
"PREMIUM VITALICIO":"PREMIUM VITALICIO",
"4,99 €/mes":"4,99 €/mes",
"Creator benefit active":"Beneficio de creador activo",
"Plan status is checked in Supabase. Payments and free trials are not active yet.":"El estado del plan se consulta en Supabase. Los pagos y las pruebas gratuitas todavía no están activados.",
"Mark activation as complete":"Marcar activación como completada",
"Pending completion":"Pendiente de completar"
});
Object.assign(labels.en,{
"CREATOR · LIFETIME PREMIUM":"CREATOR · LIFETIME PREMIUM",
"Premium plan · Creator":"Premium plan · Creator",
"Creator account: ADMIN role and active Premium with no expiry date. No subscription fee or free trial is charged.":"Creator account: ADMIN role and active Premium with no expiry date. No subscription fee or free trial is charged.",
"PREMIUM VITALICIO":"LIFETIME PREMIUM",
"4,99 €/mes":"€4.99/month",
"Creator benefit active":"Creator benefit active",
"Plan status is checked in Supabase. Payments and free trials are not active yet.":"Plan status is checked in Supabase. Payments and free trials are not active yet.",
"Mark activation as complete":"Mark activation as complete",
"Pending completion":"Pending completion",
"/mes":"/month"
});
Object.assign(labels.fr,{
"CREATOR · LIFETIME PREMIUM":"CRÉATEUR · PREMIUM À VIE",
"Premium plan · Creator":"Offre Premium · Créateur",
"Creator account: ADMIN role and active Premium with no expiry date. No subscription fee or free trial is charged.":"Compte créateur : rôle ADMIN et Premium actif sans date d’expiration. Aucun abonnement ni essai gratuit ne sera facturé.",
"PREMIUM VITALICIO":"PREMIUM À VIE",
"4,99 €/mes":"4,99 €/mois",
"Creator benefit active":"Avantage créateur actif",
"Plan status is checked in Supabase. Payments and free trials are not active yet.":"Le statut du forfait est vérifié dans Supabase. Les paiements et les essais gratuits ne sont pas encore actifs.",
"Mark activation as complete":"Marquer l’activation comme terminée",
"Pending completion":"En attente",
"/mes":"/mois"
});
Object.assign(labels.de,{
"CREATOR · LIFETIME PREMIUM":"ERSTELLER · PREMIUM AUF LEBENSZEIT",
"Premium plan · Creator":"Premium-Tarif · Ersteller",
"Creator account: ADMIN role and active Premium with no expiry date. No subscription fee or free trial is charged.":"Erstellerkonto: ADMIN-Rolle und aktives Premium ohne Ablaufdatum. Es fallen weder Abonnementgebühren noch Kosten für eine kostenlose Testphase an.",
"PREMIUM VITALICIO":"PREMIUM AUF LEBENSZEIT",
"4,99 €/mes":"4,99 €/Monat",
"Creator benefit active":"Ersteller-Vorteil aktiv",
"Plan status is checked in Supabase. Payments and free trials are not active yet.":"Der Tarifstatus wird in Supabase geprüft. Zahlungen und kostenlose Testphasen sind noch nicht aktiviert.",
"Mark activation as complete":"Aktivierung als abgeschlossen markieren",
"Pending completion":"Noch nicht abgeschlossen",
"/mes":"/Monat"
});
Object.assign(labels.it,{
"CREATOR · LIFETIME PREMIUM":"CREATORE · PREMIUM A VITA",
"Premium plan · Creator":"Piano Premium · Creatore",
"Creator account: ADMIN role and active Premium with no expiry date. No subscription fee or free trial is charged.":"Account creatore: ruolo ADMIN e Premium attivo senza data di scadenza. Non è previsto alcun costo di abbonamento né prova gratuita a pagamento.",
"PREMIUM VITALICIO":"PREMIUM A VITA",
"4,99 €/mes":"4,99 €/mese",
"Creator benefit active":"Vantaggio creatore attivo",
"Plan status is checked in Supabase. Payments and free trials are not active yet.":"Lo stato del piano viene verificato in Supabase. I pagamenti e le prove gratuite non sono ancora attivi.",
"Mark activation as complete":"Segna l’attivazione come completata",
"Pending completion":"Da completare",
"/mes":"/mese"
});
Object.assign(labels.pt,{
"CREATOR · LIFETIME PREMIUM":"CRIADOR · PREMIUM VITALÍCIO",
"Premium plan · Creator":"Plano Premium · Criador",
"Creator account: ADMIN role and active Premium with no expiry date. No subscription fee or free trial is charged.":"Conta de criador: função ADMIN e Premium ativo sem data de validade. Não é cobrada qualquer subscrição nem período de teste gratuito.",
"PREMIUM VITALICIO":"PREMIUM VITALÍCIO",
"4,99 €/mes":"4,99 €/mês",
"Creator benefit active":"Benefício de criador ativo",
"Plan status is checked in Supabase. Payments and free trials are not active yet.":"O estado do plano é verificado no Supabase. Os pagamentos e os períodos de teste gratuito ainda não estão ativos.",
"Mark activation as complete":"Marcar ativação como concluída",
"Pending completion":"Por concluir",
"/mes":"/mês"
});
Object.assign(labels.en,{
"¿Eliminar esta sesión completada? Esta acción no se puede deshacer.":"Delete this completed session? This action cannot be undone.",
"¿Borrar solo los registros de ejercicios? Se conservarán las sesiones, rutinas, perfil, nutrición, peso, medidas y retos.":"Delete only the exercise logs? Sessions, routines, profile, nutrition, weight, measurements and challenges will be kept.",
"Sesión iniciada: ":"Session started: ",
"Hay datos en la nube. Elige qué versión conservar. No se reemplazará nada sin tu elección.":"Cloud data was found. Choose which version to keep. Nothing will be replaced without your choice.",
"Hay datos guardados en la nube y este dispositivo no tiene el perfil cargado. Elige recuperar los datos de la nube.":"Cloud data exists, but this device has no profile loaded. Choose to restore the data from the cloud.",
"Sincronización activa para ":"Sync active for ",
"No se pudieron consultar los datos de la nube: ":"Could not retrieve cloud data: ",
"No se pudo guardar en la nube: ":"Could not save to the cloud: ",
"No se pudo guardar en este dispositivo. Libera espacio en el navegador y vuelve a intentarlo. Los cambios siguen visibles mientras esta pantalla permanezca abierta.":"Couldn't save on this device. Free up browser storage and try again. Your changes remain visible while this screen stays open.",
"No se pudieron recuperar los datos: ":"Could not restore the data: ",
"La cuenta de pruebas eliminada se ha desconectado de este dispositivo.":"The deleted test account has been disconnected from this device.",
"Error al iniciar la conexión: ":"Connection startup error: ",
"La estructura está preparada. Falta introducir la clave pública de Supabase.":"The structure is ready. The Supabase public key still needs to be added.",
"Introduce un correo válido y una contraseña de al menos 8 caracteres.":"Enter a valid email address and a password of at least 8 characters.",
"Creando cuenta…":"Creating account…",
"No se pudo crear la cuenta: ":"Could not create the account: ",
"Cuenta creada. Revisa tu correo para confirmar el registro y después inicia sesión.":"Account created. Check your email to confirm your registration, then sign in.",
"Introduce tu correo y contraseña.":"Enter your email address and password.",
"Iniciando sesión…":"Signing in…",
"No se pudo iniciar sesión: ":"Could not sign in: ",
"Cuenta activa: ":"Active account: ",
"No se pudo enviar el correo: ":"Could not send the email: ",
"Si el correo está registrado, recibirás instrucciones para restablecer la contraseña.":"If the email address is registered, you will receive instructions to reset your password.",
"No se pudo actualizar la contraseña: ":"Could not update the password: ",
"No se pudo cerrar sesión: ":"Could not sign out: ",
"Sesión cerrada. Tus datos permanecen separados en este móvil.":"Signed out. Your data remains separate on this device.",
});
Object.assign(labels.fr,{
"¿Eliminar esta sesión completada? Esta acción no se puede deshacer.":"Supprimer cette séance terminée ? Cette action est irréversible.",
"¿Borrar solo los registros de ejercicios? Se conservarán las sesiones, rutinas, perfil, nutrición, peso, medidas y retos.":"Supprimer uniquement les exercices enregistrés ? Les séances, programmes, le profil, la nutrition, le poids, les mensurations et les défis seront conservés.",
"Sesión iniciada: ":"Séance démarrée : ",
"Hay datos en la nube. Elige qué versión conservar. No se reemplazará nada sin tu elección.":"Des données sont présentes dans le cloud. Choisissez la version à conserver. Rien ne sera remplacé sans votre accord.",
"Hay datos guardados en la nube y este dispositivo no tiene el perfil cargado. Elige recuperar los datos de la nube.":"Des données sont enregistrées dans le cloud, mais aucun profil n’est chargé sur cet appareil. Choisissez de récupérer les données du cloud.",
"Sincronización activa para ":"Synchronisation active pour ",
"No se pudieron consultar los datos de la nube: ":"Impossible de consulter les données du cloud : ",
"No se pudo guardar en la nube: ":"Impossible d’enregistrer dans le cloud : ",
"No se pudo guardar en este dispositivo. Libera espacio en el navegador y vuelve a intentarlo. Los cambios siguen visibles mientras esta pantalla permanezca abierta.":"Impossible d’enregistrer sur cet appareil. Libérez de l’espace dans le navigateur et réessayez. Vos modifications restent visibles tant que cet écran reste ouvert.",
"No se pudieron recuperar los datos: ":"Impossible de récupérer les données : ",
"La cuenta de pruebas eliminada se ha desconectado de este dispositivo.":"Le compte de test supprimé a été déconnecté de cet appareil.",
"Error al iniciar la conexión: ":"Erreur lors de l’établissement de la connexion : ",
"La estructura está preparada. Falta introducir la clave pública de Supabase.":"La structure est prête. Il reste à ajouter la clé publique Supabase.",
"Introduce un correo válido y una contraseña de al menos 8 caracteres.":"Saisissez une adresse e-mail valide et un mot de passe d’au moins 8 caractères.",
"Creando cuenta…":"Création du compte…",
"No se pudo crear la cuenta: ":"Impossible de créer le compte : ",
"Cuenta creada. Revisa tu correo para confirmar el registro y después inicia sesión.":"Compte créé. Vérifiez votre e-mail pour confirmer votre inscription, puis connectez-vous.",
"Introduce tu correo y contraseña.":"Saisissez votre adresse e-mail et votre mot de passe.",
"Iniciando sesión…":"Connexion en cours…",
"No se pudo iniciar sesión: ":"Impossible de se connecter : ",
"Cuenta activa: ":"Compte actif : ",
"No se pudo enviar el correo: ":"Impossible d’envoyer l’e-mail : ",
"Si el correo está registrado, recibirás instrucciones para restablecer la contraseña.":"Si cette adresse e-mail est enregistrée, vous recevrez les instructions pour réinitialiser votre mot de passe.",
"No se pudo actualizar la contraseña: ":"Impossible de mettre à jour le mot de passe : ",
"No se pudo cerrar sesión: ":"Impossible de se déconnecter : ",
"Sesión cerrada. Tus datos permanecen separados en este móvil.":"Session terminée. Vos données restent séparées sur cet appareil.",
});
Object.assign(labels.de,{
"¿Eliminar esta sesión completada? Esta acción no se puede deshacer.":"Diese abgeschlossene Trainingseinheit löschen? Dieser Vorgang kann nicht rückgängig gemacht werden.",
"¿Borrar solo los registros de ejercicios? Se conservarán las sesiones, rutinas, perfil, nutrición, peso, medidas y retos.":"Nur die Übungsprotokolle löschen? Trainingseinheiten, Trainingspläne, Profil, Ernährung, Gewicht, Messungen und Herausforderungen bleiben erhalten.",
"Sesión iniciada: ":"Trainingseinheit gestartet: ",
"Hay datos en la nube. Elige qué versión conservar. No se reemplazará nada sin tu elección.":"Es wurden Cloud-Daten gefunden. Wähle aus, welche Version du behalten möchtest. Ohne deine Auswahl wird nichts ersetzt.",
"Hay datos guardados en la nube y este dispositivo no tiene el perfil cargado. Elige recuperar los datos de la nube.":"Es sind Daten in der Cloud gespeichert, aber auf diesem Gerät ist kein Profil geladen. Wähle, ob du die Cloud-Daten wiederherstellen möchtest.",
"Sincronización activa para ":"Synchronisierung aktiv für ",
"No se pudieron consultar los datos de la nube: ":"Cloud-Daten konnten nicht abgerufen werden: ",
"No se pudo guardar en la nube: ":"Speichern in der Cloud fehlgeschlagen: ",
"No se pudo guardar en este dispositivo. Libera espacio en el navegador y vuelve a intentarlo. Los cambios siguen visibles mientras esta pantalla permanezca abierta.":"Speichern auf diesem Gerät nicht möglich. Geben Sie Browserspeicher frei und versuchen Sie es erneut. Ihre Änderungen bleiben sichtbar, solange dieser Bildschirm geöffnet ist.",
"No se pudieron recuperar los datos: ":"Daten konnten nicht wiederhergestellt werden: ",
"La cuenta de pruebas eliminada se ha desconectado de este dispositivo.":"Das gelöschte Testkonto wurde von diesem Gerät getrennt.",
"Error al iniciar la conexión: ":"Fehler beim Starten der Verbindung: ",
"La estructura está preparada. Falta introducir la clave pública de Supabase.":"Die Struktur ist vorbereitet. Der öffentliche Supabase-Schlüssel muss noch eingetragen werden.",
"Introduce un correo válido y una contraseña de al menos 8 caracteres.":"Gib eine gültige E-Mail-Adresse und ein Passwort mit mindestens 8 Zeichen ein.",
"Creando cuenta…":"Konto wird erstellt…",
"No se pudo crear la cuenta: ":"Konto konnte nicht erstellt werden: ",
"Cuenta creada. Revisa tu correo para confirmar el registro y después inicia sesión.":"Konto erstellt. Bestätige deine Registrierung über deine E-Mail und melde dich anschließend an.",
"Introduce tu correo y contraseña.":"Gib deine E-Mail-Adresse und dein Passwort ein.",
"Iniciando sesión…":"Anmeldung läuft…",
"No se pudo iniciar sesión: ":"Anmeldung fehlgeschlagen: ",
"Cuenta activa: ":"Aktives Konto: ",
"No se pudo enviar el correo: ":"E-Mail konnte nicht gesendet werden: ",
"Si el correo está registrado, recibirás instrucciones para restablecer la contraseña.":"Wenn die E-Mail-Adresse registriert ist, erhältst du Anweisungen zum Zurücksetzen deines Passworts.",
"No se pudo actualizar la contraseña: ":"Passwort konnte nicht aktualisiert werden: ",
"No se pudo cerrar sesión: ":"Abmeldung fehlgeschlagen: ",
"Sesión cerrada. Tus datos permanecen separados en este móvil.":"Abgemeldet. Deine Daten bleiben auf diesem Gerät getrennt gespeichert.",
});
Object.assign(labels.it,{
"¿Eliminar esta sesión completada? Esta acción no se puede deshacer.":"Eliminare questa sessione completata? L’operazione è irreversibile.",
"¿Borrar solo los registros de ejercicios? Se conservarán las sesiones, rutinas, perfil, nutrición, peso, medidas y retos.":"Eliminare solo i registri degli esercizi? Sessioni, programmi, profilo, alimentazione, peso, misure e sfide saranno conservati.",
"Sesión iniciada: ":"Sessione avviata: ",
"Hay datos en la nube. Elige qué versión conservar. No se reemplazará nada sin tu elección.":"Sono presenti dati nel cloud. Scegli quale versione conservare. Non verrà sostituito nulla senza la tua scelta.",
"Hay datos guardados en la nube y este dispositivo no tiene el perfil cargado. Elige recuperar los datos de la nube.":"Sono presenti dati nel cloud, ma su questo dispositivo non è caricato alcun profilo. Scegli di recuperare i dati dal cloud.",
"Sincronización activa para ":"Sincronizzazione attiva per ",
"No se pudieron consultar los datos de la nube: ":"Impossibile recuperare i dati dal cloud: ",
"No se pudo guardar en la nube: ":"Impossibile salvare nel cloud: ",
"No se pudo guardar en este dispositivo. Libera espacio en el navegador y vuelve a intentarlo. Los cambios siguen visibles mientras esta pantalla permanezca abierta.":"Impossibile salvare su questo dispositivo. Libera spazio nel browser e riprova. Le modifiche restano visibili finché questa schermata rimane aperta.",
"No se pudieron recuperar los datos: ":"Impossibile recuperare i dati: ",
"La cuenta de pruebas eliminada se ha desconectado de este dispositivo.":"L’account di test eliminato è stato disconnesso da questo dispositivo.",
"Error al iniciar la conexión: ":"Errore durante l’avvio della connessione: ",
"La estructura está preparada. Falta introducir la clave pública de Supabase.":"La struttura è pronta. Manca solo l’inserimento della chiave pubblica di Supabase.",
"Introduce un correo válido y una contraseña de al menos 8 caracteres.":"Inserisci un indirizzo e-mail valido e una password di almeno 8 caratteri.",
"Creando cuenta…":"Creazione dell’account…",
"No se pudo crear la cuenta: ":"Impossibile creare l’account: ",
"Cuenta creada. Revisa tu correo para confirmar el registro y después inicia sesión.":"Account creato. Controlla la tua e-mail per confermare la registrazione, poi accedi.",
"Introduce tu correo y contraseña.":"Inserisci il tuo indirizzo e-mail e la password.",
"Iniciando sesión…":"Accesso in corso…",
"No se pudo iniciar sesión: ":"Impossibile accedere: ",
"Cuenta activa: ":"Account attivo: ",
"No se pudo enviar el correo: ":"Impossibile inviare l’e-mail: ",
"Si el correo está registrado, recibirás instrucciones para restablecer la contraseña.":"Se l’indirizzo e-mail è registrato, riceverai le istruzioni per reimpostare la password.",
"No se pudo actualizar la contraseña: ":"Impossibile aggiornare la password: ",
"No se pudo cerrar sesión: ":"Impossibile uscire: ",
"Sesión cerrada. Tus datos permanecen separados en este móvil.":"Sessione chiusa. I tuoi dati restano separati su questo dispositivo.",
});
Object.assign(labels.pt,{
"¿Eliminar esta sesión completada? Esta acción no se puede deshacer.":"Eliminar esta sessão concluída? Esta ação não pode ser desfeita.",
"¿Borrar solo los registros de ejercicios? Se conservarán las sesiones, rutinas, perfil, nutrición, peso, medidas y retos.":"Apagar apenas os registos dos exercícios? As sessões, rotinas, perfil, nutrição, peso, medidas e desafios serão mantidos.",
"Sesión iniciada: ":"Sessão iniciada: ",
"Hay datos en la nube. Elige qué versión conservar. No se reemplazará nada sin tu elección.":"Foram encontrados dados na nuvem. Escolhe qual versão pretendes manter. Nada será substituído sem a tua escolha.",
"Hay datos guardados en la nube y este dispositivo no tiene el perfil cargado. Elige recuperar los datos de la nube.":"Existem dados guardados na nuvem, mas este dispositivo não tem o perfil carregado. Escolhe recuperar os dados da nuvem.",
"Sincronización activa para ":"Sincronização ativa para ",
"No se pudieron consultar los datos de la nube: ":"Não foi possível consultar os dados da nuvem: ",
"No se pudo guardar en la nube: ":"Não foi possível guardar na nuvem: ",
"No se pudo guardar en este dispositivo. Libera espacio en el navegador y vuelve a intentarlo. Los cambios siguen visibles mientras esta pantalla permanezca abierta.":"Não foi possível guardar neste dispositivo. Liberta espaço no navegador e tenta novamente. As alterações continuam visíveis enquanto este ecrã permanecer aberto.",
"No se pudieron recuperar los datos: ":"Não foi possível recuperar os dados: ",
"La cuenta de pruebas eliminada se ha desconectado de este dispositivo.":"A conta de teste eliminada foi desligada deste dispositivo.",
"Error al iniciar la conexión: ":"Erro ao iniciar a ligação: ",
"La estructura está preparada. Falta introducir la clave pública de Supabase.":"A estrutura está preparada. Falta introduzir a chave pública do Supabase.",
"Introduce un correo válido y una contraseña de al menos 8 caracteres.":"Introduz um endereço de e-mail válido e uma palavra-passe com pelo menos 8 caracteres.",
"Creando cuenta…":"A criar a conta…",
"No se pudo crear la cuenta: ":"Não foi possível criar a conta: ",
"Cuenta creada. Revisa tu correo para confirmar el registro y después inicia sesión.":"Conta criada. Verifica o teu e-mail para confirmares o registo e iniciares sessão.",
"Introduce tu correo y contraseña.":"Introduz o teu e-mail e a tua palavra-passe.",
"Iniciando sesión…":"A iniciar sessão…",
"No se pudo iniciar sesión: ":"Não foi possível iniciar sessão: ",
"Cuenta activa: ":"Conta ativa: ",
"No se pudo enviar el correo: ":"Não foi possível enviar o e-mail: ",
"Si el correo está registrado, recibirás instrucciones para restablecer la contraseña.":"Se o e-mail estiver registado, receberás instruções para redefinir a palavra-passe.",
"No se pudo actualizar la contraseña: ":"Não foi possível atualizar a palavra-passe: ",
"No se pudo cerrar sesión: ":"Não foi possível terminar sessão: ",
"Sesión cerrada. Tus datos permanecen separados en este móvil.":"Sessão terminada. Os teus dados permanecem separados neste dispositivo.",
});
const names={es:"Español",en:"English",fr:"Français",de:"Deutsch",it:"Italiano",pt:"Português"};
const supportedLanguages=["es","en","fr","de","it","pt"];
 let lang=localStorage.getItem("ge_language")||"es";
 if(!supportedLanguages.includes(lang)){lang="es";localStorage.setItem("ge_language","es");}
const originals=new WeakMap(), attrOriginals=new WeakMap();
function t(s){
 const source=String(s);
 const dictionary=labels[lang]||{};
 // Traducción por coincidencia completa: nunca sustituye fragmentos dentro de cifras,
 // nombres, macros, unidades o frases dinámicas.
 const applyVersion = value => String(value).replaceAll("{{version}}", window.GE_APP_VERSION?.label || "V");
 if(Object.prototype.hasOwnProperty.call(dictionary,source))return applyVersion(dictionary[source]);
 return applyVersion(translateFragments(translateDynamic(source),dictionary));
}
function translateFragments(source,dictionary){
 let result=source;
 const entries=Object.entries(dictionary)
  .filter(([key,value])=>key.trim().length>=3&&value!==undefined&&key!==value&&!/^\d+$/.test(key.trim()))
  .sort((a,b)=>b[0].length-a[0].length);
 const isWord=ch=>!!ch&&/[\p{L}\p{N}_]/u.test(ch);
 for(const [key,value] of entries){
  let from=0,index;
  while((index=result.indexOf(key,from))!==-1){
   const before=index>0?result[index-1]:"";
   const after=result[index+key.length]||"";
   const leftOk=!isWord(key[0])||!isWord(before);
   const rightOk=!isWord(key[key.length-1])||!isWord(after);
   if(leftOk&&rightOk){
    result=result.slice(0,index)+value+result.slice(index+key.length);
    from=index+String(value).length;
   }else from=index+key.length;
  }
 }
 return result;
}
function translate(){
 document.documentElement.lang=lang;
 const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
 let n;while(n=walker.nextNode()){if(n.parentElement&&n.parentElement.closest("#nutritionResult,#nutritionMenu,#nutritionPerMeal,#nutritionShopping"))continue;if(!originals.has(n))originals.set(n,n.nodeValue);const base=originals.get(n);const lead=(base.match(/^\s*/)||[""])[0],trail=(base.match(/\s*$/)||[""])[0],core=base.trim();const translated=lead+t(core)+trail;if(n.nodeValue!==translated)n.nodeValue=translated;}
 document.querySelectorAll("[placeholder],[title],[aria-label]").forEach(el=>{let attrs=attrOriginals.get(el);if(!attrs){attrs={};attrOriginals.set(el,attrs)}["placeholder","title","aria-label"].forEach(k=>{if(el.hasAttribute(k)&&!Object.prototype.hasOwnProperty.call(attrs,k))attrs[k]=el.getAttribute(k)});Object.entries(attrs).forEach(([k,v])=>el.setAttribute(k,t(v)));});
}
window.GymI18n={t:value=>t(String(value)),get language(){return lang;}};
function addSelector(){
 const profile=document.getElementById("profile");if(!profile||document.getElementById("geLanguage"))return;
 const card=document.createElement("div");card.className="card";card.innerHTML='<h2>Idioma</h2><div class="field"><label for="geLanguage">Selecciona el idioma de la aplicación</label><select id="geLanguage"><option value="es">🇪🇸 Español</option><option value="en">🇬🇧 English</option><option value="fr">🇫🇷 Français</option><option value="de">🇩🇪 Deutsch</option><option value="it">🇮🇹 Italiano</option><option value="pt">🇵🇹 Português</option></select></div><p class="muted" id="geLanguageHint">El cambio se guarda en este dispositivo. Puedes volver al español cuando quieras.</p>';
 profile.insertBefore(card,profile.children[1]||null);
 const select=document.getElementById("geLanguage");select.value=lang;
 select.addEventListener("change",()=>{lang=select.value;localStorage.setItem("ge_language",lang);translate();select.value=lang;window.dispatchEvent(new Event("gym-language-change"));});
}
function boot(){addSelector();translate();window.dispatchEvent(new Event("gym-language-change"));new MutationObserver(()=>{addSelector();translate()}).observe(document.body,{childList:true,subtree:true,characterData:true});}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot();

Object.assign(labels.en,{"Abrir modo supervivencia":"Open survival mode"});
Object.assign(labels.fr,{"Abrir modo supervivencia":"Ouvrir le mode survie"});
Object.assign(labels.de,{"Abrir modo supervivencia":"Überlebensmodus öffnen"});
Object.assign(labels.it,{"Abrir modo supervivencia":"Apri modalità sopravvivenza"});
Object.assign(labels.pt,{"Abrir modo supervivencia":"Abrir modo de sobrevivência"});
Object.assign(labels.es,{"Preferencia alimentaria:":"Preferencia alimentaria:","Omnívora":"Omnívora","Vegetariana":"Vegetariana","Vegana":"Vegana"});
Object.assign(labels.en,{"Preferencia alimentaria:":"Dietary preference:","Omnívora":"Omnivore","Vegetariana":"Vegetarian","Vegana":"Vegan"});
Object.assign(labels.fr,{"Preferencia alimentaria:":"Préférence alimentaire :","Omnívora":"Omnivore","Vegetariana":"Végétarienne","Vegana":"Végétalienne"});
Object.assign(labels.de,{"Preferencia alimentaria:":"Ernährungsweise:","Omnívora":"Mischkost","Vegetariana":"Vegetarisch","Vegana":"Vegan"});
Object.assign(labels.it,{"Preferencia alimentaria:":"Preferenza alimentare:","Omnívora":"Onnivora","Vegetariana":"Vegetariana","Vegana":"Vegana"});
Object.assign(labels.pt,{"Preferencia alimentaria:":"Preferência alimentar:","Omnívora":"Omnívora","Vegetariana":"Vegetariana","Vegana":"Vegana"});

Object.assign(labels.es,{"La cuenta de acceso se ha eliminado, pero no se pudo verificar que todos los registros asociados se hayan borrado en la nube. Contacta con soporte.":"La cuenta de acceso se ha eliminado, pero no se pudo verificar que todos los registros asociados se hayan borrado en la nube. Contacta con soporte."});
Object.assign(labels.en,{"La cuenta de acceso se ha eliminado, pero no se pudo verificar que todos los registros asociados se hayan borrado en la nube. Contacta con soporte.":"Your sign-in account was deleted, but we couldn't verify that all associated cloud records were removed. Contact support."});
Object.assign(labels.fr,{"La cuenta de acceso se ha eliminado, pero no se pudo verificar que todos los registros asociados se hayan borrado en la nube. Contacta con soporte.":"Le compte de connexion a été supprimé, mais nous n’avons pas pu vérifier la suppression de tous les enregistrements associés dans le cloud. Contactez l’assistance."});
Object.assign(labels.de,{"La cuenta de acceso se ha eliminado, pero no se pudo verificar que todos los registros asociados se hayan borrado en la nube. Contacta con soporte.":"Das Anmeldekonto wurde gelöscht, aber wir konnten nicht überprüfen, ob alle zugehörigen Cloud-Datensätze entfernt wurden. Bitte wende dich an den Support."});
Object.assign(labels.it,{"La cuenta de acceso se ha eliminado, pero no se pudo verificar que todos los registros asociados se hayan borrado en la nube. Contacta con soporte.":"L'account di accesso è stato eliminato, ma non è stato possibile verificare che tutti i record associati nel cloud siano stati rimossi. Contatta l'assistenza."});
Object.assign(labels.pt,{"La cuenta de acceso se ha eliminado, pero no se pudo verificar que todos los registros asociados se hayan borrado en la nube. Contacta con soporte.":"A conta de acesso foi eliminada, mas não foi possível verificar se todos os registos associados na nuvem foram removidos. Contacta o suporte."});

Object.assign(labels.en,{"Mis rutinas":"My routines","Elige el plan incorporado o crea tus propias rutinas y días. Se guardan en tu cuenta.":"Choose the built-in plan or create your own routines and training days. They are saved to your account.","Plan de entrenamiento":"Training plan","Rutinas incorporadas":"Built-in routines","Nombre de tu rutina":"Your routine name","Crear rutina":"Create routine","Renombrar rutina seleccionada":"Rename selected routine","Eliminar rutina seleccionada":"Delete selected routine","Nombre del día":"Day name","Añadir día":"Add day","Ejercicio":"Exercise","Grupo muscular":"Muscle group","Repeticiones objetivo":"Target reps","Equipo":"Equipment","Añadir ejercicio al día seleccionado":"Add exercise to selected day","Crea o selecciona una rutina propia para añadir días y ejercicios.":"Create or select a custom routine to add days and exercises.","Eliminar día":"Delete day","Quitar":"Remove","Escribe un nombre para tu rutina.":"Enter a name for your routine.","Puedes guardar hasta 20 rutinas propias.":"You can save up to 20 custom routines.","Rutina creada y guardada.":"Routine created and saved.","Selecciona una rutina propia.":"Select a custom routine.","Escribe el nuevo nombre.":"Enter the new name.","Nombre actualizado.":"Name updated.","¿Eliminar la rutina y todos sus días? Los registros históricos se conservarán.":"Delete this routine and all its days? Workout history will be kept.","Rutina eliminada. El historial de entrenamientos se conserva.":"Routine deleted. Workout history is preserved.","Añade un día primero.":"Add a day first.","Escribe el nombre del día.":"Enter a day name.","Cada rutina admite hasta 14 días.":"Each routine supports up to 14 days.","Día añadido y guardado.":"Day added and saved.","Escribe el nombre del ejercicio.":"Enter an exercise name.","Cada día admite hasta 30 ejercicios.":"Each day supports up to 30 exercises.","Ejercicio añadido y guardado.":"Exercise added and saved.","Añade ejercicios a este día antes de iniciar el entrenamiento.":"Add exercises to this day before starting the workout.","Finaliza la sesión antes de cambiar de rutina.":"Finish the session before changing routines.","Esta sesión pertenece a otra rutina o día. Finalízala antes de cambiar.":"This session belongs to another routine or day. Finish it before switching.","Añade un día a tu rutina para empezar.":"Add a day to your routine to get started.","No puedes eliminar la rutina de una sesión activa.":"You cannot delete the routine used by an active session."});
Object.assign(labels.fr,{"Mis rutinas":"Mes routines","Elige el plan incorporado o crea tus propias rutinas y días. Se guardan en tu cuenta.":"Choisissez le programme intégré ou créez vos propres routines et jours d’entraînement. Ils sont enregistrés dans votre compte.","Plan de entrenamiento":"Programme d’entraînement","Rutinas incorporadas":"Routines intégrées","Nombre de tu rutina":"Nom de votre routine","Crear rutina":"Créer une routine","Renombrar rutina seleccionada":"Renommer la routine sélectionnée","Eliminar rutina seleccionada":"Supprimer la routine sélectionnée","Nombre del día":"Nom du jour","Añadir día":"Ajouter un jour","Ejercicio":"Exercice","Grupo muscular":"Groupe musculaire","Repeticiones objetivo":"Répétitions ciblées","Equipo":"Équipement","Añadir ejercicio al día seleccionado":"Ajouter l’exercice au jour sélectionné","Crea o selecciona una rutina propia para añadir días y ejercicios.":"Créez ou sélectionnez une routine personnelle pour ajouter des jours et des exercices.","Eliminar día":"Supprimer le jour","Quitar":"Retirer","Escribe un nombre para tu rutina.":"Saisissez un nom pour votre routine.","Puedes guardar hasta 20 rutinas propias.":"Vous pouvez enregistrer jusqu’à 20 routines personnelles.","Rutina creada y guardada.":"Routine créée et enregistrée.","Selecciona una rutina propia.":"Sélectionnez une routine personnelle.","Escribe el nuevo nombre.":"Saisissez le nouveau nom.","Nombre actualizado.":"Nom mis à jour.","¿Eliminar la rutina y todos sus días? Los registros históricos se conservarán.":"Supprimer cette routine et tous ses jours ? L’historique des entraînements sera conservé.","Rutina eliminada. El historial de entrenamientos se conserva.":"Routine supprimée. L’historique des entraînements est conservé.","Añade un día primero.":"Ajoutez d’abord un jour.","Escribe el nombre del día.":"Saisissez le nom du jour.","Cada rutina admite hasta 14 días.":"Chaque routine peut contenir jusqu’à 14 jours.","Día añadido y guardado.":"Jour ajouté et enregistré.","Escribe el nombre del ejercicio.":"Saisissez le nom de l’exercice.","Cada día admite hasta 30 ejercicios.":"Chaque jour peut contenir jusqu’à 30 exercices.","Ejercicio añadido y guardado.":"Exercice ajouté et enregistré.","Añade ejercicios a este día antes de iniciar el entrenamiento.":"Ajoutez des exercices à ce jour avant de commencer l’entraînement.","Finaliza la sesión antes de cambiar de rutina.":"Terminez la séance avant de changer de routine.","Esta sesión pertenece a otra rutina o día. Finalízala antes de cambiar.":"Cette séance appartient à une autre routine ou journée. Terminez-la avant de changer.","Añade un día a tu rutina para empezar.":"Ajoutez un jour à votre routine pour commencer.","No puedes eliminar la rutina de una sesión activa.":"Vous ne pouvez pas supprimer la routine d’une séance active."});
Object.assign(labels.de,{"Mis rutinas":"Meine Trainingspläne","Elige el plan incorporado o crea tus propias rutinas y días. Se guardan en tu cuenta.":"Nutze den integrierten Plan oder erstelle eigene Trainingspläne und Trainingstage. Sie werden in deinem Konto gespeichert.","Plan de entrenamiento":"Trainingsplan","Rutinas incorporadas":"Integrierte Trainingspläne","Nombre de tu rutina":"Name deines Trainingsplans","Crear rutina":"Trainingsplan erstellen","Renombrar rutina seleccionada":"Ausgewählten Plan umbenennen","Eliminar rutina seleccionada":"Ausgewählten Plan löschen","Nombre del día":"Name des Trainingstags","Añadir día":"Tag hinzufügen","Ejercicio":"Übung","Grupo muscular":"Muskelgruppe","Repeticiones objetivo":"Ziel-Wiederholungen","Equipo":"Ausrüstung","Añadir ejercicio al día seleccionado":"Übung zum ausgewählten Tag hinzufügen","Crea o selecciona una rutina propia para añadir días y ejercicios.":"Erstelle oder wähle einen eigenen Trainingsplan, um Tage und Übungen hinzuzufügen.","Eliminar día":"Tag löschen","Quitar":"Entfernen","Escribe un nombre para tu rutina.":"Gib einen Namen für deinen Trainingsplan ein.","Puedes guardar hasta 20 rutinas propias.":"Du kannst bis zu 20 eigene Trainingspläne speichern.","Rutina creada y guardada.":"Trainingsplan erstellt und gespeichert.","Selecciona una rutina propia.":"Wähle einen eigenen Trainingsplan aus.","Escribe el nuevo nombre.":"Gib den neuen Namen ein.","Nombre actualizado.":"Name aktualisiert.","¿Eliminar la rutina y todos sus días? Los registros históricos se conservarán.":"Diesen Trainingsplan und alle Tage löschen? Der Trainingsverlauf bleibt erhalten.","Rutina eliminada. El historial de entrenamientos se conserva.":"Trainingsplan gelöscht. Der Trainingsverlauf bleibt erhalten.","Añade un día primero.":"Füge zuerst einen Tag hinzu.","Escribe el nombre del día.":"Gib den Namen des Tages ein.","Cada rutina admite hasta 14 días.":"Jeder Trainingsplan unterstützt bis zu 14 Tage.","Día añadido y guardado.":"Tag hinzugefügt und gespeichert.","Escribe el nombre del ejercicio.":"Gib den Namen der Übung ein.","Cada día admite hasta 30 ejercicios.":"Jeder Tag unterstützt bis zu 30 Übungen.","Ejercicio añadido y guardado.":"Übung hinzugefügt und gespeichert.","Añade ejercicios a este día antes de iniciar el entrenamiento.":"Füge diesem Tag Übungen hinzu, bevor du das Training startest.","Finaliza la sesión antes de cambiar de rutina.":"Beende das Training, bevor du den Trainingsplan wechselst.","Esta sesión pertenece a otra rutina o día. Finalízala antes de cambiar.":"Diese Einheit gehört zu einem anderen Trainingsplan oder Tag. Beende sie vor dem Wechsel.","Añade un día a tu rutina para empezar.":"Füge deinem Trainingsplan einen Tag hinzu, um zu beginnen.","No puedes eliminar la rutina de una sesión activa.":"Der Trainingsplan einer aktiven Einheit kann nicht gelöscht werden."});
Object.assign(labels.it,{"Mis rutinas":"Le mie routine","Elige el plan incorporado o crea tus propias rutinas y días. Se guardan en tu cuenta.":"Usa il programma integrato oppure crea le tue routine e i tuoi giorni di allenamento. Verranno salvati nel tuo account.","Plan de entrenamiento":"Programma di allenamento","Rutinas incorporadas":"Routine integrate","Nombre de tu rutina":"Nome della tua routine","Crear rutina":"Crea routine","Renombrar rutina seleccionada":"Rinomina la routine selezionata","Eliminar rutina seleccionada":"Elimina la routine selezionata","Nombre del día":"Nome del giorno","Añadir día":"Aggiungi giorno","Ejercicio":"Esercizio","Grupo muscular":"Gruppo muscolare","Repeticiones objetivo":"Ripetizioni obiettivo","Equipo":"Attrezzatura","Añadir ejercicio al día seleccionado":"Aggiungi esercizio al giorno selezionato","Crea o selecciona una rutina propia para añadir días y ejercicios.":"Crea o seleziona una routine personale per aggiungere giorni ed esercizi.","Eliminar día":"Elimina giorno","Quitar":"Rimuovi","Escribe un nombre para tu rutina.":"Inserisci un nome per la routine.","Puedes guardar hasta 20 rutinas propias.":"Puoi salvare fino a 20 routine personali.","Rutina creada y guardada.":"Routine creata e salvata.","Selecciona una rutina propia.":"Seleziona una routine personale.","Escribe el nuevo nombre.":"Inserisci il nuovo nome.","Nombre actualizado.":"Nome aggiornato.","¿Eliminar la rutina y todos sus días? Los registros históricos se conservarán.":"Eliminare questa routine e tutti i suoi giorni? Lo storico degli allenamenti verrà conservato.","Rutina eliminada. El historial de entrenamientos se conserva.":"Routine eliminata. Lo storico degli allenamenti è conservato.","Añade un día primero.":"Aggiungi prima un giorno.","Escribe el nombre del día.":"Inserisci il nome del giorno.","Cada rutina admite hasta 14 días.":"Ogni routine supporta fino a 14 giorni.","Día añadido y guardado.":"Giorno aggiunto e salvato.","Escribe el nombre del ejercicio.":"Inserisci il nome dell’esercizio.","Cada día admite hasta 30 ejercicios.":"Ogni giorno supporta fino a 30 esercizi.","Ejercicio añadido y guardado.":"Esercizio aggiunto e salvato.","Añade ejercicios a este día antes de iniciar el entrenamiento.":"Aggiungi esercizi a questo giorno prima di iniziare l’allenamento.","Finaliza la sesión antes de cambiar de rutina.":"Termina la sessione prima di cambiare routine.","Esta sesión pertenece a otra rutina o día. Finalízala antes de cambiar.":"Questa sessione appartiene a un’altra routine o giorno. Terminala prima di cambiare.","Añade un día a tu rutina para empezar.":"Aggiungi un giorno alla routine per iniziare.","No puedes eliminar la rutina de una sesión activa.":"Non puoi eliminare la routine di una sessione attiva."});
Object.assign(labels.pt,{"Mis rutinas":"As minhas rotinas","Elige el plan incorporado o crea tus propias rutinas y días. Se guardan en tu cuenta.":"Usa o plano incluído ou cria as tuas próprias rotinas e dias de treino. Ficam guardados na tua conta.","Plan de entrenamiento":"Plano de treino","Rutinas incorporadas":"Rotinas incluídas","Nombre de tu rutina":"Nome da tua rotina","Crear rutina":"Criar rotina","Renombrar rutina seleccionada":"Mudar o nome da rotina selecionada","Eliminar rutina seleccionada":"Eliminar rotina selecionada","Nombre del día":"Nome do dia","Añadir día":"Adicionar dia","Ejercicio":"Exercício","Grupo muscular":"Grupo muscular","Repeticiones objetivo":"Repetições alvo","Equipo":"Equipamento","Añadir ejercicio al día seleccionado":"Adicionar exercício ao dia selecionado","Crea o selecciona una rutina propia para añadir días y ejercicios.":"Cria ou seleciona uma rotina própria para adicionar dias e exercícios.","Eliminar día":"Eliminar dia","Quitar":"Remover","Escribe un nombre para tu rutina.":"Escreve um nome para a tua rotina.","Puedes guardar hasta 20 rutinas propias.":"Podes guardar até 20 rotinas próprias.","Rutina creada y guardada.":"Rotina criada e guardada.","Selecciona una rutina propia.":"Seleciona uma rotina própria.","Escribe el nuevo nombre.":"Escreve o novo nome.","Nombre actualizado.":"Nome atualizado.","¿Eliminar la rutina y todos sus días? Los registros históricos se conservarán.":"Eliminar esta rotina e todos os seus dias? O histórico dos treinos será mantido.","Rutina eliminada. El historial de entrenamientos se conserva.":"Rotina eliminada. O histórico dos treinos é mantido.","Añade un día primero.":"Adiciona primeiro um dia.","Escribe el nombre del día.":"Escreve o nome do dia.","Cada rutina admite hasta 14 días.":"Cada rotina permite até 14 dias.","Día añadido y guardado.":"Dia adicionado e guardado.","Escribe el nombre del ejercicio.":"Escreve o nome do exercício.","Cada día admite hasta 30 ejercicios.":"Cada dia permite até 30 exercícios.","Ejercicio añadido y guardado.":"Exercício adicionado e guardado.","Añade ejercicios a este día antes de iniciar el entrenamiento.":"Adiciona exercícios a este dia antes de iniciar o treino.","Finaliza la sesión antes de cambiar de rutina.":"Termina o treino antes de mudar de rotina.","Esta sesión pertenece a otra rutina o día. Finalízala antes de cambiar.":"Esta sessão pertence a outra rotina ou dia. Termina-a antes de mudar.","Añade un día a tu rutina para empezar.":"Adiciona um dia à tua rotina para começar.","No puedes eliminar la rutina de una sesión activa.":"Não podes eliminar a rotina de uma sessão ativa."});

Object.assign(labels.es,{"Ej. Torso y pierna":"Ej. Torso y pierna"});
Object.assign(labels.en,{"Ej. Torso y pierna":"E.g. Upper and lower body"});
Object.assign(labels.fr,{"Ej. Torso y pierna":"Ex. Haut et bas du corps"});
Object.assign(labels.de,{"Ej. Torso y pierna":"z. B. Ober- und Unterkörper"});
Object.assign(labels.it,{"Ej. Torso y pierna":"Es. Parte superiore e inferiore"});
Object.assign(labels.pt,{"Ej. Torso y pierna":"Ex.: Tronco e pernas"});

Object.assign(labels.es,{"Ej. Lunes · Torso":"Ej. Lunes · Torso","Ej. Press de pecho":"Ej. Press de pecho","Ej. Pecho":"Ej. Pecho"});
Object.assign(labels.en,{"Ej. Lunes · Torso":"E.g. Monday · Upper body","Ej. Press de pecho":"E.g. Chest press","Ej. Pecho":"E.g. Chest"});
Object.assign(labels.fr,{"Ej. Lunes · Torso":"Ex. Lundi · Haut du corps","Ej. Press de pecho":"Ex. Presse pectorale","Ej. Pecho":"Ex. Pectoraux"});
Object.assign(labels.de,{"Ej. Lunes · Torso":"z. B. Montag · Oberkörper","Ej. Press de pecho":"z. B. Brustpresse","Ej. Pecho":"z. B. Brust"});
Object.assign(labels.it,{"Ej. Lunes · Torso":"Es. Lunedì · Parte superiore","Ej. Press de pecho":"Es. Pressa per pettorali","Ej. Pecho":"Es. Pettorali"});
Object.assign(labels.pt,{"Ej. Lunes · Torso":"Ex.: Segunda-feira · Tronco","Ej. Press de pecho":"Ex.: Press de peito","Ej. Pecho":"Ex.: Peitorais"});
})();
