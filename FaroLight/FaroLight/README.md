# FaroLight

Proyecto multiplataforma. Subir el contenido de esta carpeta a un repositorio **privado** de GitHub, incluyendo `.github`. En Actions seleccionar cada flujo y pulsar Run workflow. Descargar Artifacts al finalizar.

Android: APK debug instalable, AAB debug para pruebas (no publicación). Windows: instalador NSIS sin firma. iOS: IPA sin firma, no instalable hasta firmar con certificado y perfil Apple compatibles.

Los proyectos nativos se generan automáticamente en CI. Las bibliotecas web se empaquetan desde npm. En móviles las exportaciones abren el menú de compartir para guardar archivos.

Datos: localStorage e IndexedDB por dispositivo. No se transfieren automáticamente los datos del navegador anterior ni se sincronizan equipos. Conservar respaldos originales; no borrar la instalación anterior. Las credenciales originales están en el código y no constituyen seguridad real; no publicar el repositorio ni introducir información sensible sin reforzar autenticación.

Validación: revisión estática solamente; el entorno de preparación no tiene acceso a npm ni SDK nativos. Ejecutar los tres flujos y probar inicio de sesión, edición, historial, correlativos, PDF, Excel, ZIP y restauración en dispositivos reales.

Identidad visual: assets contiene el logotipo proporcionado, iconos Windows ICO, fuentes PNG para Android e iOS y recursos de pantalla de arranque. Los scripts nativos generan los recursos mediante capacitor-assets antes de sincronizar. No se modificaron los modulos web. La apariencia exacta del icono adaptativo depende de la mascara del dispositivo. La compilacion nativa y la firma siguen pendientes de ejecutar en GitHub.
