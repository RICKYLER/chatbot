"use client"

import type React from "react"
import { useState, useRef } from "react"
import { Upload, ImageIcon, X, Send, Sparkles, Plus, Mic } from "lucide-react"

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
  const [plusOpen, setPlusOpen] = useState(false)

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
    <form onSubmit={handleSubmit} className="border-t border-slate-200 bg-white p-3 sm:p-6">
      {/* File Previews */}
      {files.length > 0 && (
        <div className="mb-3 sm:mb-4 flex flex-wrap gap-3">
          {files.map((file) => (
            <div key={file.id} className="relative bg-slate-100 rounded-lg p-2 flex items-center gap-2 group w-full sm:w-auto">
              {file.type === "image" && file.preview ? (
                <img
                  src={file.preview || "/placeholder.svg"}
                  alt={file.name}
                  className="w-12 h-12 sm:w-14 sm:h-14 rounded object-cover"
                />
              ) : (
                <div className="w-12 h-12 bg-slate-200 rounded flex items-center justify-center">
                  <Upload size={20} className="text-slate-500" />
                </div>
              )}
              <div className="flex-1 min-w-0">
                <p className="text-[11px] sm:text-xs font-medium truncate">{file.name}</p>
                <p className="text-[11px] sm:text-xs text-slate-500">{(file.size / 1024).toFixed(1)} KB</p>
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

      {/* Mobile Minimal Input */}
      <div className="sm:hidden relative">
        <div className="flex items-center gap-2 bg-slate-100 border border-slate-200 rounded-full px-2 py-1.5">
          {/* Plus (mobile upload menu) */}
          <button
            type="button"
            aria-label="Add"
            onClick={() => setPlusOpen((v) => !v)}
            disabled={disabled || isLoading}
            className="shrink-0 w-9 h-9 rounded-full bg-slate-200 hover:bg-slate-300 text-slate-700 flex items-center justify-center"
          >
            <Plus size={18} />
          </button>

          {/* Text input */}
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={disabled || isLoading}
            placeholder={hasImageAndPrompt ? "Describe the enhancement..." : "Ask anything"}
            className="flex-1 bg-transparent outline-none text-sm px-1"
          />

          {/* Mic (non-functional placeholder) */}
          <button
            type="button"
            aria-label="Voice"
            disabled
            className="hidden xs:flex shrink-0 w-9 h-9 rounded-full bg-slate-200 text-slate-600 items-center justify-center"
            title="Voice input coming soon"
          >
            <Mic size={16} />
          </button>

          {/* Send */}
          <button
            type="submit"
            disabled={disabled || isLoading || (!input.trim() && files.length === 0)}
            aria-label="Send"
            className="shrink-0 w-9 h-9 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white flex items-center justify-center"
          >
            <Send size={16} />
          </button>
        </div>

        {/* Plus dropdown menu */}
        {plusOpen && (
          <div className="absolute bottom-12 left-2 z-10 w-44 rounded-xl border border-slate-200 bg-white shadow-lg overflow-hidden">
            <button
              type="button"
              onClick={() => {
                setPlusOpen(false)
                fileInputRef.current?.click()
              }}
              className="w-full px-3 py-2 text-sm text-left hover:bg-slate-50 flex items-center gap-2"
            >
              <Upload size={16} className="text-slate-600" /> Upload file
            </button>
            <button
              type="button"
              onClick={() => {
                setPlusOpen(false)
                imageInputRef.current?.click()
              }}
              className="w-full px-3 py-2 text-sm text-left hover:bg-slate-50 flex items-center gap-2"
            >
              <ImageIcon size={16} className="text-slate-600" /> Upload image
            </button>
          </div>
        )}
      </div>

      {/* Desktop/Tablet Input (capsule variant) */}
      <div className="hidden sm:block relative">
        <div className="flex items-center gap-3 bg-slate-50 border border-slate-200 rounded-full px-3 py-2">
          {/* Plus (upload menu) */}
          <button
            type="button"
            aria-label="Add"
            onClick={() => setPlusOpen((v) => !v)}
            disabled={disabled || isLoading}
            className="shrink-0 w-10 h-10 rounded-full bg-slate-200 hover:bg-slate-300 text-slate-700 flex items-center justify-center"
          >
            <Plus size={18} />
          </button>

          {/* Text input */}
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={disabled || isLoading}
            placeholder={hasImageAndPrompt ? "Describe how to enhance the image..." : "Ask anything"}
            className="flex-1 bg-transparent outline-none text-sm md:text-base px-1"
          />

          {/* Mic placeholder */}
          <button
            type="button"
            aria-label="Voice"
            disabled
            className="shrink-0 w-10 h-10 rounded-full bg-slate-200 text-slate-600 items-center justify-center hidden md:flex"
            title="Voice input coming soon"
          >
            <Mic size={18} />
          </button>

          {/* Send */}
          <button
            type="submit"
            disabled={disabled || isLoading || (!input.trim() && files.length === 0)}
            aria-label="Send"
            className="shrink-0 w-10 h-10 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white flex items-center justify-center"
          >
            {isLoading ? (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <Send size={18} />
            )}
          </button>
        </div>

        {/* Plus dropdown menu */}
        {plusOpen && (
          <div className="absolute bottom-12 left-3 z-10 w-52 rounded-xl border border-slate-200 bg-white shadow-lg overflow-hidden">
            <button
              type="button"
              onClick={() => {
                setPlusOpen(false)
                fileInputRef.current?.click()
              }}
              className="w-full px-4 py-2.5 text-sm text-left hover:bg-slate-50 flex items-center gap-2"
            >
              <Upload size={16} className="text-slate-600" /> Upload file
            </button>
            <button
              type="button"
              onClick={() => {
                setPlusOpen(false)
                imageInputRef.current?.click()
              }}
              className="w-full px-4 py-2.5 text-sm text-left hover:bg-slate-50 flex items-center gap-2"
            >
              <ImageIcon size={16} className="text-slate-600" /> Upload image
            </button>
          </div>
        )}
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
