import { FileText, X } from 'lucide-react'

function formatSize(bytes) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export default function UploadedFilesList({ files, onRemove }) {
  if (!files?.length) return null

  return (
    <ul className="mt-3 space-y-2" role="list" aria-label="Uploaded files">
      {files.map((file, index) => (
        <li
          key={`${file.name}-${file.size}-${index}`}
          className="flex items-center gap-3 py-2 px-3 rounded-md border border-[var(--color-govuk-border)] bg-[var(--color-govuk-background)]"
        >
          <FileText
            className="shrink-0 text-[var(--color-govuk-brand)]"
            size={20}
            aria-hidden
          />
          <span className="min-w-0 flex-1 text-sm text-[var(--color-govuk-text)] truncate" title={file.name}>
            {file.name}
          </span>
          <span className="shrink-0 text-xs text-[var(--color-govuk-text-secondary)]">
            {formatSize(file.size)}
          </span>
          <button
            type="button"
            onClick={() => onRemove(index)}
            className="shrink-0 p-1.5 rounded-md text-[var(--color-govuk-text-secondary)] hover:bg-[var(--color-govuk-border)] hover:text-[var(--color-govuk-text)] transition-colors"
            aria-label={`Remove ${file.name}`}
          >
            <X size={18} />
          </button>
        </li>
      ))}
    </ul>
  )
}
