"use client"
import { X, Download } from "lucide-react"

interface ImageLightboxProps {
  isOpen: boolean
  imageUrl: string
  imageName: string
  onClose: () => void
}

export function ImageLightbox({ isOpen, imageUrl, imageName, onClose }: ImageLightboxProps) {
  if (!isOpen) return null

  const handleDownload = () => {
    const link = document.createElement("a")
    link.href = imageUrl
    link.download = imageName
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div className="relative max-w-4xl max-h-[90vh] flex flex-col">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute -top-10 right-0 text-white hover:text-gray-300 transition"
          aria-label="Close"
        >
          <X size={32} />
        </button>

        {/* Image */}
        <img
          src={imageUrl || "/placeholder.svg"}
          alt={imageName}
          className="max-w-full max-h-[80vh] object-contain rounded-lg"
        />

        {/* Download Button */}
        <div className="flex justify-center mt-4">
          <button
            onClick={handleDownload}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition"
          >
            <Download size={18} />
            Download Image
          </button>
        </div>
      </div>
    </div>
  )
}
