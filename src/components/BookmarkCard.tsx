"use client"

import { Copy, ExternalLink, Trash2, Clock } from "lucide-react"

interface BookmarkCardProps {
  id: string
  title: string
  url: string
  created_at: string
  onDelete: (id: string) => void
}

export default function BookmarkCard({
  id,
  title,
  url,
  created_at,
  onDelete,
}: BookmarkCardProps) {
  const handleCopy = async () => {
    await navigator.clipboard.writeText(url)
  }

  const handleRedirect = () => {
    window.open(url, "_blank")
  }

  return (
    <div className="group relative backdrop-blur-xl bg-linear-to-r 
        from-gray-800 via-slate-700 to-gray-800  
      hover:border-white/20 transition-all duration-300 
      shadow-xl rounded-2xl p-5 text-white">

      {/* Soft Hover Glow */}
      <div className="absolute inset-0 rounded-2xl bg-linear-to-r 
        from-gray-900 via-slate-800 to-gray-900 
        opacity-0 group-hover:opacity-100 blur-xl transition duration-500" />

      <div className="relative flex justify-between items-start gap-4">

        {/* Left Section */}
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-semibold truncate">
            {title}
          </h3>

          <p className="text-sm text-white/60 truncate mt-1">
            {url}
          </p>

          <div className="flex items-center gap-2 mt-3 text-xs text-white/40">
            <Clock size={14} />
            {new Date(created_at).toLocaleDateString()}
          </div>
        </div>

        {/* Action Icons */}
        <div className="flex gap-2">

          {/* Copy */}
          <button
            onClick={handleCopy}
            className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition"
            title="Copy URL"
          >
            <Copy size={18} />
          </button>

          {/* Redirect */}
          <button
            onClick={handleRedirect}
            className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition"
            title="Open"
          >
            <ExternalLink size={18} />
          </button>

          {/* Delete */}
          <button
            onClick={() => onDelete(id)}
            className="p-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 
              text-red-400 transition"
            title="Delete"
          >
            <Trash2 size={18} />
          </button>

        </div>
      </div>
    </div>
  )
}
