# Mobile App Designer — field guide

Extra material for `SKILL.md`. Nothing here repeats it: this file adds per-stack implementation notes, failure fixes and a hand-off format.

## Per-stack notes

| Concern | React Native / Expo | Flutter | SwiftUI | Jetpack Compose | Mobile web |
|---|---|---|---|---|---|
| Safe areas | `react-native-safe-area-context` (`SafeAreaProvider`, `useSafeAreaInsets`) | `SafeArea` widget | Respected by default; `.ignoresSafeArea()` only for backgrounds | `WindowInsets` / `Modifier.safeDrawingPadding()` | `viewport-fit=cover` plus `env(safe-area-inset-*)` |
| Keyboard | `KeyboardAvoidingView` or the project's keyboard library | `MediaQuery.viewInsetsOf(context)`; `Scaffold` resizes by default | Automatic avoidance for most forms | `Modifier.imePadding()` | Test with the keyboard open; prefer `dvh` over `vh` |
| Long lists | `FlatList` / `SectionList` (or `FlashList` if already used) with stable `keyExtractor` | `ListView.builder` | `List` / `LazyVStack` | `LazyColumn` with `key` | Virtualize only if the list is really long |
| Labels for screen readers | `accessibilityLabel`, `accessibilityRole` | `Semantics` | `.accessibilityLabel()` | `contentDescription` / `semantics {}` | Real elements and `aria-*` only where needed |
| Minimum touch size | Use `hitSlop` or padding to reach the platform target | `MaterialTapTargetSize.padded` / min size constraints | `.frame(minWidth: 44, minHeight: 44)` or `.contentShape` | `Modifier.minimumInteractiveComponentSize()` (48 dp) | Padding to at least 24×24 CSS px; more for primary actions |
| Text scaling | Respect `allowFontScaling`; test the largest size | `MediaQuery.textScalerOf` | Use text styles (`.body`, `.headline`) for Dynamic Type | Use `sp` for text | Use `rem`; test 200% zoom |

Use the navigation library the project already has (Expo Router, React Navigation, `go_router`, `NavigationStack`, Navigation Compose). Don't add a second one.

## Screen spec template

For each screen write one block before building it:

```
Screen: Add expense
Reached from: Overview (+ button), deep link /add
Back goes to: previous screen; unsaved draft kept for this session
States: empty form · validating · saving · saved · error (network) · error (validation)
Primary action: Save (disabled until valid, busy while saving)
Accessibility: field labels, error text read out, Save announced on success
```

## Common failure modes

| Symptom | Likely cause | Fix |
|---|---|---|
| Bottom button hidden on some phones | Bottom inset ignored | Add the bottom safe-area inset to the bar's padding |
| Submit button under the keyboard | Screen not resizing for the keyboard | Use the stack's keyboard handling and a scroll container |
| Android back exits the app from a sub-screen | Custom navigation bypasses the stack | Route every screen through the navigator |
| Headings clipped at largest text size | Fixed heights on text containers | Let height grow; wrap or truncate with full text available |
| Feed stutters | Non-virtualized list or heavy images | Virtualize, size images, memoize rows |

## Hand-off note

```
HANDOFF
skill: mobile-app-designer
status: done | partial | blocked
platform: <stack and versions>
screens: <list with navigation map>
checks: <build, simulator, large text, screen reader → pass / fail / not run>
open: <untested devices, missing data or permissions>
next: ui-audit-and-fix (read-only) and web-app-testing or the platform's UI tests
```
