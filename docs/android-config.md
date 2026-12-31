# Android Configuration & Cloud Build — VirtualLab.Jr

- **Application Name:** `VirtualLab.Jr`
- **Package ID:** `com.virtuallabjr.app`
- **Web Output Directory:** `dist`
- **Local Android Studio / SDK Required:** No — built in the cloud via GitHub Actions

## Capacitor Configuration (`capacitor.config.json`)

- **Scheme:** `https` (`server.androidScheme`)
- **Theme / Splash Color:** `#2563eb` (Royal Blue)
- **SplashScreen Plugin:** `launchShowDuration: 1800`, `showSpinner: false`, `CENTER_CROP`
- **StatusBar Plugin:** `LIGHT` icons on `#2563eb` background

## Permissions

Only minimal standard WebView permissions are required for the offline-first app:
- `android.permission.INTERNET` (default Capacitor WebView requirement)
- Local persistence uses **IndexedDB** inside the WebView (no external storage permissions needed).

## Cloud Build Workflow

The workflow at `.github/workflows/build-android.yml` runs on every push to `main` (and manual `workflow_dispatch`):
1. Installs Node.js 22, Java 21 (Temurin), and the Android SDK on `ubuntu-latest`.
2. Runs `npm ci` and `npm run build`.
3. Runs `npx cap add android` (if missing) and `npx cap sync android`.
4. Runs `./gradlew assembleDebug` and uploads `VirtualLab-Jr-debug-apk` as a workflow artifact.
