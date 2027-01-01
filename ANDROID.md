# EV Studio para Android

La aplicación Android usa Capacitor y reutiliza la versión web de `web/`.

## Requisitos

- Node.js 20 o superior.
- Android Studio con Android SDK.
- JDK 21 recomendado para la versión de Gradle incluida.

## Generar el proyecto

Desde la raíz del proyecto:

```powershell
npm install
npm run android:sync
npm run android:open
```

Desde Android Studio, abre `android/` y ejecuta **Build > Build APK(s)** o usa
**Run** con un emulador o dispositivo conectado.

También puedes compilar desde PowerShell con:

```powershell
npm run android:build
```

El APK de depuración se genera en `android/app/build/outputs/apk/debug/app-debug.apk`.

## Datos

La app guarda la base de datos en el almacenamiento local de Android. Los perfiles
no se envían a un servidor. Los archivos JSON se pueden importar y exportar desde
la interfaz.

Los sprites de Pokémon y las imágenes de vitaminas se cargan desde WikiDex y
requieren conexión. El catálogo local, las reglas EV y la interfaz siguen
funcionando sin conexión.

## Compilar con GitHub Actions

El flujo `.github/workflows/android.yml` compila el APK en GitHub. No necesitas
instalar Java, Android SDK ni descargar un entorno pesado en tu laptop.

1. Sube el proyecto a un repositorio de GitHub.
2. Abre el repositorio en GitHub.
3. Entra en **Actions**.
4. Selecciona **Build Android APK** y pulsa **Run workflow**.
5. Al finalizar, abre la ejecución y descarga el artefacto `EV-Studio-debug-apk`.
6. Dentro del artefacto encontrarás `app-debug.apk`.

El flujo también se ejecuta automáticamente al subir cambios a `main`.
