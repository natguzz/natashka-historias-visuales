# NATASHKA — Historias Visuales

Portafolio fotográfico y plataforma editorial de moda con base en Santa Cruz de la Sierra, Bolivia.

El proyecto presenta una estética editorial contemporánea, minimalista y sofisticada sobre fondo negro profundo (`#101010`), inspirada en revistas de moda y portafolios de fotografía profesional, con blanco cálido (`#F5F3EF`), acentos en rojo vino (`#722F3E`) y detalles en gris medio (`#777777`).

## Objetivo del sitio web

Dar visibilidad al trabajo fotográfico de **Natalia Guzmán** en coberturas de pasarela, backstage, fitting, sesiones editoriales y retratos, ofreciendo una vitrina visual cuidada para conectar con diseñadores, modelos, marcas de moda y organizadores de eventos y generar oportunidades de colaboración.

## Estructura de archivos

```text
natashka-historias-visuales/
├── index.html        # Página de inicio (Portada, Manifiesto, Trabajos destacados, Sobre mí, Contacto y Footer)
├── portafolio.html   # Galería editorial con filtros por categoría (Pasarela, Backstage, Editoriales) y Lightbox
├── proyectos.html    # Presentación de coberturas de eventos, sesiones y colaboraciones
├── sobre-mi.html     # Perfil de Natalia Guzmán, mirada fotográfica, enfoque documental y trayectoria
├── contacto.html     # Formulario de consultas con validación en cliente y metodología de trabajo
├── style.css         # Hoja de estilos compartida (paleta oficial, tipografía editorial y diseño responsive)
├── script.js         # Interacciones (menú móvil, filtros, Lightbox accesible, validación y animaciones sutiles)
├── images/           # Carpeta destinada a las fotografías propias del portafolio
└── README.md         # Documentación del proyecto
```

## Tecnologías utilizadas

- **HTML5:** estructura semántica accesible en cinco páginas independientes.
- **CSS3:** variables de identidad, CSS Grid asimétrico, Flexbox, `aspect-ratio`, diseño adaptable (escritorio, tablet y móvil) y soporte para `prefers-reduced-motion`.
- **JavaScript (Vanilla ES6+):** menú móvil accesible, filtros dinámicos por categoría, visor Lightbox con navegación por teclado, validación del formulario de contacto y carga progresiva.
- **Tipografías:** *Cormorant Garamond* (titulares editoriales) y *Manrope* (navegación, etiquetas y textos) cargadas mediante Google Fonts.

## Cómo visualizarlo localmente

1. Descarga o clona este repositorio en tu computadora.
2. Abre la carpeta del proyecto:
   - **Opción directa:** haz doble clic sobre `index.html` para abrirlo en tu navegador web.
   - **Con recarga automática (recomendado):** abre la carpeta en **Visual Studio Code**, instala la extensión **Live Server** y haz clic en **Go Live**.
   - **Con servidor local:** desde la terminal dentro de la carpeta del proyecto puedes ejecutar `npx serve` o `python -m http.server 8000` y visitar `http://localhost:8000`.

## Publicación en GitHub Pages

Todas las rutas de estilos, scripts, páginas e imágenes son relativas (sin barra inicial `/`), por lo que el sitio funciona tanto en la raíz de un dominio personalizado como en una URL de proyecto de GitHub Pages (`https://<tu-usuario>.github.io/<nombre-del-repositorio>/`).

## Pendientes de contenido propio

- Incorporar las fotografías adicionales pendientes y el logotipo (`images/logo-natashka.svg` o `.png`) dentro de `images/` y descomentar las etiquetas `<img>` en los archivos HTML.
- Agregar el correo oficial y enlaces de redes sociales en `index.html` y `contacto.html`.
- Integrar el formulario de `contacto.html` con un servicio externo de envío (como Formspree, Web3Forms, EmailJS o un backend propio).
