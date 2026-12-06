FARO LIGHT - SISTEMA DE FICHAS TÉCNICAS
=====================================

PUBLICACIÓN EN NETLIFY
1. Descomprime el ZIP.
2. En Netlify, crea un sitio nuevo mediante deploy manual y arrastra la carpeta farolight_fichas completa (la que contiene index.html).
3. No necesitas compilar ni instalar dependencias.
4. Para exportar a PDF, Excel o ZIP necesitas conexión a internet porque las bibliotecas se cargan desde CDN.

ACCESO
Usuario: admin
Contraseña: FaroLight2026!
Las credenciales se pueden cambiar en auth.js.
IMPORTANTE: el acceso en JavaScript es únicamente una barrera visual. Cualquiera que inspeccione el código puede leer las credenciales y acceder a los archivos públicos del sitio. No usar para información confidencial.

DATOS
Los registros, imágenes y correlativos se guardan en localStorage del navegador. No se comparten entre equipos, usuarios o navegadores; se pueden perder si se borra el almacenamiento del navegador. Usa la sección Respaldos para descargar JSON periódicamente y restaurarlo en otro equipo.
El número correlativo se reserva al guardar por primera vez. Si dos equipos trabajan por separado, podrían generar el mismo correlativo. Para un correlativo global y acceso seguro se requiere almacenamiento y autenticación del lado del servidor.

FUNCIONES
- Crear ficha técnica con imagen principal y diagrama
- Editar secciones y campos libremente
- Guardar borradores y fichas finalizadas
- Historial con edición, duplicación, eliminación y PDF
- Exportación Excel y PDF
- Descarga ZIP con PDF de todas las fichas
- Respaldo JSON y restauración

NOTAS
El formato de impresión es una adaptación visual del PDF de referencia, no una réplica exacta pixel a pixel. La vista PDF puede comprimirse si se agregan demasiados campos; para fichas muy largas conviene dividir el contenido en varias páginas.

ACTUALIZACIÓN PDF CORPORATIVO:
- Logo oficial incluido en logo-farolight.png.
- PDF A4 multipágina con encabezado azul marino, acentos dorados, fotografía, descripción, tablas, diagrama y pie corporativo.
- Las secciones y campos añadidos por el usuario se incluyen automáticamente; evita cortes de contenido al crear nuevas páginas.
- Para actualizar una instalación existente, reemplaza index.html, app.js y styles.css, y añade logo-farolight.png. No elimines el almacenamiento del navegador.

ACTUALIZACIÓN CORPORATIVA: nuevo logotipo horizontal, cabecera FICHA TÉCNICA, diseño de vista previa y exportación PDF rediseñados. Conserva los datos locales, login y funciones anteriores.
