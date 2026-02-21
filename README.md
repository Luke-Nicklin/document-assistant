# Document assistant

A React web app with a GOV.UK-inspired layout: PDF dropzone, chat panel, and Mermaid.js logic flow diagram canvas.

## Stack

- **React** (Vite)
- **Tailwind CSS** (v4)
- **Lucide React** (icons)
- **Mermaid.js** (diagrams)
- **react-dropzone** (PDF uploads)

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Features

- **Header**: “Document assistant” title and a dropzone that accepts PDFs (drag-and-drop or click).
- **Split view**:
  - **Left**: Chat interface with placeholder messages and a text input. Asking for a “diagram” or “logic flow” triggers a hint and focuses the diagram panel.
  - **Right**: Mermaid canvas with a default flowchart; you can edit the Mermaid source in the textarea and see the diagram update.

## Build

```bash
npm run build
```

Output is in `dist/`.
# document-assistant
# document-assistant
