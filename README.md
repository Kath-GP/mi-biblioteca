# Mi Biblioteca

Una estantería virtual oscura para registrar tus lecturas. Proyecto estático hecho con HTML, CSS y JavaScript; no necesita instalar dependencias ni servidor.

## Verlo en tu computadora
1. Descarga o clona este repositorio.
2. Abre `index.html` en tu navegador.

## Publicarlo en GitHub Pages
1. Crea un repositorio en GitHub, por ejemplo `mi-biblioteca`.
2. Sube `index.html`, `styles.css`, `script.js` y `README.md` a la rama `main`.
3. En el repositorio, entra en **Settings → Pages**.
4. En **Build and deployment**, selecciona **Deploy from a branch**.
5. Selecciona la rama `main` y la carpeta `/ (root)`, y guarda.
6. GitHub te mostrará la URL pública de tu sitio.

## Funciones
- 20 libros ficticios de ejemplo.
- Lomos con efecto de giro para revelar portadas minimalistas.
- Línea temporal de enero a diciembre y estantería con scroll horizontal.
- Selector en la portada principal para mostrar los libros de un solo año a la vez, sin mezclar lecturas de años distintos.
- Añadir, editar y eliminar libros.
- Cargar una imagen JPG, PNG o WebP para usarla como portada; se optimiza automáticamente y aparece al girar el libro.
- El resumen anual destaca el autor más leído y la cantidad de libros que has leído de esa persona.
- Año de lectura seleccionable desde 2025.
- Valoraciones de 1 a 5, con decimales.
- Resumen anual con estadísticas, gráfico de libros por mes y lista completa de autores ordenada por cantidad de lecturas.
- Los cambios se guardan en `localStorage` del navegador.

## Nota sobre los datos
La colección de ejemplo está registrada en 2025. Los libros que añadas o edites pueden asignarse a cualquier año entre 2025 y 2039. Los datos y las imágenes se guardan localmente en el navegador, no en GitHub ni en una base de datos, así que no se sincronizan entre dispositivos. Las imágenes se reducen antes de guardarse para ocupar menos espacio.
