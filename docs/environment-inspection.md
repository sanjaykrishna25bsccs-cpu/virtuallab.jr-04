# Environment Inspection — VIRTUALLAB.JR

- **Date:** 2026-12-31
- **Project:** VIRTUALLAB.JR (`com.virtuallabjr.app`)
- **Tagline:** EXPLORE SCIENCE. LEARN BY DOING
- **Target Stack:** HTML, CSS, JavaScript, Vite, Capacitor, IndexedDB, GitHub Actions, GitHub Pages

## 1. Tooling Inspection

| Tool | Status | Details / Version |
| :--- | :--- | :--- |
| **Node.js** | Installed | `v26.15.0` |
| **npm** | Installed | `11.21.3` (via `npm.cmd`; `npm.ps1` is blocked by PowerShell execution policy) |
| **Git** | Installed | `2.56.1.windows.2` (Note: repository triggers `dubious ownership` warning on `D:/VIRTUALLAB.JR/virtuallab.jr-04`) |
| **Java (`java`)** | Installed | `java version "9"` (`build 9+181`, HotSpot 64-Bit Server VM) |
| **Java Compiler (`javac`)** | Installed | `javac 9` |
| **Android Studio** | Not Found | Not present in standard install paths (`C:\Program Files\Android\Android Studio`, `%LOCALAPPDATA%\Programs\Android Studio`) |
| **Android SDK** | Not Found | `ANDROID_HOME` and `ANDROID_SDK_ROOT` are unset; not present in standard paths (`%LOCALAPPDATA%\Android\Sdk`, `C:\Android\Sdk`) |
| **ADB (`adb`)** | Not Found | Not available on `PATH` |

## 2. Compliance with Project Rules

- **No local Android Studio / Android SDK:** Confirmed — neither is installed locally. Android APK builds will be performed through **GitHub Actions**.
- **No Flutter or React (for new work):** Confirmed — target stack is HTML, CSS, JavaScript, Vite, Capacitor, and IndexedDB.
- **PowerShell Note:** Because script execution is disabled for `npm.ps1`, use `npm.cmd` when running npm commands in PowerShell.
- **Git Note:** Repository directory is owned by `BUILTIN/Administrators`; `git config --global --add safe.directory D:/VIRTUALLAB.JR/virtuallab.jr-04` is required before git operations.

## 3. Existing Project Files

No existing files were modified or overwritten. Current repository layout (excluding `.git/` and `node_modules/`):

- Root files: `.gitignore`, `CHANGELOG.md`, `opencode.json`, `PROMPT.md`, `README.md`
- `.agents/skills/commit-progression-changelog-builder/` — commit progression & changelog skill
- `apk/` — `README.md`
- `assets/` — `README.md`, `screenshots/01-app-shell.png`
- `setup/` — `AGENTS.md`, `COMMIT_COMMAND.md`, `README.md`, `setup.ps1`, `setup.sh`, `keylogger/`
- `Source-Code/` — **Existing Flutter project** (preserved untouched):
  - `android/`, `lib/` (`core`, `models`, `providers`, `routes`, `screens`, `services`, `theme`, `utils`, `widgets`, `app.dart`, `main.dart`), `test/widget_test.dart`, `web/`
  - `pubspec.yaml`, `pubspec.lock`, `analysis_options.yaml`, `.metadata`, `.gitignore`, `README.md`
