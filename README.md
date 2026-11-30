# MultiText React Editor

A React text editor with several open documents and an on-screen keyboard.

## Features
- Multiple documents, shown side by side with tabs
- On-screen keyboard: Hebrew, upper- and lowercase English, digits, symbols and emojis
- Editing tools, including deleting a character, a word or the whole text
- Font, size and color styling
- Saving and opening documents per user in `localStorage`
- Login and sign-up screen backed by `localStorage` (demo only; do not enter a real password)

## Structure
| Component | Role |
|---|---|
| `App` | Top-level state and login gate |
| `TextBoard` | Open documents and the active one |
| `Screen` | Displays a document |
| `Keyboard` | On-screen keyboard |
| `Style` | Text style controls |
| `AdvancedOptions` | Editing tools |

## Tech stack
React 19 · Vite · CSS

## Running locally
```sh
npm install
npm run dev
```
