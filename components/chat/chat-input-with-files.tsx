"use client"

import type React from "react"
import { useState, useRef } from "react"
import { Upload, ImageIcon, X, Send, Sparkles } from "lucide-react"

interface FileUpload {
  id: string
  name: string
  type: "file" | "image"
  size: number
  preview?: string
}

interface ChatInputWithFilesProps {
  onSendMessage: (message: string, files: FileUpload[]) => void
  onEnhanceImage?: (imageFile: FileUpload, prompt: string) => void
  disabled?: boolean
  isLoading?: boolean
}

export function ChatInputWithFiles({ onSendMessage, onEnhanceImage, disabled, isLoading }: ChatInputWithFilesProps) {
  const [input, setInput] = useState("")
  const [files, setFiles] = useState<FileUpload[]>([])
  const [enhancingImageId, setEnhancingImageId] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const imageInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>, type: "file" | "image") => {
    const selectedFiles = e.currentTarget.files
    if (!selectedFiles) return

    Array.from(selectedFiles).forEach((file) => {
      const fileUpload: FileUpload = {
        id: Date.now().toString() + Math.random(),
        name: file.name,
        type,
        size: file.size,
      }

      // Create preview for images
      if (type === "image") {
        const reader = new FileReader()
        reader.onload = (event) => {
          setFiles((prev) =>
            prev.map((f) => (f.id === fileUpload.id ? { ...f, preview: event.target?.result as string } : f)),
          )
        }
        reader.readAsDataURL(file)
      }

      setFiles((prev) => [...prev, fileUpload])
    })

    // Reset input
    e.currentTarget.value = ""
  }

  const removeFile = (id: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id))
  }

  const handleEnhanceImage = (imageFile: FileUpload) => {
    if (onEnhanceImage && input.trim()) {
      setEnhancingImageId(imageFile.id)
      onEnhanceImage(imageFile, input)
      setInput("")
      setFiles((prev) => prev.filter((f) => f.id !== imageFile.id))
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (input.trim() || files.length > 0) {
      onSendMessage(input, files)
      setInput("")
      setFiles([])
    }
  }

  const hasImageAndPrompt = files.some((f) => f.type === "image") && input.trim()

  return (
    <form onSubmit={handleSubmit} className="border-t border-slate-200 bg-white p-6">
      {/* File Previews */}
      {files.length > 0 && (
        <div className="mb-4 flex flex-wrap gap-3">
          {files.map((file) => (
            <div key={file.id} className="relative bg-slate-100 rounded-lg p-2 flex items-center gap-2 group">
              {file.type === "image" && file.preview ? (
                <img
                  src={file.preview || "/placeholder.svg"}
                  alt={file.name}
                  className="w-12 h-12 rounded object-cover"
                />
              ) : (
                <div className="w-12 h-12 bg-slate-200 rounded flex items-center justify-center">
                  <Upload size={20} className="text-slate-500" />
                </div>
              )}
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium truncate">{file.name}</p>
                <p className="text-xs text-slate-500">{(file.size / 1024).toFixed(1)} KB</p>
              </div>

              {file.type === "image" && hasImageAndPrompt && (
                <button
                  type="button"
                  onClick={() => handleEnhanceImage(file)}
                  disabled={enhancingImageId === file.id || isLoading}
                  className="p-1 rounded bg-amber-100 hover:bg-amber-200 disabled:opacity-50 transition"
                  title="Enhance image"
                >
                  <Sparkles size={16} className="text-amber-600" />
                </button>
              )}

              <button
                type="button"
                onClick={() => removeFile(file.id)}
                className="opacity-0 group-hover:opacity-100 transition"
              >
                <X size={16} className="text-slate-500 hover:text-red-500" />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Input Area */}
      <div className="flex gap-3">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={disabled || isLoading}
          placeholder={hasImageAndPrompt ? "Describe how to enhance the image..." : "Type a message or upload files..."}
          className="flex-1 rounded-lg border border-slate-200 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:bg-slate-50"
        />

        {/* File Upload Button */}
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={disabled || isLoading}
          className="px-3 py-2 rounded-lg bg-slate-100 text-slate-600 hover:bg-slate-200 disabled:opacity-50 transition"
          title="Upload file"
        >
          <Upload size={20} />
        </button>

        {/* Image Upload Button */}
        <button
          type="button"
          onClick={() => imageInputRef.current?.click()}
          disabled={disabled || isLoading}
          className="px-3 py-2 rounded-lg bg-slate-100 text-slate-600 hover:bg-slate-200 disabled:opacity-50 transition"
          title="Upload image"
        >
          <ImageIcon size={20} />
        </button>

        {/* Send Button */}
        <button
          type="submit"
          disabled={disabled || isLoading || (!input.trim() && files.length === 0)}
          className="px-4 py-2 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 disabled:opacity-50 transition flex items-center gap-2"
        >
          {isLoading ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Sending...
            </>
          ) : (
            <>
              <Send size={18} />
              Send
            </>
          )}
        </button>
      </div>

      {/* Hidden File Inputs */}
      <input
        ref={fileInputRef}
        type="file"
        multiple
        onChange={(e) => handleFileSelect(e, "file")}
        className="hidden"
        accept=".pdf,.doc,.docx,.txt,.xlsx,.csv"
      />
      <input
        ref={imageInputRef}
        type="file"
        multiple
        onChange={(e) => handleFileSelect(e, "image")}
        className="hidden"
        accept="image/*"
      />
    </form>
  )
}

export type { FileUpload }
