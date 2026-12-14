# parents-app

One Expo (SDK 57) app for guardians (`FAMILY`) and students (`STUDENT`) of the institute platform. Arabic only, RTL. The folder name stays `parents-app`; the separate `students-app` is superseded and must not be developed.

Docs: `../docs/features/mobile-app.md` (behavior), `docs/rules/core.md` (code rules), `../docs/features/mobile-api.md` (backend contract).

## Run
```
npm install
cp .env.example .env        # set EXPO_PUBLIC_API_URL
npx expo start              # press a / i / w, or scan with a dev build
```
Expo Go works for most screens; for the forced RTL layout on a fresh install use a development build (`npx expo run:android` / `run:ios`).

## Jeel Al-Salam Android releases

Use the `alsalam` Git branch for the installed Jeel Al-Salam app
(`me.ayhamashram.jil.parents`). Its EAS Update channel and APK build profile are both
`preview`. The app checks for signed APKs under the `parents` release key.

From this repository on `alsalam`, publish a JavaScript or asset update with:

```powershell
./scripts/release-android.ps1 -Action Update -Message "Describe the update"
```

For native changes, build a signed APK with `./scripts/release-android.ps1 -Action Build`
and publish it on the Jeel Al-Salam release track in the platform dashboard. The
build profile increments the Android build code. Leave the existing package and
signing credentials in place so the APK can upgrade installed copies.

OTA updates reach only builds with the same runtime fingerprint. Check the
fingerprint against the installed target build before publishing. Keep `eas.json`
with LF line endings because Expo hashes its contents. The general
apps use the separate `institutes` channel from `main`.

## Environment
| Variable | Meaning |
|---|---|
| `EXPO_PUBLIC_API_URL` | Backend origin, e.g. `http://10.0.2.2:3000` (the app appends `/api`) |
| `EXPO_PUBLIC_USE_MOCK` | `1` = dev-only fake backend (fixtures). Ignored in production builds |

## Mock mode (no backend)
`EXPO_PUBLIC_USE_MOCK=1 npx expo start --web`. Logins: phone `0911111111` (guardian, 2 children) or `0922222222` (student), any password.

## Scripts
`npm test` (unit tests, pure logic), `npx tsc --noEmit`, `npx expo lint`, `npx expo export --platform web` (bundle check).
