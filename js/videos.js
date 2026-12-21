/* =========================================================
   AMEMOS · VIDEOS
   Aquí se conectan los videos de cada contexto.

   CÓMO AGREGAR UN VIDEO:
   1. Sube el video a YouTube como "No listado".
   2. Copia su enlace (Compartir → Copiar), por ejemplo:
      https://youtu.be/AbCdEfGhIjK
   3. Pégalo entre las comillas del contexto que corresponde.
   4. Si quieres, cambia la duración que se muestra en la portada.

   Si un video queda vacío (""), la portada se ve igual,
   y al tocarla aparece el aviso "Video disponible pronto".

   (Si algún día prefieres usar un archivo propio en vez de
   YouTube, puedes escribir su ruta, por ejemplo
   "videos/silla-cama.mp4", y también funciona.)
   ========================================================= */
var VIDEOS = {

  /* ----- TRANSFERENCIAS (cada una tiene dos videos: ida y vuelta) ----- */
  "silla-taza-de-bano-1": { enlace: "https://youtu.be/uRtkAQyI62Y", duracion: "1:13" },  // Pasar a la taza
  "silla-taza-de-bano-2": { enlace: "https://youtu.be/G_FQAWN3krE", duracion: "0:43" },  // Volver a la silla

  "silla-cama-1":         { enlace: "https://youtu.be/KvYJoyJbFbo", duracion: "1:04" },  // Pasar a la cama
  "silla-cama-2":         { enlace: "https://youtu.be/_2VMYNPb6sI", duracion: "1:00" },  // Volver a la silla

  "silla-ducha-1":        { enlace: "https://youtu.be/yCbByN_2mOI", duracion: "1:20" },  // Pasar a la ducha
  "silla-ducha-2":        { enlace: "https://youtu.be/OwYuVxGfn-w", duracion: "0:36" },  // Volver a la silla

  "silla-asiento-1":      { enlace: "https://youtu.be/O0O6Gdvmwc0", duracion: "1:24" },  // Pasar al asiento
  "silla-asiento-2":      { enlace: "https://youtu.be/gHmHgEM8jXI", duracion: "1:00" },  // Volver a la silla

  "silla-auto-1":         { enlace: "https://youtu.be/R_1ijUembyI", duracion: "1:32" },  // Subir al auto
  "silla-auto-2":         { enlace: "https://youtu.be/ZYEWvON9640", duracion: "1:22" },  // Volver a la silla

  /* ----- MOVILIDAD ----- */
  "terreno-plano":        { enlace: "https://youtu.be/ffz8eES-PmY", duracion: "0:35" },
  "puertas":              { enlace: "https://youtu.be/PuTYWmfzdqc", duracion: "0:40" },
  "terreno-obstruido":    { enlace: "https://youtu.be/-pS6_eBd_-c", duracion: "0:34" },

  "desnivel-1":           { enlace: "https://youtu.be/P3_WtHlr9Ms", duracion: "0:39" },  // Subir
  "desnivel-2":           { enlace: "https://youtu.be/OHoS5c_NQk4", duracion: "0:36" },  // Bajar

  "rampa-1":              { enlace: "https://youtu.be/Q-t2PPP89-0", duracion: "0:21" },  // Subir
  "rampa-2":              { enlace: "https://youtu.be/b9qCnoj37ig", duracion: "0:23" }   // Bajar
};
