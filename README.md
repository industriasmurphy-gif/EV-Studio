# EV Studio

## Ejecutar en Electron

1. Instala Node.js LTS.
2. Desde esta carpeta, ejecuta `npm install`.
3. Ejecuta `npm start` para abrir la aplicación.
4. Ejecuta `npm run dist:win` para generar el instalador de Windows en `release/`.

El código principal está en `src/`, la interfaz y sus recursos en `src/renderer/`, y `db/pokemon-evs.json` contiene la base de datos inicial. Al ejecutar `npm start`, los cambios se guardan directamente en ese archivo. En la app instalada, se guardan en una carpeta `db` dentro del directorio de datos de usuario de Electron; esto permite conservarlos después de instalar o actualizar la app. La propiedad `estatusdb` vale `1` si existe al menos un perfil y `0` cuando la base está vacía. Electron pregunta si crear o cargar una base al iniciar cuando el valor es `0`; con perfiles guardados abre directamente, pero no selecciona ninguno automáticamente. Selecciona un perfil en la lista o escribe un Pokémon para crear uno. Los datos locales de versiones anteriores no se migran.

Bootstrap y los datos de Pokémon se cargan desde archivos del proyecto. Los iconos de interfaz se cargan desde Bootstrap Icons en jsDelivr. Los sprites de Pokémon del perfil, la búsqueda y el historial, junto con las imágenes de vitaminas, se obtienen de WikiDex; estos recursos requieren conexión a internet. La política de seguridad permite únicamente esos servicios para estilos, fuentes, consulta de iconos e imágenes.

## Iconos y sprites

Los sprites de Pokémon de tercera generación y las imágenes de vitaminas se cargan desde WikiDex, por lo que requieren conexión a internet. Si una imagen de vitamina no está disponible, se muestra un icono de reemplazo de Bootstrap Icons.

## Límites de EV en tercera generación

Cada estadística admite hasta 255 EVs y un Pokémon puede acumular hasta 510 EVs en total. Las vitaminas solo pueden aportar hasta 100 EV por estadística; si la cantidad solicitada supera el límite, se rechaza el registro y aparece una alerta roja. Al alcanzar 255 en una estadística, se descartan nuevas ganancias de esa estadística, pero aún se pueden entrenar otras. Al llegar a 510 en total, se deshabilita el registro de EVs.

## Versión web

La aplicación web está en [web/](./web/) y es independiente de Electron. Se publica como sitio estático con GitHub Pages mediante el flujo de [pages.yml](./.github/workflows/pages.yml), que sirve únicamente esa carpeta. En la web, los perfiles solo viven en la pestaña abierta; no se guardan en el navegador ni se envían a GitHub. La ventana para crear o cargar una base aparece en cada visita. **Guardar base** descarga el JSON incluso si no hay conexión, siempre que la página ya esté abierta; para cargar la página por primera vez se necesita internet. Si el repositorio será público, no subas `db/pokemon-evs.json` si contiene datos personales: aunque Pages no lo publique, el archivo sería visible en el repositorio. Instrucciones completas en [web/README.md](./web/README.md).
