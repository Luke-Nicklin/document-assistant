import { useState } from 'react'
import PdfDropzone from './components/PdfDropzone'
import ChatPanel from './components/ChatPanel'
import MermaidCanvas from './components/MermaidCanvas'
import UploadedFilesList from './components/UploadedFilesList'

const INITIAL_CHAT_MESSAGES = [
  {
    id: 1,
    role: 'assistant',
    text: 'Upload a PDF to get started. Ask questions about the document (e.g. eligibility, appeals, deadlines, or the assessment process) and I’ll answer and show the relevant rule as a flowchart on the right.',
  },
]

function App() {
  const [uploadedFiles, setUploadedFiles] = useState([])
  const [diagramCode, setDiagramCode] = useState(null)
  const [chatMessages, setChatMessages] = useState(INITIAL_CHAT_MESSAGES)

  const handleFilesAccepted = (files) => {
    setUploadedFiles((prev) => [...prev, ...files])
  }

  const handleRemoveFile = (index) => {
    setUploadedFiles((prev) => prev.filter((_, i) => i !== index))
    setChatMessages(INITIAL_CHAT_MESSAGES)
    setDiagramCode(null)
  }

  const handleAssistantResponse = ({ text, mermaidCode }) => {
    if (mermaidCode) setDiagramCode(mermaidCode)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <header className="shrink-0 bg-[var(--color-govuk-surface)] border-b border-[var(--color-govuk-border)]">
        <div className="max-w-[1600px] mx-auto px-4 py-4">
          <h1 className="text-xl font-semibold text-[var(--color-govuk-text)] mb-3">
            Document assistant
          </h1>
          <PdfDropzone onFilesAccepted={handleFilesAccepted} />
          <UploadedFilesList files={uploadedFiles} onRemove={handleRemoveFile} />
        </div>
      </header>

      <main className="flex-1 min-h-0 p-4 max-w-[1600px] w-full mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 h-[calc(100vh-12rem)] min-h-[400px]">
          <div className="min-h-[300px] lg:min-h-0">
            <ChatPanel
              messages={chatMessages}
              onMessagesChange={setChatMessages}
              onAssistantResponse={handleAssistantResponse}
            />
          </div>
          <div className="min-h-[300px] lg:min-h-0">
            <MermaidCanvas
              diagramCode={diagramCode}
              onDiagramChange={setDiagramCode}
            />
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
