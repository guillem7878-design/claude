# Traspaso: plan de gimnasio de Guillem (para continuar en una sesión local)

Este documento resume todo lo trabajado en la conversación anterior. Léelo entero antes de hacer nada.

## 1. Cómo trabajar con Guillem
- Escribe siempre en **español**, claro y directo, sin texto de relleno.
- **Todo basado en evidencia científica** (cita estudios cuando decidas algo: Pelland 2025, Remmert 2025, Schoenfeld, Morton 2018, Helms 2014, Maeo 2021/2023, Pedrosa 2023, Robinson 2024, Refalo 2024, Kinoshita 2023, Bickel 2011, Murphy y Koehler 2022…).
- **Avisa SIEMPRE antes si algo cuesta dinero** (se enfadó con razón porque athletedata resultó ser de pago y se le avisó tarde).
- Quiere que todo sea **automático** y que no le pidas cosas salvo decisiones importantes.
- Sé honesto: si algo no se ha podido probar, dilo.

## 2. Perfil
- Hombre, 20 años, 180 cm, 90 kg. iPhone 16. Ordenador Windows (DESKTOP-75L3JM2).
- Fitbit → app **Google Health** → ya sincroniza con **Apple Health**.
- Objetivo: **perder grasa y ganar músculo** (recomposición). Duerme ~7 h. Entrena cerca del fallo. Come sin contar (usa la foto del plato de la app).
- Sin lesiones. Gimnasio con de todo. Horarios variables. Sesiones de hasta 1:30. **Cardio aparte** (no en la rutina).
- **Empieza el viernes 18-12-2026.** Fotos del físico prometidas para el **jueves 17-12**.
- Cuenta de Google que usa: **guillem7878@gmail.com** (Google Drive conectado a Claude con esta cuenta).

## 3. Plan de entreno (ya implementado en la app)
- Prioridades: **bíceps, tríceps y espalda**. Piernas: buena genética, isquios y gemelos en mantenimiento.
- Volumen semanal (series directas + 0,5 por indirectas): prioritarios **16-18 (nunca más de 20)**; resto **8-12**. Máximo ~7-11 series por músculo y sesión.
- **NO hace:** press banca, hip thrust, peso muerto rumano, crunch en polea. Press militar **solo en máquina**.
- Plan según días elegidos cada semana en la app: 2 días (fa,fb) · 3 días (f1,f2,f3) · **4 días recomendado (Torso A, Pierna A, Torso B, Pierna B)** · 5 días (ua, la5, ub, lb5, ar = "Brazos, espalda y hombro").
- 4 días: espalda 15, bíceps 18,5, tríceps 16, pecho 9, deltoide lateral 8, posterior 11,5, cuádriceps 12, glúteo 8,5, isquios 8, gemelos 6.
- 5 días: espalda 18, bíceps 18, tríceps 17, pecho 12, lateral 12, isquios 8, gemelos 7.
- Progresión: doble progresión automática, bloques de 6 semanas (S1 RIR 3, S2-3 RIR 2, S4 RIR 1, S5 RIR 0-1, S6 descarga con mitad de series, se puede saltar). Estancamiento 3 semanas → bajar 10 %.

## 4. Nutrición
- Déficit para perder **0,5 % del peso/semana**. Proteína **2 g/kg** (~180 g). Grasa ≥ 25 %. Resto hidratos.
- La app empieza con fórmula Mifflin y, con ≥ 10 días registrados en ≥ 13 días, pasa a **gasto real** (peso vs. ingesta).
- Pasos objetivo 10.000/día. Cardio ~120 min/semana, aparte.

