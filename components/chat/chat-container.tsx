"use client"

import { useState, useEffect } from "react"
import type { User } from "@/hooks/use-auth"
import { useChatHistory } from "@/hooks/use-chat-history"
import { ChatHeader } from "./chat-header"
import { ChatMessages, type Message } from "./chat-messages"
import { ChatInputWithFiles, type FileUpload } from "./chat-input-with-files"
import { ChatSidebar } from "./chat-sidebar"

interface ChatContainerProps {
  user: User
  onSignOut: () => void
}

export function ChatContainer({ user, onSignOut }: ChatContainerProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: "Hi there! I'm your AI assistant. How can I help you today?",
      timestamp: new Date(Date.now() - 60000),
    },
  ])
  const [currentModel, setCurrentModel] = useState("gpt-4")
  const [mathModeEnabled, setMathModeEnabled] = useState(false)
  const [currentSessionId, setCurrentSessionId] = useState<string | undefined>()
  const [isLoading, setIsLoading] = useState(false)
  const { sessions, addSession, deleteSession, updateSessionMessageCount } = useChatHistory()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  // Prevent background scroll when the mobile drawer is open
  useEffect(() => {
    if (sidebarOpen) {
      const original = document.body.style.overflow
      document.body.style.overflow = "hidden"
      return () => {
        document.body.style.overflow = original
      }
    }
  }, [sidebarOpen])

  const handleSendMessage = async (content: string, files: FileUpload[]) => {
    const isGenerateRequest = content.toLowerCase().includes("generate")

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content,
      timestamp: new Date(),
      files: files.length > 0 ? files : undefined,
    }
    setMessages((prev) => [...prev, userMessage])

    if (!currentSessionId) {
      const title = content.slice(0, 30) || "New Chat"
      const session = addSession(title)
      setCurrentSessionId(session.id)
    }

    if (currentSessionId) {
      updateSessionMessageCount(currentSessionId, messages.length + 1)
    }

    setIsLoading(true)

    if (isGenerateRequest) {
      const loadingMessage: Message = {
        id: (Date.now() + 0.5).toString(),
        role: "assistant",
        content: "🎨 Generating your image... This may take a moment.",
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, loadingMessage])
    }

    try {
      if (isGenerateRequest) {
        const response = await fetch("/api/image/generate", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            prompt: content,
          }),
        })

        if (!response.ok) {
          throw new Error("Failed to generate image")
        }

        const data = await response.json()
        const imageUrl = data.image_url

        setMessages((prev) => {
          const filtered = prev.filter((msg) => msg.content !== "🎨 Generating your image... This may take a moment.")
          return [
            ...filtered,
            {
              id: (Date.now() + 1).toString(),
              role: "assistant",
              content: `Generated image for: "${content}"`,
              timestamp: new Date(),
              files: [
                {
                  id: (Date.now() + 2).toString(),
                  name: `generated-${Date.now()}.png`,
                  type: "image",
                  size: 0,
                  preview: imageUrl,
                },
              ],
            },
          ]
        })
      } else {
        const messageContent: any = content
        const apiMessages = messages.map((msg) => {
          let msgContent: any = msg.content

          if (mathModeEnabled && msg.files && msg.files.length > 0) {
            msgContent = [
              { type: "text", text: msg.content },
              ...msg.files
                .filter((f) => f.type === "image")
                .map((f) => ({
                  type: "image_url",
                  image_url: {
                    url: f.preview,
                  },
                })),
            ]
          }

          return {
            role: msg.role,
            content: msgContent,
          }
        })

        if (files.length > 0 && mathModeEnabled) {
          apiMessages.push({
            role: "user",
            content: [
              { type: "text", text: content },
              ...files
                .filter((f) => f.type === "image")
                .map((f) => ({
                  type: "image_url",
                  image_url: {
                    url: f.preview,
                  },
                })),
            ],
          })
        } else {
          apiMessages.push({ role: "user", content })
        }

        const response = await fetch("/api/chat", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            messages: apiMessages,
            model: currentModel,
            mathMode: mathModeEnabled,
          }),
        })

        if (!response.ok) {
          throw new Error("Failed to get response from Venice AI")
        }

        const data = await response.json()
        const assistantContent = data.choices?.[0]?.message?.content || "Sorry, I couldn't generate a response."

        const assistantMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: assistantContent,
          timestamp: new Date(),
          isMathResponse: mathModeEnabled,
        }
        setMessages((prev) => [...prev, assistantMessage])
      }
    } catch (error) {
      console.error("[v0] Error processing request:", error)
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content:
          "Sorry, there was an error processing your request. Please make sure your Venice API key is configured.",
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const handleEnhanceImage = async (imageFile: FileUpload, prompt: string) => {
    if (!imageFile.preview) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: `Enhance image: ${prompt}`,
      timestamp: new Date(),
      files: [imageFile],
    }
    setMessages((prev) => [...prev, userMessage])

    setIsLoading(true)
    try {
      const response = await fetch("/api/image/enhance", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          imageBase64: imageFile.preview,
          prompt,
        }),
      })

      if (!response.ok) {
        let errorMessage = "Failed to enhance image"
        try {
          const errorData = await response.json()
          errorMessage = errorData.error || errorMessage
        } catch {
          const errorText = await response.text()
          errorMessage = errorText || errorMessage
        }
        throw new Error(errorMessage)
      }

      const data = await response.json()
      const enhancedImageUrl = data.image_url || data.image_data

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: `Image enhanced successfully! Here's your enhanced image.`,
        timestamp: new Date(),
        files: [
          {
            id: (Date.now() + 2).toString(),
            name: `enhanced-${imageFile.name}`,
            type: "image",
            size: imageFile.size,
            preview: enhancedImageUrl,
          },
        ],
      }
      setMessages((prev) => [...prev, assistantMessage])
    } catch (error) {
      console.error("[v0] Error enhancing image:", error)
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: error instanceof Error ? error.message : "Sorry, I couldn't enhance the image. Please try again.",
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const handleUpscaleImage = async (imageUrl: string, imageName: string, scale: number) => {
    setIsLoading(true)
    try {
      const response = await fetch("/api/image/upscale", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          imageBase64: imageUrl,
          scale: scale,
          enhance: scale === 1,
        }),
      })

      if (!response.ok) {
        let errorMessage = "Failed to upscale image"
        try {
          const errorData = await response.json()
          errorMessage = errorData.error || errorMessage
        } catch {
          const errorText = await response.text()
          errorMessage = errorText || errorMessage
        }
        throw new Error(errorMessage)
      }

      const data = await response.json()
      const upscaledImageUrl = data.image_url || data.image_data

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: `Image ${scale}x upscaled successfully!`,
        timestamp: new Date(),
        files: [
          {
            id: (Date.now() + 2).toString(),
            name: `upscaled-${scale}x-${imageName}`,
            type: "image",
            size: 0,
            preview: upscaledImageUrl,
          },
        ],
      }
      setMessages((prev) => [...prev, assistantMessage])
    } catch (error) {
      console.error("[v0] Error upscaling image:", error)
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: error instanceof Error ? error.message : "Sorry, I couldn't upscale the image. Please try again.",
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const handleNewChat = () => {
    setMessages([
      {
        id: "1",
        role: "assistant",
        content: "Hi there! I'm your AI assistant. How can I help you today?",
        timestamp: new Date(),
      },
    ])
    setCurrentSessionId(undefined)
  }

  const handleSelectSession = (id: string) => {
    setCurrentSessionId(id)
    // TODO: Load messages for this session from storage
  }

  return (
    <div className="h-screen flex bg-white overflow-hidden">
      {/* Desktop sidebar */}
      <div className="hidden md:block">
        <ChatSidebar
          sessions={sessions}
          currentSessionId={currentSessionId}
          onSelectSession={handleSelectSession}
          onNewChat={handleNewChat}
          onDeleteSession={deleteSession}
          onModelChange={setCurrentModel}
          currentModel={currentModel}
          onMathModeChange={setMathModeEnabled}
          mathModeEnabled={mathModeEnabled}
          variant="sidebar"
          showCollapseToggle={true}
        />
      </div>

      {/* Mobile drawer */}
      {sidebarOpen && (
        <>
          <div
            className="fixed inset-0 z-40 bg-black/40 md:hidden"
            onClick={() => setSidebarOpen(false)}
          />
          <aside
            className={`fixed left-0 top-0 z-50 h-full w-64 md:hidden transform transition-transform duration-300 bg-white shadow-xl ${
              sidebarOpen ? "translate-x-0" : "-translate-x-full"
            }`}
            role="dialog"
            aria-modal="true"
          >
            <ChatSidebar
              sessions={sessions}
              currentSessionId={currentSessionId}
              onSelectSession={(id) => {
                setSidebarOpen(false)
                handleSelectSession(id)
              }}
              onNewChat={() => {
                setSidebarOpen(false)
                handleNewChat()
              }}
              onDeleteSession={deleteSession}
              onModelChange={setCurrentModel}
              currentModel={currentModel}
              onMathModeChange={setMathModeEnabled}
              mathModeEnabled={mathModeEnabled}
              variant="drawer"
              showCollapseToggle={false}
            />
          </aside>
        </>
      )}

      {/* Main Chat Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        <ChatHeader user={user} onSignOut={onSignOut} onToggleSidebar={() => setSidebarOpen((v) => !v)} />
        <ChatMessages
          messages={messages}
          onUpscaleImage={handleUpscaleImage}
          isLoading={isLoading}
        />
        <ChatInputWithFiles
          onSendMessage={handleSendMessage}
          onEnhanceImage={handleEnhanceImage}
          isLoading={isLoading}
        />
      </div>
    </div>
  )
}
