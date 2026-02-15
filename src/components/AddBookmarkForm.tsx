"use client"

import { useState, FormEvent } from "react"

interface AddBookmarkFormProps {
  onSubmit: (url: string, title: string) => Promise<void>
}

export default function AddBookmarkForm({ onSubmit }: AddBookmarkFormProps) {
  const [url, setUrl] = useState("")
  const [title, setTitle] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!url.trim() || !title.trim() || submitting) return

    setSubmitting(true)
    setError(null)

    try {
      await onSubmit(url, title)
      setUrl("")
      setTitle("")
    } catch (err) {
      setError("Failed to add bookmark. Please try again.")
      console.error(err)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="bg-slate-900 rounded-lg shadow-lg p-6 mb-8">
      <h2 className="text-2xl font-semibold mb-4 text-white">
        Add New Bookmark
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="title"
            className="block text-sm font-medium text-gray-300 mb-2"
          >
            Title
          </label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter bookmark title"
            required
            className="w-full px-4 py-2 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-800 focus:border-transparent bg-linear-to-r from-gray-900 via-slate-800 to-gray-900  text-white"
          />
        </div>
        <div>
          <label
            htmlFor="url"
            className="block text-sm font-medium text-gray-300 mb-2"
          >
            URL
          </label>
          <input
            type="text"
            id="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://example.com"
            required
            className="w-full px-4 py-2 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-800 focus:border-transparent bg-linear-to-r from-gray-900 via-slate-800 to-gray-900  text-white"
          />
        </div>
        {error && (
          <div className="text-red-600 dark:text-red-400 text-sm">{error}</div>
        )}
        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-blue-800 hover:bg-blue-700 disabled:bg-blue-900 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-200"
        >
          {submitting ? "Adding..." : "Add Bookmark"}
        </button>
      </form>
    </div>
  )
}
