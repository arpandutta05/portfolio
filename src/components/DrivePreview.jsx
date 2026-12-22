import { useEffect, useId, useRef } from "react"
import { Button } from "./ui/Button"

export default function DrivePreview({ file, onClose }) {
  const titleId = useId()
  const openDialog = useRef(null)
  useEffect(() => {
    if (file) openDialog.current.showModal()
  }, [file])

  return (
    <dialog
      ref={openDialog}
      aria-labelledby={titleId}
      onClose={onClose}
      className="m-auto w-[94vw] max-w-5xl rounded-2xl border border-white/15 bg-slate-900 p-0 text-white backdrop:bg-black/80"
    >
      <header className="flex items-center justify-between gap-3 px-4 py-3">
        <h3 id={titleId} className="font-semibold">{file?.title}</h3>
        <Button variant="ghost" onClick={() => openDialog.current.close()}>Close</Button>
      </header>
      {file && (
        <iframe
          title={file.title}
          src={`https://drive.google.com/file/d/${file.fileId}/preview`}
          className="block h-[75dvh] w-full border-0"
        />
      )}
    </dialog>
  )
}