## 5. La app (artifact de Claude)
- URL: https://claude.ai/artifact/3jL7ZavrV5k5iqvY99MB3X · slug `161b4b67-7a98-421f-9df7-d101b00694da` · título "Mi plan de gimnasio".
- Código: `gym/index.html` de este repositorio (rama `claude/laughing-wright-j05ewa`). Es un único HTML.
- Publicar cambios: herramienta `publish_files` del conector de artifacts con `base_version` = versión en vivo (consúltala con `get_artifact`; la última publicada fue `1797335464-a6f4`).
- Capacidades declaradas: `db`, `sample` (imágenes), `assets`, `mcp` (Google Drive: `search_files`, `read_file_content`). Para añadir una capacidad: primero `declare_capabilities`, luego publicar el código.
- Datos (colección db): `sessions`, `weights`, `checkins`, `days` (por fecha: comidas, `steps`, `sleep`, `cardio`, `auto`), `favs`, `profile` (doc `me`).
- Pestañas: **Hoy** (botón empezar entreno arriba, tarjeta "Tu día" con tubos, pasos, sueño, cardio), **Entreno** (modo gimnasio en vivo, plan, días/semana), **Comida** (IA con foto y gramos editables), **Progreso** (análisis corporal con silueta y zonas de calor, gráficas, fuerza, perfil).
- Análisis corporal: `ME().scan` = lista de `{date, mode:'base'|'cambio', bf, zones:{clave:-2..2}, summary, notes:{clave:texto}}`. Claves: hombros, pecho, biceps, triceps, antebrazos, abdomen, cintura, trapecio, dorsales, lumbar, gluteos, cuadriceps, isquios, gemelos. Rellenar tras sus fotos, de forma realista y conservadora; % grasa siempre en rango.
- Estilo pedido: iOS, limpio, poco texto, sin citas visibles en la app.

## 6. Sincronización automática de pasos y sueño (EN CURSO — es lo siguiente)
Diseño (gratis): **Apple Health → atajo del iPhone → Google Apps Script (web app) → archivo `gym-fitbit.json` en el Drive de guillem7878@gmail.com → la app lo lee con el conector Google Drive.**
- La parte de la app **ya está hecha y publicada**: al abrirla busca `gym-fitbit.json`, lee `{"v":1,"updated":ISO,"days":{"AAAA-MM-DD":{"steps","sleep","weight"}}}` y rellena los días (marca `auto`; si el usuario corrige a mano, se respeta su valor).
- Falta:
  1. **Apps Script**: en script.google.com con guillem7878@gmail.com, proyecto "Sync gym Fitbit" con el código de `gym/sync/fitbit-sync.gs`. **Cambia `CLAVE` por una clave aleatoria nueva** (la misma irá en el atajo). Ejecutar `probar` para dar permisos (Configuración avanzada → Ir a proyecto no seguro → Permitir). Implementar → Aplicación web, Ejecutar como **Yo**, Acceso **Cualquier usuario**. Guardar la URL `/exec`.
  2. **Atajo "Sync gym" en el iPhone** (hay que crearlo en el iPhone; Windows no puede):
     1. Buscar muestras de salud: Pasos; Fecha de inicio *es hoy*; Fuente *es* Google Health (para no contar doble con el iPhone).
     2. Calcular estadísticas: Suma → Redondear número: unidades → Establecer variable **Pasos**.
     3. Buscar muestras de salud: Análisis del sueño; Fecha de finalización *es hoy*; Valor *no es* En cama; Valor *no es* Despierto; Fuente *es* Google Health.
     4. Repetir con cada: Obtener tiempo entre fechas (Fecha de inicio y Fecha de finalización del elemento) en minutos.
     5. Calcular estadísticas: Suma de resultados → Calcular ÷ 60 → Redondear a centésimas → Establecer variable **Sueno**.
     6. Formatear fecha: fecha actual, personalizado `yyyy-MM-dd`.
     7. Texto: `URL_EXEC?k=CLAVE&d=[Fecha formateada]&steps=[Pasos]&sleep=[Sueno]` → Obtener contenido de URL.
     8. Ejecutarlo una vez a mano (permiso de Salud). Debe responder `{"ok":true,...}`.
  3. **Automatizaciones** (Atajos → Automatización): al **abrir la app Claude** → ejecutar inmediatamente; y **cada día a las 23:00**. (Con el iPhone bloqueado iOS no deja leer Salud.)
  4. Abrir la app → permitir Google Drive → la tarjeta de pasos debe decir "Auto · Fitbit". Comparar la primera noche con Google Health.
