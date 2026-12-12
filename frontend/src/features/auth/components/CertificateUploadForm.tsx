
import { useRef, useState, type ChangeEvent } from 'react'

interface CertificateUploadFormProps {
    files: File[]
    onChange: (files: File[]) => void
}

const MAX_FILES = 5
const MAX_FILE_SIZE = 10 * 1024 * 1024

const allowedExtensions = ['pdf', 'jpg', 'jpeg', 'png']

function CertificateUploadForm({
    files,
    onChange,
}: CertificateUploadFormProps) {
    const [error, setError] = useState('')
    const inputRef = useRef<HTMLInputElement>(null)

    const handleFileChange = (
        event: ChangeEvent<HTMLInputElement>,
    ) => {
        const selectedFiles = Array.from(event.target.files ?? [])

        setError('')

        const invalidFile = selectedFiles.find((file) => {
            const extension = file.name.split('.').pop()?.toLowerCase()

            return (
                !extension ||
                !allowedExtensions.includes(extension) ||
                file.size > MAX_FILE_SIZE
            )
        })

        if (invalidFile) {
            setError(
                'Use PDF, JPG or PNG files. Each file must be 10 MB or smaller.',
            )
            event.target.value = ''
            return
        }

        const combined = [...files]

        for (const file of selectedFiles) {
            const duplicate = combined.some(
                (existing) =>
                    existing.name === file.name &&
                    existing.size === file.size,
            )

            if (!duplicate) {
                combined.push(file)
            }
        }

        if (combined.length > MAX_FILES) {
            setError('You can upload a maximum of 5 files.')
            event.target.value = ''
            return
        }

        onChange(combined)
        event.target.value = ''
    }

    const removeFile = (index: number) => {
        onChange(files.filter((_, fileIndex) => fileIndex !== index))
        setError('')
    }

    return (
        <div className="space-y-6">
            <div>
                <h3 className="text-lg font-semibold text-white">
                    Verification Documents
                </h3>

                <p className="mt-1 text-sm text-slate-400">
                    Upload documents that demonstrate your professional qualifications.
                </p>
            </div>

            {/* Upload area */}
            <div className="rounded-xl border border-dashed border-slate-600 bg-[#111c32] p-6 text-center">
                <div className="mb-3 text-3xl text-blue-400">
                    ↑
                </div>

                <p className="font-medium text-white">
                    Upload your certificates
                </p>

                <p className="mt-2 text-sm text-slate-400">
                    PDF, JPG or PNG
                </p>

                <p className="mt-1 text-xs text-slate-500">
                    Maximum 5 files, 10 MB each
                </p>

                <input
                    ref={inputRef}
                    type="file"
                    multiple
                    accept=".pdf,.jpg,.jpeg,.png"
                    onChange={handleFileChange}
                    className="hidden"
                />

                <button
                    type="button"
                    onClick={() => inputRef.current?.click()}
                    className="mt-5 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-500"
                >
                    Choose files
                </button>
            </div>

            {error && (
                <p className="text-sm text-red-400">{error}</p>
            )}

            {/* Selected documents */}
            <div>
                <div className="mb-3 flex items-center justify-between">
                    <h4 className="text-sm font-medium text-slate-300">
                        Selected documents
                    </h4>

                    <span className="text-xs text-slate-500">
                        {files.length}/{MAX_FILES}
                    </span>
                </div>

                {files.length === 0 ? (
                    <div className="rounded-lg border border-slate-700 bg-[#111c32] p-4 text-center text-sm text-slate-500">
                        No documents selected yet.
                    </div>
                ) : (
                    <div className="space-y-2">
                        {files.map((file, index) => (
                            <div
                                key={`${file.name}-${file.size}`}
                                className="flex items-center justify-between gap-3 rounded-lg border border-slate-700 bg-[#111c32] p-3"
                            >
                                <div className="min-w-0">
                                    <p className="truncate text-sm text-white">
                                        {file.name}
                                    </p>

                                    <p className="mt-1 text-xs text-slate-500">
                                        {(file.size / (1024 * 1024)).toFixed(2)} MB
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => removeFile(index)}
                                    className="shrink-0 text-sm text-red-400 hover:text-red-300"
                                >
                                    Remove
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Important information */}
            <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 p-4">
                <p className="text-sm font-medium text-amber-400">
                    Important
                </p>

                <p className="mt-2 text-xs leading-5 text-slate-400">
                    Make sure your documents are genuine and readable.
                    SkillBridge administrators will review your submitted
                    information before approving your freelancer application.
                </p>
            </div>
        </div>
    )
}

export default CertificateUploadForm
