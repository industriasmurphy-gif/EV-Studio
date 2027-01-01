# EV Studio Web

Versión estática de EV Studio. No necesita Node.js ni Electron. En tercera generación, cada estadística admite hasta 255 EVs y cada Pokémon hasta 510 EVs en total; las vitaminas solo pueden aportar hasta 100 EV por estadística.

## Datos y privacidad

Al entrar, elige **Crear base nueva** o **Cargar base existente**. Al cargar una base con perfiles, el selector queda sin selección hasta que elijas uno; también puedes escribir un Pokémon para crear un perfil. Los perfiles viven solo en la memoria de la pestaña: esta versión no los guarda en el navegador ni los envía a GitHub. También elimina la copia y el permiso de carpeta guardados por versiones anteriores, si existen. Pulsa **Guardar base** para descargar un archivo JSON al dispositivo y **Cargar base** para retomarlo en otra sesión. La descarga funciona sin conexión mientras la página ya esté abierta; no se necesita internet para guardar el JSON. Si cierras la página antes de descargar los cambios, se perderán; la página avisa antes de salir cuando hay cambios pendientes.

La propiedad `estatusdb` del JSON vale `1` si hay perfiles y `0` si está vacío. La web sigue mostrando la ventana de inicio en cada visita, independientemente de ese valor.

Si el repositorio de GitHub será público, no subas archivos de bases personales. GitHub Pages publica solo `web/`, pero los otros archivos que subas al repositorio también podrán ser vistos públicamente.

## Publicar en GitHub Pages

1. Crea un repositorio y sube `.github/workflows/pages.yml` y la carpeta `web/`. No incluyas `db/pokemon-evs.json` si contiene datos personales; no se necesita para publicar la web.
2. En el repositorio, abre **Settings > Pages** y selecciona **GitHub Actions** como fuente de publicación.
3. Envía un cambio a la rama `main` o ejecuta **Deploy EV Studio Web** desde **Actions**.
4. Abre la URL que aparece al terminar el flujo. Normalmente es `https://USUARIO.github.io/REPOSITORIO/`.

El flujo publica únicamente `web/` como página raíz. Los iconos de Bootstrap y los sprites de WikiDex requieren conexión a internet.