- Nota: existe un `gym-fitbit.json` de prueba en el Drive antiguo de la universidad; no se usa.

## 6b. Estado a 20-12-2026
- Pasos: llegan solos desde el 16-12 (el script desplegado acepta `steps`, `sleep`, `weight` e `ysteps`).
- **Sueño: nunca ha llegado** al archivo; hay que revisar la parte del sueño del atajo.
- **Pulso en reposo (`rhr`)**: la app ya lo lee y lo muestra (tarjeta + aviso si sube ≥5 lpm sobre la media de 4 semanas). Falta añadir al script las 2 líneas de `rhr` (ver `gym/sync/fitbit-sync.gs`), publicar una **versión nueva de la misma implementación** (Gestionar implementaciones → editar → Nueva versión, así la URL no cambia) y añadir el pulso al atajo (`&rhr=`).
- La app ya solo permite **un entreno al día**: cuando hay una sesión con fecha de hoy, la tarjeta de Hoy pasa a "Entreno de hoy completado" y no deja iniciar otro.

## 7. Pendiente después
- Jueves: analizar fotos (frente, lado, espalda, relajado y contraído) y escribir el primer `scan` en `profile/me`.
- Ofrecido y no respondido: añadir **medidas** de brazo, pecho y hombros (mensual).
- Revisión de progreso cuando lo pida ("revisa mi progreso"), cada 3-4 semanas.
- No probado en real: foto del plato con IA, subida de GIF propio por ejercicio.


## 10. Revisión general (27-12-2026) — manda sobre lo anterior si hay contradicción
- **Guardado:** `put/del` escriben en una cola (`OUT`, localStorage `gym.out`) y se fusionan campo a campo (`mergeDoc`) con el documento de la nube. Las colecciones se leen con `onSnapshot`. No volver a escribir documentos enteros desde una copia local: así se perdió una comida.
- **Pasos a medias:** `auto.part` marca los días cuyo último envío fue antes de las 21 h; no cuentan para la media de pasos. Solución de fondo: que el atajo envíe también los pasos de ayer (`&ysteps=`), que el script de este repositorio ya admite.
- **Gasto real:** solo días completos (`fullDay`: comida + cena y 1.100 kcal o más), regresión lineal del peso, 8 pesajes o más en 13 días o más, y límite de ±20 % sobre la fórmula.
- **Progresión:** todas las series con el mismo peso. Si hubo pesos distintos, propone el más alto que llegó al mínimo de reps.
- **RIR:** `RIRC[semana] = [básicos, aislamiento]`; es el único sitio donde se define.
- **Rutina:** remo con pecho apoyado al principio de Pierna B; gemelos en 3 días (6 series); 2 días recortado.
- **Comida:** todo sin gluten (así lo apunta siempre); menús y «Proteína rápida» con pesos en crudo para carne y pescado.
- **Semanas:** todo va por semana natural, de lunes a domingo (`wkOf`, `roundSess`). `session.wk` cuenta un entreno en otra semana (solo el del 20-12). El domingo se pregunta por la semana siguiente. `nextDay` evita dos días seguidos de torso o brazos si puede meter pierna.
- **Registro de comida:** solo con IA (texto o foto), a petición suya. Se quitaron buscador, favoritos, «Copiar de ayer» y «Proteína rápida»; no volver a ponerlos.
- **Resumen semanal:** `weekReport`/`weekText`/`weekSheet`; sale en Hoy de domingo a martes y se guarda en Progreso. La primera semana (21-27 dic) fue para encontrar pesos: bajar respecto a ella no cuenta como empeorar.
- **Entreno en vivo:** `warmUp` (calentamiento) y `draft.swap` (cambio de ejercicio solo por hoy, `altsFor`, `NOALT` = los que no hace).
- **Pruebas:** al recargar, usar http; con file:// Chromium puede perder localStorage.
- **Días por semana:** solo 3, 4 o 5; nunca 2 (petición suya).
