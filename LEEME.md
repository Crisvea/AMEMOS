# AMEMOS · El buen cuidado — cómo editar la web

Esta carpeta es la web completa. Para verla en tu computador, abre **index.html** con doble clic (se abre en el navegador).

## Qué hay en cada carpeta

| Carpeta / archivo | Qué es |
|---|---|
| `index.html` | Página de inicio (landing) |
| `asistencia-cotidiana.html` | Asistencia cotidiana (Lo básico, Maniobras, Movilidad, Transferencias) |
| `contexto-….html` | Las 10 vistas de contexto (por ejemplo `contexto-silla-cama.html`) |
| `conocer-la-ame.html`, `cuidado-fisico.html`, `tu-autocuidado.html`, `paginas-de-interes.html` | El resto de las páginas |
| `css/estilos.css` | El diseño: colores, tamaños, espacios |
| `js/videos.js` | **Aquí se conectan los videos de YouTube** |
| `img/` | Fotos e ilustraciones |
| `js/iconos.js`, `js/sitio.js`, `fuentes/` | Íconos, funcionamiento y tipografías (no hace falta tocarlos) |

## Cambiar un texto

1. Abre la página (el archivo `.html`) con un editor de texto. Recomendado: **Visual Studio Code** (gratis). En GitHub también puedes editar directo con el ícono de lápiz.
2. Busca el texto que quieres cambiar (Ctrl + F o Cmd + F). Cada bloque está marcado con un título en mayúsculas, por ejemplo `<!-- ============ BLOQUE 1 · LO BÁSICO ============ -->`.
3. Cambia **solo las palabras**, sin borrar lo que está entre `<` y `>`.
   - `<strong>…</strong>` = negrita.
   - `<br>` = salto de línea.
4. Guarda y recarga la página en el navegador.

## Poner fotos e ilustraciones

Cada cuadro gris ya tiene un nombre de archivo asignado. Guarda la foto **con ese nombre exacto** dentro de la carpeta `img` y aparecerá sola, recortada para llenar el cuadro. Usa JPG de unos 1.600 px de ancho y comprímela en [squoosh.app](https://squoosh.app) (gratis) para que la web cargue rápido.

| Dónde va | Nombre del archivo |
|---|---|
| Portada de la landing | `img/landing-hero.jpg` |
| Tarjeta Movilidad (landing) | `img/landing-movilidad.jpg` |
| Tarjeta Transferencias (landing) | `img/landing-transferencias.jpg` |
| Tarjeta Tu autocuidado (landing) | `img/landing-autocuidado.jpg` |
| Tarjeta Cuidado físico (landing) | `img/landing-cuidado-fisico.jpg` |
| Foto de la postura (Lo básico) | `img/lo-basico-postura.jpg` |
| Cuidado físico · acostada de lado | `img/cuidado-fisico-de-lado.jpg` |
| Cuidado físico · estirar una pierna | `img/cuidado-fisico-estirar.jpg` |
| Cuidado físico · revisar la piel | `img/cuidado-fisico-piel.jpg` |
| Tu autocuidado · tomando un respiro | `img/autocuidado-respiro.jpg` |
| Tu autocuidado · familias conversando | `img/autocuidado-familias.jpg` |
| Tarjetas de los contextos | `img/contextos/silla-cama.jpg`, `img/contextos/terreno-plano.jpg`, etc. (mismo nombre que la página del contexto, sin "contexto-") |
| Cuadros del video en los pasos | `img/contextos/silla-cama-1-paso-1.jpg` (contexto, opción 1 o 2 del selector, número de paso). En los contextos sin selector: `img/contextos/terreno-plano-paso-1.jpg` |

**Los números sobre la foto de Lo básico:** cuando pongas la foto, puede que tengas que moverlos. En `asistencia-cotidiana.html`, busca `numero punto` y cambia los valores `left` (horizontal, en %) y `top` (vertical, en %).

## Conectar los videos

Abre `js/videos.js` y pega el enlace de YouTube de cada video entre las comillas que corresponden. Ahí mismo puedes cambiar la duración que aparece en la portada. Mientras un video no tenga enlace, al tocar la portada aparece "Video disponible pronto".

Los botones "En el video: 0:16" de los pasos reproducen el video desde ese momento. Si cambian los tiempos, edítalos en la página del contexto: busca `data-segundos="16"` y cambia el número (en segundos) y el texto que se ve.

## Cambiar un color

Abre `css/estilos.css`. Al principio están todos los colores, por ejemplo `--movilidad: #7C88FF;`. Cambia el código y el color cambia en toda la web.

## Publicar en GitHub Pages (gratis)

1. Crea una cuenta en [github.com](https://github.com).
2. Arriba a la derecha toca **+** → **New repository**. Nombre: `amemos`. Déjalo en **Public** y toca **Create repository**.
3. En la página del repositorio toca **uploading an existing file**. Arrastra **todo el contenido de esta carpeta** (no la carpeta, sino lo que tiene adentro). Abajo toca **Commit changes**.
4. Ve a **Settings** → **Pages**. En "Branch" elige **main** y **/(root)**, y toca **Save**.
5. Espera uno o dos minutos. Tu web quedará en `https://TU-USUARIO.github.io/NOMBRE-DEL-REPOSITORIO/` (la tuya: https://crisvea.github.io/AMEMOS/).

Para corregir algo después: abre el archivo en GitHub, toca el lápiz, cambia y toca **Commit changes**. La web se actualiza sola en uno o dos minutos. Para agregar fotos: entra a la carpeta `img` en GitHub → **Add file** → **Upload files**.
