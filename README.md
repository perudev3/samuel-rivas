# Samuel Rivas — Landing de portafolio

Landing personal de Samuel Rivas, desarrollador web y móvil (Piura, Perú). Está pensada para mostrar su trabajo y llevar a los visitantes a **WhatsApp**.

## Tecnologías
HTML5, CSS3 y JavaScript vanilla. Sin frameworks ni build: se publica tal cual.

## Estructura
```
index.html        Contenido de la página
styles.css        Estilos (tokens de diseño al inicio, responsive al final)
script.js         Menú móvil, botón flotante de WhatsApp y animaciones
assets/           favicon.svg, og.png (vista previa al compartir) y, opcional, samuel.jpg
manifest.webmanifest, sw.js   PWA instalable (service worker con caché)
```

## Cómo personalizarla
- **Número de WhatsApp:** busca y reemplaza `51940182733` en `index.html` (y el texto visible `+51 940 182 733`). Cada botón lleva un mensaje prellenado en la parte `?text=` del enlace.
- **Tu foto:** guarda una foto cuadrada (mínimo 600 px) como `assets/samuel.jpg`; aparece sola en la sección "Sobre mí". Si no existe, se muestran las iniciales.
- **Proyectos:** cada uno es un bloque `<article class="project">`. KioPOS y Piura Alerta usan capturas automáticas; si no cargan, se muestra una ilustración. Para fijar tu propia captura, guárdala en `assets/`, cambia el `src` y quita el atributo `data-shot`.
- **Experiencia:** la gráfica de "Proyectos por año" está en `index.html` (valores `--v`). Para añadir tus puestos reales (empresa, cargo y años), usa el comentario marcado dentro de la sección `#experiencia`.
- **Servicios, preguntas frecuentes y textos:** edítalos directamente en `index.html`.
- **URL pública:** `canonical`, `og:url` y `og:image` apuntan a `https://perudev3.github.io/samuel-rivas/`. Si usas dominio propio, cámbialos.

## Publicación con GitHub Pages
1. En el repositorio, entra a **Settings → Pages**.
2. En **Build and deployment**, selecciona **Deploy from a branch**.
3. Selecciona la rama **main** y la carpeta **/(root)**.
4. Guarda. La web estará disponible en: https://perudev3.github.io/samuel-rivas/
