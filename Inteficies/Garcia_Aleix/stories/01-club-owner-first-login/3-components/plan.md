# Story 01 · Plan de componentes

Fuente: `1-story.md` (S1–S6, E1–E12, criterios 1–19). Diseño: `DESIGN.md`.

## Rutas (Expo Router, `app/app/`)

| Ruta | Página (`app/src/pages/`) | IDs | Notas |
| --- | --- | --- | --- |
| `/` | `HomePage` | — | Dos botones: "Story 1" y "Story 2" |
| `/story-1` | `WelcomeEmailPage` | S1 | Botón "Log in to Club Manager" → `/story-1/checking` |
| `/story-1/checking` | `CheckingLinkPage` | S2 | Simula la comprobación del enlace y redirige |
| `/story-1/expired` | `LinkExpiredPage` | E1 | Botón "Send me a new link" |
| `/story-1/already-used` | `LinkAlreadyUsedPage` | E2 | Botón "Send me a new link" |
| `/story-1/not-valid` | `LinkNotValidPage` | E3 | Sin botón |
| `/story-1/new-link-sent` | `NewLinkSentPage` | E1, E2 | Confirmación con email enmascarado |
| `/story-1/password` | `CreatePasswordPage` | S3, E4 | Paso 1 de 3 |
| `/story-1/profile` | `YourProfilePage` | S4, E5, E6 | Paso 2 de 3 |
| `/story-1/club` | `YourClubPage` | S5, E7–E12 | Paso 3 de 3 |
| `/story-1/ready` | `ClubReadyPage` | S6 | "Your club is ready" |
| `/story-2` | `ComingSoonPage` | — | Placeholder; Story 02 lo reemplaza. Aquí va el guard del criterio 16 |

Rutas de Expo Router en `app/app/`: solo reexportan la página. `app/app/story-1/_layout.tsx` envuelve el stack con el proveedor de estado del onboarding.

## Componentes (Atomic Design, `app/src/components/`)

Genéricos: no contienen texto de la historia 01. Reciben todo por props.

**Atoms**
- `Text` — variantes del type scale: `headline-lg`, `headline-sm`, `title-lg`, `title-md`, `body-lg`, `body-md`, `body-sm`, `label-lg`, `label-md`. Props: `variant`, `color?`, `children`.
- `Button` — `variant`: `filled | tonal | outlined | text | danger`. Props: `label`, `onPress`, `disabled?`, `fullWidth?`. Mín. 48 px de área táctil.
- `TextInput` — props: `value`, `onChangeText`, `invalid?`, `keyboardType?`, `secureTextEntry?`, `editable?`, `accessibilityLabel`, `inputRef?`.
- `Spinner` — indicador de carga (S2).
- `Chip`, `Badge`, `Divider` — genéricos, listos para Story 02.

**Molecules**
- `FormField` — `label`, `children` (input), `helperText?`, `errorText?`. Muestra el error en lugar del helper y lo enlaza al campo (`accessibilityHint`).
- `Banner` — `variant`: `error | info`, `text`, `actionLabel?`, `onAction?`.
- `ListItem` — `title`, `subtitle?`, `onPress?`, genérico para Story 02.

**Organisms**
- `OnboardingStepForm` — `stepLabel`, `title`, `banner?`, `children`. Muestra "Step X of 3" y el título.
- `MessageBlock` — `title`, `body?`, `children?` (acciones). Usado por S1, E1, E2, E3, confirmación y S6.

**Templates**
- `PageLayout` — contenedor con `ScrollView`, margen 16 px, y zona inferior de acciones (`actions`).
- `OnboardingLayout` — `PageLayout` + barra superior con flecha Back (opcional) y `actions` fijas abajo.

## Pages: datos y estado

- Datos (JSON en `app/src/mocks/`, importados directamente):
  - `owner.json` — email del propietario (`owner@example.com`) y datos previos vacíos.
  - `club.json` — valores iniciales del club (campos vacíos, email de contacto precargado con el del propietario).
  - `link.json` — datos del enlace simulado (email enmascarado de ejemplo, horas de envío).
  - `settings.json` — ver abajo.
- Servicio `app/src/services/api/` (una sola función por llamada, retardo de 400–800 ms):
  - `openLink()` → `{ status: 'valid' | 'expired' | 'used' | 'invalid', email, step }`
  - `requestNewLink()` → `{ email }`
  - `advanceStep(step)` → comprueba el límite de tiempo y guarda el paso actual
  - `finishSetup(club)` → comprueba el límite de tiempo y E12; marca el enlace como usado
  - `getStep()` → paso actual (para el guard)
  - Errores tipados: `ApiError` con `code` (`'EXPIRED' | 'SAVE_FAILED'`). Las páginas traducen el código a pantalla o banner.
- Estado del formulario (borrador de S3–S5): `app/src/state/OnboardingDraftProvider.tsx`, montado en `story-1/_layout.tsx`. Así "Back" conserva los datos (criterios 14 y 17).
- Validaciones: funciones puras en `app/src/utils/validators.ts` (genéricas: `isEmpty`, `isEmail`, `isDigits`, `isPasswordValid`, `isPostalCode`, `fileSizeOk`, `fileTypeOk`). Los textos de error viven en cada página.
- Utilidad `app/src/utils/maskEmail.ts`: `m****@example.com`.

## Settings (`app/src/mocks/settings.json`)

```json
{
  "errors": { "E1": false, "E2": false, "E3": false, "E12": false },
  "onboardingTimeLimitMinutes": 1
}
```

- `E1`, `E2`, `E3`: fuerzan el estado del enlace (expirado, ya usado, no válido). Si varios están en `true`, gana E3, luego E2, luego E1.
- `E12`: `finishSetup` falla.
- `onboardingTimeLimitMinutes`: 90 en la historia; aquí 1 para probarlo a mano.

## Estilos

- Globales: solo en `app/src/theme.ts` (colores, tipografía, espaciado, radios, sombras = ninguna). Basados en los tokens de `DESIGN.md`.
- Roboto 400 y 500 vía `@expo-google-fonts/roboto` (solo dos pesos).
- Estilos de componente: `StyleSheet.create` dentro de cada archivo del componente. Sin colores hard-coded.

## Criterios de aceptación cubiertos por esta plan

Ver la lista final en la respuesta de cierre tras la implementación.

## Cambios respecto al plan (durante la implementación)

- `OnboardingLayout` se sustituyó por `PageLayout` (scroll + acciones abajo) y `CenteredLayout` (carga). Los pasos S3–S5 usan `PageLayout` + `OnboardingStepForm`.
- `DraftProvider` va en el layout raíz (`app/app/_layout.tsx`), no en un layout de la historia, para que los datos sobrevivan a la navegación.
- `link.json` no existe: el email viene de `owner.json`.
- `api.checkTimeLimit()` se llama antes de validar en Continue y Finish setup (criterio 19: E1 aunque los datos no sean válidos).
- Interruptores de `settings.json` (E1, E2, E3, E12) en `false` por defecto para que el camino feliz funcione; ponerlos en `true` para probar cada error.
- E1 por 24 h no se simula con tiempo real: se prueba con el interruptor E1. E1 por 1 h 30 min se prueba con `onboardingTimeLimitMinutes` (1 minuto).
- Textos sin texto en la historia (saludo de S1, texto de explicación, "Choose logo", "Back to home"): invento propio, marcado en el código.
