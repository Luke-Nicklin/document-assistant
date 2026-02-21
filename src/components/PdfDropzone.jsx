import { useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { FileUp } from 'lucide-react'

export default function PdfDropzone({ onFilesAccepted, disabled }) {
  const onDrop = useCallback(
    (acceptedFiles) => {
      if (acceptedFiles.length) onFilesAccepted(acceptedFiles)
    },
    [onFilesAccepted]
  )

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'application/pdf': ['.pdf'] },
    maxFiles: 5,
    disabled,
    multiple: true,
  })

  return (
    <div
      {...getRootProps()}
      className={`
        border-2 border-dashed rounded-md px-4 py-3 flex items-center gap-3 cursor-pointer
        transition-colors
        ${isDragActive
          ? 'border-[var(--color-govuk-brand)] bg-[var(--color-govuk-brand)]/5'
          : 'border-[var(--color-govuk-border)] hover:border-[var(--color-govuk-brand)] hover:bg-[var(--color-govuk-surface)]'
        }
        ${disabled ? 'opacity-60 cursor-not-allowed' : ''}
      `}
    >
      <input {...getInputProps()} aria-label="Upload PDF files" />
      <FileUp className="shrink-0 text-[var(--color-govuk-brand)]" size={24} />
      <span className="text-[var(--color-govuk-text)] text-sm">
        {isDragActive
          ? 'Drop PDFs here…'
          : 'Drag and drop PDFs here, or click to select'}
      </span>
    </div>
  )
}
