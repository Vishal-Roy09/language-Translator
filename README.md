# Language Translator

A web application for translating text between Hindi and other languages, with integrated glossary management capabilities.

## Features

- Text translation between Hindi and other languages
- Glossary management for consistent translations
- User-friendly interface
- Offline capability with mock adapter

## Setup

1. Clone the repository
2. Install dependencies:
   ```
   npm install
   ```
3. Start the development server:
   ```
   npm run dev
   ```
4. Open the application in your browser at the URL shown in the terminal

## Project Structure

```
rajbhasha-translator/
├─ package.json
├─ index.html
├─ README.md
├─ src/
│  ├─ main.jsx
│  ├─ App.jsx
│  ├─ styles.css
│  ├─ components/
│  │  ├─ Translator.jsx
│  │  └─ GlossaryManager.jsx
│  ├─ services/
│  │  └─ translator.js
│  └─ adapters/
│     └─ mockAdapter.js
```

## Technologies Used

- React
- Vite
- CSS

## License

MIT