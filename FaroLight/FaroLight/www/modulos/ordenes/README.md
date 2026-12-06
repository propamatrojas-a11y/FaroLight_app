# FaroLight — Generador de Órdenes de Compra

## Funcionalidades
- Acceso de administrador configurable en `app.js` (arreglo `ADMINISTRADORES`).
- Hasta 100 productos por orden, con botón para agregar y eliminar líneas.
- Cantidad y precio unitario compactos; descripción más amplia.
- Cálculos automáticos: subtotal por línea, descuentos, neto, IVA (19 %) y total.
- Vista previa y descarga directa de PDF, sin página inicial en blanco.
- Exportación a Excel basada en la plantilla incluida, con filas adicionales para órdenes largas.
- Correlativo OC-000001, OC-000002, etc., e historial en pestaña independiente.
- Descargar un PDF por orden del historial o todos los PDF juntos en un ZIP.

## Credenciales iniciales
- Usuario: `admin`
- Contraseña: `FaroLight2026!`

## Añadir administradores
Edita el arreglo `ADMINISTRADORES` al principio de `app.js`.

## Instalación
Sube el contenido de la carpeta a un alojamiento estático, por ejemplo Netlify, o usa un servidor local (Live Server en VS Code). Abre `index.html`.

## Advertencias importantes
- No hay base de datos: el historial y los correlativos se almacenan en `localStorage`, únicamente en el navegador donde se crean. Borrar datos del sitio elimina ese historial. El ZIP conserva los PDF, pero **no permite restaurar los registros ni el correlativo**.
- El número correlativo no se sincroniza entre navegadores o equipos.
- Las credenciales están en JavaScript del navegador, por lo que este login **no proporciona seguridad real** para información confidencial. Para seguridad real se necesita autenticación de servidor.
- ExcelJS, jsPDF, AutoTable y JSZip se cargan por CDN y necesitan conexión a internet.
- Se conserva la plantilla `assets/plantilla-orden.xlsx` y el logo `assets/farolight-logo.png`.


## Guardar avances y editar
- **Guardar avances** asigna un correlativo y almacena el borrador en el historial, incluso si faltan datos. Puedes continuar trabajando en el formulario.
- **Editar** carga los datos guardados, incluidas las líneas de productos, en el formulario. Guardar avances o guardar orden actualiza el mismo registro sin cambiar su correlativo.
- **Guardar orden de compra** marca el documento como guardado y permite futuras ediciones.
- **Nueva orden** limpia el formulario y permite asignar el siguiente correlativo al guardar.
- El almacenamiento local pertenece al navegador y dispositivo utilizados. No se sincroniza entre computadores y puede perderse al borrar datos del navegador. Los PDF del ZIP son copias, no restauran borradores ni correlativos.

## Clientes
Pestaña Clientes / Nuevo cliente: alta, edición, eliminación y búsqueda. Selección desde la orden por RUT o razón social. Los registros se almacenan en localStorage bajo farolight_clientes_v1. Exportar/importar JSON permite transferir clientes; la importación conserva los registros existentes con RUT repetido. Las órdenes conservan sus propios datos históricos. Mantener el mismo origen web para conservar datos locales.
