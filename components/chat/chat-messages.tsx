"use client"

import { useState } from "react"
import type { FileUpload } from "./file-upload" // Added import for FileUpload
import { ImageActionsMenu } from "./image-actions-menu"
import { MathResponseFormatter } from "./math-response-formatter"

export interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
  files?: FileUpload[]
  isMathResponse?: boolean
}

interface ChatMessagesProps {
  messages: Message[]
  onUpscaleImage?: (imageUrl: string, imageName: string, scale: number) => void
  onEnhanceImage?: (imageUrl: string, imageName: string) => void
  isLoading?: boolean
}

export function ChatMessages({ messages, onUpscaleImage, onEnhanceImage, isLoading }: ChatMessagesProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [selectedImage, setSelectedImage] = useState<{ url: string; name: string } | null>(null)
  const [actionsMenuOpen, setActionsMenuOpen] = useState(false)

  const handleImageClick = (imageUrl: string, imageName: string) => {
    setSelectedImage({ url: imageUrl, name: imageName })
    setActionsMenuOpen(true)
  }

  const handleEnhance = () => {
    if (selectedImage && onEnhanceImage) {
      onEnhanceImage(selectedImage.url, selectedImage.name)
      setActionsMenuOpen(false)
      setSelectedImage(null)
    }
  }

  const handleUpscale = (scale: number) => {
    if (selectedImage && onUpscaleImage) {
      onUpscaleImage(selectedImage.url, selectedImage.name, scale)
      setActionsMenuOpen(false)
      setSelectedImage(null)
    }
  }

  return (
    <>
      <div className="flex-1 overflow-auto p-3 sm:p-6 space-y-3 sm:space-y-4">
        {messages.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <p className="text-lg font-semibold text-slate-900">Start a conversation</p>
              <p className="text-sm text-slate-500 mt-1">Ask me anything and I'll help you out</p>
            </div>
          </div>
        ) : (
          messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-[85%] sm:max-w-2xl px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg break-words ${
                  msg.role === "user"
                    ? "bg-indigo-600 text-white"
                    : msg.isMathResponse
                      ? "bg-slate-800 text-white"
                      : "bg-slate-100 text-slate-900"
                }`}
              >
                {msg.isMathResponse && msg.role === "assistant" ? (
                  <div className="text-sm">
                    <MathResponseFormatter content={msg.content} />
                  </div>
                ) : (
                  <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                )}

                {msg.files && msg.files.length > 0 && (
                  <div className="mt-2 sm:mt-3 space-y-2">
                    {msg.files.map((file) => (
                      <div key={file.id}>
                        {file.type === "image" && file.preview ? (
                          <div
                            className="cursor-pointer hover:opacity-90 transition"
                            onClick={() => handleImageClick(file.preview!, file.name)}
                          >
                            <img
                              src={file.preview || "/placeholder.svg"}
                              alt={file.name}
                              className="w-40 sm:w-64 max-w-full rounded-lg object-cover"
                            />
                          </div>
                        ) : (
                          <div
                            className={`flex items-center gap-2 p-2 rounded ${
                              msg.role === "user" ? "bg-indigo-500" : "bg-slate-200"
                            }`}
                          >
                            <div
                              className={`w-9 h-9 sm:w-10 sm:h-10 rounded flex items-center justify-center text-[10px] sm:text-xs font-bold ${
                                msg.role === "user" ? "bg-indigo-400" : "bg-slate-300"
                              }`}
                            >
                              {file.name.split(".").pop()?.toUpperCase()}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p
                                className={`text-[11px] sm:text-xs font-medium truncate ${
                                  msg.role === "user" ? "text-indigo-100" : "text-slate-700"
                                }`}
                              >
                                {file.name}
                              </p>
                              <p className={`text-[11px] sm:text-xs ${msg.role === "user" ? "text-indigo-200" : "text-slate-500"}`}>
                                {(file.size / 1024).toFixed(1)} KB
                              </p>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                <p
                  className={`text-[10px] sm:text-xs mt-1 ${
                    msg.role === "user" ? "text-indigo-100" : msg.isMathResponse ? "text-slate-400" : "text-slate-500"
                  }`}
                >
                  {msg.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                </p>
              </div>
            </div>
          ))
        )}
      </div>

      {selectedImage && actionsMenuOpen && (
        <ImageActionsMenu
          imageUrl={selectedImage.url}
          imageName={selectedImage.name}
          onEnhance={handleEnhance}
          onUpscale2x={() => handleUpscale(2)}
          onUpscale4x={() => handleUpscale(4)}
          isLoading={isLoading}
          onClose={() => {
            setActionsMenuOpen(false)
            setSelectedImage(null)
          }}
        />
      )}
    </>
  )
}
