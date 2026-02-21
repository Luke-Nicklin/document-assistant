import { useEffect, useRef, useState } from 'react'
import mermaid from 'mermaid'
import { GitBranch } from 'lucide-react'

const DEFAULT_DIAGRAM = `flowchart LR
  A[Start] --> B{Decision}
  B -->|Yes| C[Action 1]
  B -->|No| D[Action 2]
  C --> E[End]
  D --> E`

export default function MermaidCanvas({ diagramCode, onDiagramChange }) {
  const containerRef = useRef(null)
  const [error, setError] = useState(null)
  const [code, setCode] = useState(diagramCode ?? DEFAULT_DIAGRAM)

  useEffect(() => {
    mermaid.initialize({
      startOnLoad: false,
      theme: 'neutral',
      securityLevel: 'loose',
      flowchart: { useMaxWidth: true, htmlLabels: true },
    })
  }, [])

  useEffect(() => {
    setCode(diagramCode ?? DEFAULT_DIAGRAM)
  }, [diagramCode])

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    setError(null)
    el.innerHTML = ''

    const pre = document.createElement('pre')
    pre.className = 'mermaid'
    pre.textContent = code
    el.appendChild(pre)

    mermaid
      .run({
        nodes: [pre],
        suppressErrors: false,
      })
      .catch((err) => {
        setError(err.message || 'Diagram could not be rendered.')
      })
  }, [code])

  const handleTextChange = (e) => {
    const value = e.target.value
    setCode(value)
    onDiagramChange?.(value)
  }

  return (
    <div className="flex flex-col h-full bg-[var(--color-govuk-surface)] border border-[var(--color-govuk-border)] rounded-md overflow-hidden">
      <div className="px-4 py-3 border-b border-[var(--color-govuk-border)] bg-[var(--color-govuk-background)] flex items-center gap-2">
        <GitBranch className="text-[var(--color-govuk-brand)]" size={20} />
        <h2 className="text-base font-semibold text-[var(--color-govuk-text)]">
          Logic flow diagram
        </h2>
      </div>
      <div className="flex-1 min-h-0 flex flex-col md:flex-row gap-0 md:gap-4 p-4">
        <div className="flex-1 min-h-[200px] overflow-auto border border-[var(--color-govuk-border)] rounded-md bg-[var(--color-govuk-background)] p-4 flex items-center justify-center">
          {error ? (
            <p className="text-sm text-red-600">{error}</p>
          ) : (
            <div ref={containerRef} className="mermaid-container w-full flex justify-center" />
          )}
        </div>
        <div className="w-full md:w-80 shrink-0 flex flex-col">
          <label htmlFor="mermaid-source" className="text-sm font-medium text-[var(--color-govuk-text)] mb-1">
            Mermaid source
          </label>
          <textarea
            id="mermaid-source"
            value={code}
            onChange={handleTextChange}
            placeholder="Enter Mermaid diagram code…"
            className="flex-1 min-h-[120px] w-full rounded-md border border-[var(--color-govuk-border)] px-3 py-2 text-sm font-mono text-[var(--color-govuk-text)] placeholder:text-[var(--color-govuk-text-secondary)] focus:border-[var(--color-govuk-brand)] resize-y"
            spellCheck={false}
          />
        </div>
      </div>
    </div>
  )
}
