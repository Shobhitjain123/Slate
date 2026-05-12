# Slate — NotesApp

A clean, minimal, fully-typed React Native notes application built with **Expo** and **TypeScript**. The app is branded **Slate** and lets users create, edit, search, and delete notes — all with full light/dark theme support and a responsive layout that adapts between phones and tablets.

##Demo


https://github.com/user-attachments/assets/23e82dbb-1ed8-49b7-baaf-f4d1d0996995



---

## Table of Contents

1. [What the App Is](#1-what-the-app-is)
2. [Features](#2-features)
3. [Thought Process](#3-thought-process)
4. [Project Structure](#4-project-structure)
5. [Architecture](#5-architecture)
6. [Data Flow](#6-data-flow)
7. [Context API — Theme System](#7-context-api--theme-system)
8. [Component Reference](#8-component-reference)
9. [Installation & Running](#9-installation--running)
10. [Scripts](#10-scripts)
11. [Dependencies](#11-dependencies)

---

## 1. What the App Is

**Slate** is a local-first notes application — think a personal scratchpad you always have in your pocket. It has two primary screens:

- **List Screen** — shows all your notes, a live search bar, a note count, a theme toggle, and a floating action button (FAB) to create a new note.
- **Editor Screen** — a distraction-free writing surface with a title field, a multiline body field, and a visually rich header with a `logo-glow.png` background image and a Save button.

All data lives in memory for the duration of the session. There is no backend, no database, and no network call — the goal is a fast, tactile writing experience.

---

## 2. Features

| Feature | Detail |
|---|---|
| **Note list** | Scrollable `FlatList` of all notes, most-recently-edited first |
| **Note count** | Live count displayed beneath the "Slate" heading |
| **Search** | Real-time, case-insensitive, title-based filtering |
| **Create note** | FAB (`+`) opens a blank editor |
| **Edit note** | Tap any card to open it pre-filled in the editor |
| **Delete note** | Trash icon on each card triggers a native `Alert` confirmation |
| **Save with validation** | Blocks saving an empty note; title falls back to "Untitled" if blank but body has content |
| **Discard confirmation** | Tapping Back with unsaved changes shows a "Discard Changes" `Alert` |
| **Light / Dark theme** | Follows the system scheme by default; moon/sun toggle manually overrides it |
| **Tablet layout** | Automatically switches to a 2-column grid and wider spacing on screens ≥ 768 pt wide |
| **Keyboard avoidance** | `KeyboardAvoidingView` + `ScrollView` keeps the editor content above the software keyboard on both iOS and Android |
| **Title focus chain** | Pressing Return on the title input automatically focuses the body input |
| **Relative dates** | Each note card shows a human-readable "updated at" label (Today, Yesterday, or the full date) |
| **Accessibility** | All interactive elements have `accessibilityLabel` and `accessibilityRole`; hit slop on small buttons |
| **Seed data** | Eight realistic sample notes are pre-loaded so the app is never empty on first launch |

---

## 3. Thought Process

### Why state-driven view switching instead of two Expo Router screens?

The app only has one meaningful route (`/`). The list → editor transition is treated as a **local UI state machine** (`activeView: "list" | { screen: "editor", noteId? }`) rather than a separate router screen. This avoids passing the entire notes array through URL params or a global store, keeps the navigation logic simple, and means the component tree is shallow and easy to reason about.

### Why no persistence?

Persistence (AsyncStorage, SQLite, etc.) would add complexity — migrations, error handling, loading states — without contributing to the core goal of demonstrating clean component design, responsive layout, and theme architecture. The seed notes ensure the UI is always richly populated.

### Why a Context API for theme only?

Notes are transient per-session data that never needs to cross component subtree boundaries — they flow top-down through props from `index.tsx`. The theme, by contrast, is consumed by **every** component at every level of the tree and changes infrequently. Context is the right tool for cross-cutting, low-churn global state (theme, auth, locale) and overkill for single-owner transient data (notes).

### Why `useCallback` and `useMemo` throughout?

`FlatList` performance degrades quickly when `renderItem`, `keyExtractor`, and data change on every render. All three are memoized. `filteredNotes` is also memoized so the filter only re-runs when the notes array or query string actually changes.

---

## 4. Project Structure

```
NotesApp/
├── app.json                    # Expo app config (name, icons, plugins, schemes)
├── package.json                # Dependencies and npm scripts
├── tsconfig.json               # TypeScript config with path aliases (@/*)
├── expo-env.d.ts               # Auto-generated Expo type reference
├── assets/
│   └── images/                 # App icons, splash, logo-glow header image
└── src/
    ├── app/
    │   ├── _layout.tsx         # Root layout: providers + Stack navigator
    │   └── index.tsx           # Only screen: owns all note state & view routing
    ├── components/
    │   ├── NotesListView.tsx   # List screen UI
    │   ├── EditorView.tsx      # Editor screen UI
    │   ├── EditorHeader.tsx    # ImageBackground header with Back + Save
    │   ├── NoteCard.tsx        # Single note card for the list
    │   ├── SearchBar.tsx       # Themed search input with clear button
    │   ├── EmptyState.tsx      # Illustration + copy for empty list/search
    │   ├── ThemeToggle.tsx     # Moon/sun icon button for dark mode
    │   └── AppButton.tsx       # Reusable button primitive (primary/ghost/danger)
    ├── data/
    │   └── notes.ts            # Note / NoteInput types + SEED_NOTES array
    ├── hooks/
    │   └── useResponsiveLayout.ts  # Derives columns, spacing, widths from window size
    └── theme/
        ├── colors.ts           # lightPalette and darkPalette definitions
        └── ThemeContext.tsx    # ThemeProvider + useTheme() hook
```

---

## 5. Architecture

The app follows a **unidirectional data flow** with a flat, prop-driven component tree. There are three architectural layers:

```
┌──────────────────────────────────────────────────┐
│                   Providers Layer                │
│  SafeAreaProvider → ThemeProvider → Stack (/)    │
│  (_layout.tsx)                                   │
└──────────────────────────┬───────────────────────┘
                           │
┌──────────────────────────▼───────────────────────┐
│                   State Layer                    │
│  index.tsx                                       │
│  - notes: Note[]          (useState)             │
│  - activeView             (useState)             │
│  - addNote / updateNote / deleteNote (callbacks) │
└──────────────────────────┬───────────────────────┘
                           │ props
          ┌────────────────┼────────────────┐
          ▼                                 ▼
┌─────────────────┐               ┌──────────────────┐
│  NotesListView  │               │   EditorView     │
│  (list screen)  │               │  (editor screen) │
│                 │               │                  │
│ • SearchBar     │               │ • EditorHeader   │
│ • NoteCard ×N   │               │ • Title TextInput│
│ • EmptyState    │               │ • Body TextInput │
│ • ThemeToggle   │               │                  │
│ • FAB           │               │                  │
└─────────────────┘               └──────────────────┘
```

### Step-by-step boot sequence

1. **Entry point** — `expo-router/entry` picks up `src/app/_layout.tsx` as the root layout.
2. **`_layout.tsx`** wraps the app in `SafeAreaProvider` → `ThemeProvider` → `<Stack screenOptions={{ headerShown: false }}>`.
3. **`ThemeProvider`** reads `useColorScheme()` from React Native, sets up the initial palette, and exposes `colors`, `isDark`, `toggle` via context.
4. **`AppStack`** inside `_layout.tsx` subscribes to `useTheme()` to set `<StatusBar style>` (light on dark background, dark on light background).
5. **Expo Router** renders `src/app/index.tsx` for the `/` route.
6. **`index.tsx`** initialises `notes` state from `SEED_NOTES` and renders either `NotesListView` or `EditorView` based on `activeView`.

---

## 6. Data Flow

### Notes data flow

```
SEED_NOTES (notes.ts)
       │
       ▼ useState initialiser
  index.tsx — notes: Note[]
       │
       ├─── props ──────────────────► NotesListView
       │       notes                      │
       │       onPressNote(id)            │ searchQuery (local state)
       │       onNewNote()                │ useMemo → filteredNotes
       │       onDeleteNote(id)           │
       │                                  ├──► NoteCard × filteredNotes.length
       │                                  │        onPress → onPressNote(id)
       │                                  │        onDelete → handleDelete(id)
       │                                  │                       └─► Alert → onDeleteNote(id)
       │                                  └──► EmptyState (when filteredNotes is empty)
       │
       └─── props ──────────────────► EditorView
               existingNote (or undefined)    │
               onAddNote                      │ title, body (local state)
               onUpdateNote                   │
               onBack                         │ handleSave()
                                              │   ├─► onAddNote({ title, content })   [new note]
                                              │   └─► onUpdateNote(id, patch)          [edit]
                                              │             └─► index.tsx: setNotes()
                                              │
                                              └─► handleBack()
                                                    └─► if dirty → Alert → onBack()
                                                        else     → onBack()
```

### View/navigation state flow

```
activeView: { screen: "list" }
       │
       │  onNewNote()        → activeView: { screen: "editor" }              (no noteId)
       │  onPressNote(id)    → activeView: { screen: "editor", noteId: id }  (with noteId)
       │
       ▼
activeView: { screen: "editor", noteId?: string }
       │
       │  onBack()           → activeView: { screen: "list" }
       ▼
activeView: { screen: "list" }
```

`noteId` is used in `index.tsx` to look up the full `Note` object from the `notes` array before passing it to `EditorView` as `existingNote`. If `noteId` is absent, `existingNote` is `undefined` and the editor opens blank.

### Save flow in the editor

```
handleSave()
  │
  ├─ Guard: title.trim() === "" && body.trim() === ""
  │         └─► Alert.alert("Empty Note") → return early
  │
  ├─ setIsSaving(true)
  │
  └─ setTimeout(400ms)   ← simulated async save delay
        │
        ├─ setIsSaving(false)
        │
        ├─ existingNote present?
        │     YES → onUpdateNote(id, { title, content })
        │     NO  → onAddNote({ title, content })
        │               title falls back to "Untitled" if whitespace-only
        │
        └─ Alert.alert("Saved!") → onBack() on OK
```

---

## 7. Context API — Theme System

The theme system is the **only** piece of cross-cutting global state in the app.

### File: `src/theme/ThemeContext.tsx`

```
ThemeContext
  │
  ├── value shape:
  │     colors    : Palette    — full color object for current scheme
  │     scheme    : "light" | "dark"
  │     isDark    : boolean
  │     toggle    : () => void — flip the current scheme
  │
  └── ThemeProvider (state):
        systemScheme = useColorScheme()         ← device OS preference
        override     = useState<Scheme | null>  ← null = follow system
        scheme       = override ?? systemScheme
        colors       = isDark ? darkPalette : lightPalette
```

### Toggle behaviour

- **First press** — if no override is set, toggle away from the system scheme (e.g. system is light → set override to "dark").
- **Subsequent presses** — flip the existing override.
- **System scheme change** — if no override is set, the app automatically follows the OS; if an override exists, the override wins.

### File: `src/theme/colors.ts`

Exports two palettes (`lightPalette`, `darkPalette`) sharing the `Palette` type:

| Token | Purpose |
|---|---|
| `background` | Screen background |
| `surface` | Card/input background |
| `surfaceAlt` | Subtle secondary surface (search bg, toggle bg) |
| `text` | Primary text |
| `textMuted` | Secondary text (note count, dates) |
| `accent` | Brand blue — FAB, Save button, focused ring |
| `accentText` | Text on accent backgrounds |
| `danger` | Delete actions (red) |
| `border` | Card borders, dividers |
| `searchBg` | Search bar background |
| `placeholder` | Input placeholder text |
| `headerOverlay` | Semi-transparent scrim over the editor header image |
| `shadow` | Box shadow colour |

### How components consume the theme

Every component that needs colours calls `useTheme()`:

```tsx
const { colors } = useTheme();
// then uses colors.background, colors.text, etc. in StyleSheet or inline styles
```

No component ever hard-codes a colour — all colours come from the active palette. This ensures swapping from light to dark (or vice versa) is instantaneous and complete.

---

## 8. Component Reference

### `src/app/index.tsx` — State Owner

The root screen and the single source of truth for all note data.

| Responsibility | Implementation |
|---|---|
| Stores notes array | `useState<Note[]>(SEED_NOTES)` |
| Tracks active view | `useState<ActiveView>({ screen: "list" })` |
| Creates a note | `addNote(input)` — prepends to array, `id = Date.now().toString()` |
| Updates a note | `updateNote(id, patch)` — maps array, merges patch, refreshes `updatedAt` |
| Deletes a note | `deleteNote(id)` — filters array |
| Passes to children | Props only, no context |

---

### `src/components/NotesListView.tsx` — List Screen

| Responsibility | Implementation |
|---|---|
| Displays notes | `FlatList` with `renderItem` → `NoteCard` |
| Responsive columns | `useResponsiveLayout()` → `columns` (1 on phone, 2 on tablet) |
| Search | Local `searchQuery` state; `useMemo` → `filteredNotes` (title match) |
| Delete confirmation | `handleDelete` wraps `onDeleteNote` in `Alert.alert` |
| Empty states | `ListEmptyComponent` → `<EmptyState isSearch={...} />` |
| FAB | Absolute-positioned `Pressable` with accent colour, calls `onNewNote` |
| Theme toggle | `<ThemeToggle />` in the header row |

---

### `src/components/EditorView.tsx` — Editor Screen

| Responsibility | Implementation |
|---|---|
| Title input | `TextInput` — max 120 chars, `fontWeight: "700"`, `returnKeyType: "next"` |
| Body input | Multiline `TextInput`, min height 300, `ref` for programmatic focus |
| Focus chain | `onSubmitEditing` on title calls `bodyInputRef.current?.focus()` |
| Keyboard avoidance | `KeyboardAvoidingView` with `behavior: "padding"` on iOS, `"height"` on Android |
| Dirty check | Compares current `title`/`body` to `existingNote` values |
| Save logic | 400 ms timeout, then `onAddNote` or `onUpdateNote`, then `Alert` → `onBack` |
| Responsive sizing | `useResponsiveLayout()` → `headerHeight`, `contentMaxWidth`, `fontScale` |

---

### `src/components/EditorHeader.tsx` — Editor Header

| Responsibility | Implementation |
|---|---|
| Visual header | `ImageBackground` with `logo-glow.png`, semi-transparent dark overlay |
| Back button | `Ionicons "chevron-back"` in a circular frosted button |
| Dynamic title | Shows current note title or "New Note" if empty |
| Save button | `Ionicons "checkmark"` + "Save" text; disabled + half-opacity while `isSaving` |
| Press feedback | `scale(0.93)` + `opacity` on both buttons |

---

### `src/components/NoteCard.tsx` — Note Card

| Responsibility | Implementation |
|---|---|
| Displays note | Title (bold), content preview (2 lines, truncated), relative date |
| Relative date | Custom `formatDate` — "Today", "Yesterday", or `DD/MM/YYYY` |
| Delete button | Trash icon, calls `onDelete` prop |
| Theme | `StyleSheet.compose` merges base style with themed border/background |
| Press feedback | `Pressable` with `opacity` on press |

---

### `src/components/SearchBar.tsx` — Search Input

| Responsibility | Implementation |
|---|---|
| Search input | `TextInput` with `returnKeyType: "search"` |
| Clear button | Appears when `value.length > 0`, calls `onChangeText("")` |
| Theme | Icon, text, background, border all sourced from `colors` |

---

### `src/components/EmptyState.tsx` — Empty State

Renders different copy depending on the `isSearch` prop:
- `isSearch: false` — "No notes yet. Tap + to create your first note."
- `isSearch: true` — "No notes match your search."

---

### `src/components/ThemeToggle.tsx` — Theme Button

A 40×40 circular `Pressable`. Shows `"sunny"` icon (yellow) in dark mode, `"moon"` icon (blue) in light mode. Calls `toggle()` from `useTheme()`.

---

### `src/hooks/useResponsiveLayout.ts` — Responsive Layout Hook

Derives all layout values from `useWindowDimensions()`:

| Value | Phone | Tablet (≥ 768 pt) |
|---|---|---|
| `isTablet` | `false` | `true` |
| `columns` | `1` | `2` |
| `spacing` | `16` | `20` |
| `fontScale` | `1.0` | `1.1` |
| `cardMaxWidth` | `width − 32` | `(width − 60) / 2` |
| `contentMaxWidth` | `width` | `min(width − 80, 720)` |
| `headerHeight` | `140` | `180` |

---

### `src/data/notes.ts` — Data Types & Seed Data

```
Note
  id        : string      — unique, set to Date.now().toString() on creation
  title     : string
  content   : string
  updatedAt : Date

NoteInput
  title     : string
  content   : string

SEED_NOTES: Note[]         — 8 pre-filled sample notes
```

---

## 9. Installation & Running

### Prerequisites

| Tool | Minimum version | Notes |
|---|---|---|
| **Node.js** | 18 LTS or later | [nodejs.org](https://nodejs.org) |
| **npm** | 9+ (bundled with Node) | or use Yarn/pnpm |
| **Expo CLI** | latest | installed automatically via `npx` |
| **iOS Simulator** | Xcode 15+ | macOS only |
| **Android Emulator** | Android Studio + AVD | or a physical Android device |
| **Expo Go** (optional) | latest from App Store / Play Store | for quick device testing without a simulator |

### Step 1 — Clone or download the project

```bash
cd "path/to/your/projects"
# if using git:
git clone <repo-url> NotesApp
cd NotesApp
```

### Step 2 — Install dependencies

```bash
npm install
```

This installs all packages listed in `package.json` into `node_modules/`.

### Step 3 — Start the Expo development server

```bash
npm start
# or equivalently:
npx expo start
```

The Metro bundler starts and displays a QR code plus key commands in the terminal.

### Step 4 — Open the app

Choose one of:

| Option | Command / Action |
|---|---|
| **iOS Simulator** | Press `i` in the terminal (requires macOS + Xcode) |
| **Android Emulator** | Press `a` in the terminal (requires Android Studio AVD running) |
| **Physical device** | Scan the QR code with the **Expo Go** app |
| **Web browser** | Press `w` in the terminal (limited native feature support) |

### Step 5 — (Optional) Run directly on a platform

```bash
npm run ios       # opens iOS Simulator directly
npm run android   # opens Android Emulator directly
npm run web       # opens browser
```

### TypeScript checking

The project uses strict TypeScript. The IDE (VS Code / Cursor) will show type errors inline. There is no separate `tsc --build` step required to run the app, but you can run:

```bash
npx tsc --noEmit
```

to check for type errors without producing output files.

---

## 10. Scripts

| Script | Command | Description |
|---|---|---|
| `start` | `expo start` | Start Metro bundler (interactive) |
| `ios` | `expo start --ios` | Start and launch iOS Simulator |
| `android` | `expo start --android` | Start and launch Android Emulator |
| `web` | `expo start --web` | Start and open browser |
| `lint` | `expo lint` | Run Expo's ESLint configuration |
| `reset-project` | `node ./scripts/reset-project.js` | Utility to reset the project scaffold |

---

## 11. Dependencies

### Runtime

| Package | Version | Purpose |
|---|---|---|
| `expo` | ~55.0.23 | Core Expo SDK |
| `expo-router` | ~55.0.14 | File-system based routing |
| `expo-splash-screen` | ~55.0.20 | Controlled splash screen hiding |
| `expo-status-bar` | ~55.0.6 | Status bar style control |
| `expo-font` | ~55.0.7 | Custom font loading |
| `expo-symbols` | ~55.0.8 | SF Symbols on iOS |
| `expo-image` | ~55.0.10 | Optimised image component |
| `expo-glass-effect` | ~55.0.11 | Glass/blur visual effects |
| `expo-constants` | ~55.0.16 | App-level constants |
| `expo-device` | ~55.0.16 | Device information |
| `expo-linking` | ~55.0.15 | Deep link handling |
| `expo-system-ui` | ~55.0.17 | System UI configuration |
| `expo-web-browser` | ~55.0.15 | In-app browser |
| `react` | 19.2.0 | React core |
| `react-dom` | 19.2.0 | React DOM (for web target) |
| `react-native` | 0.83.6 | React Native framework |
| `react-native-reanimated` | 4.2.1 | Smooth animations |
| `react-native-gesture-handler` | ~2.30.0 | Native gesture recognition |
| `react-native-worklets` | 0.7.4 | JS worklets (Reanimated dependency) |
| `react-native-screens` | ~4.23.0 | Native screen containers |
| `react-native-safe-area-context` | ~5.6.2 | Safe area inset handling |
| `react-native-web` | ~0.21.0 | React Native → DOM |
| `@react-navigation/native` | ^7.1.33 | Navigation core |
| `@react-navigation/bottom-tabs` | ^7.15.5 | Bottom tab navigator |
| `@react-navigation/elements` | ^2.9.10 | Shared navigation UI elements |

### Development

| Package | Version | Purpose |
|---|---|---|
| `typescript` | ~5.9.2 | Static type checking |
| `@types/react` | ~19.2.2 | React type definitions |

---

## App Configuration Highlights (`app.json`)

| Setting | Value |
|---|---|
| Name | `NotesApp` |
| Version | `1.0.0` |
| Orientation | Portrait |
| Scheme (deep link) | `notesapp://` |
| `userInterfaceStyle` | `automatic` (follows OS dark/light) |
| Typed routes | Enabled (`experiments.typedRoutes: true`) |
| React Compiler | Enabled (`experiments.reactCompiler: true`) |
| Splash background | `#208AEF` (Expo blue) |
| Android predictive back | Disabled |

---

## TypeScript Path Aliases

The `tsconfig.json` maps two aliases so imports stay clean regardless of folder depth:

| Alias | Resolves to |
|---|---|
| `@/*` | `./src/*` |
| `@/assets/*` | `./assets/*` |

**Examples:**

```ts
import { useTheme } from "@/theme/ThemeContext";   // → src/theme/ThemeContext.tsx
import { SEED_NOTES } from "@/data/notes";          // → src/data/notes.ts
import logo from "@/assets/images/logo-glow.png";   // → assets/images/logo-glow.png
```

---

*Built with Expo SDK 55 · React Native 0.83 · React 19 · TypeScript 5.9*
