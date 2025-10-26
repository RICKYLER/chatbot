"use client"
import { Sparkles, ZoomIn, X } from "lucide-react"

interface ImageActionsMenuProps {
  imageUrl: string
  imageName: string
  onEnhance: () => void
  onUpscale2x: () => void
  onUpscale4x: () => void
  isLoading?: boolean
  onClose: () => void
}

export function ImageActionsMenu({
  imageUrl,
  imageName,
  onEnhance,
  onUpscale2x,
  onUpscale4x,
  isLoading,
  onClose,
}: ImageActionsMenuProps) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-slate-200">
          <h3 className="font-semibold text-slate-900">Image Options</h3>
          <button onClick={onClose} className="p-1 hover:bg-slate-100 rounded transition" disabled={isLoading}>
            <X size={20} className="text-slate-500" />
          </button>
        </div>

        {/* Image Preview */}
        <div className="p-4 bg-slate-50">
          <img
            src={imageUrl || "/placeholder.svg"}
            alt={imageName}
            className="w-full rounded-lg object-cover max-h-48"
          />
        </div>

        {/* Actions */}
        <div className="p-4 space-y-3">
          <button
            onClick={onEnhance}
            disabled={isLoading}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-amber-50 hover:bg-amber-100 disabled:opacity-50 transition border border-amber-200"
          >
            <Sparkles size={20} className="text-amber-600" />
            <div className="text-left">
              <p className="font-medium text-amber-900">Enhance</p>
              <p className="text-xs text-amber-700">Improve quality & clarity</p>
            </div>
          </button>

          <button
            onClick={onUpscale2x}
            disabled={isLoading}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-blue-50 hover:bg-blue-100 disabled:opacity-50 transition border border-blue-200"
          >
            <ZoomIn size={20} className="text-blue-600" />
            <div className="text-left">
              <p className="font-medium text-blue-900">Upscale 2x</p>
              <p className="text-xs text-blue-700">Double the resolution</p>
            </div>
          </button>

          <button
            onClick={onUpscale4x}
            disabled={isLoading}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-purple-50 hover:bg-purple-100 disabled:opacity-50 transition border border-purple-200"
          >
            <ZoomIn size={20} className="text-purple-600" />
            <div className="text-left">
              <p className="font-medium text-purple-900">Upscale 4x</p>
              <p className="text-xs text-purple-700">Quadruple the resolution</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  )
}
