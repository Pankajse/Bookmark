"use client"

import BookmarkCard from "./BookmarkCard"
import type { Bookmark } from "@/hooks/useBookmarks"

interface BookmarksListProps {
  bookmarks: Bookmark[]
  onDelete: (id: string) => Promise<void>
}

export default function BookmarksList({
  bookmarks,
  onDelete,
}: BookmarksListProps) {
  if (bookmarks.length === 0) {
    return (
      <div className="bg-slate-900 rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-semibold mb-4 text-white">
          Your Bookmarks (0)
        </h2>
        <p className="text-gray-400 text-center py-8">
          No bookmarks yet. Add your first bookmark above!
        </p>
      </div>
    )
  }

  return (
    <div className="bg-slate-900 rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-semibold mb-4 text-white">
        Your Bookmarks ({bookmarks.length})
      </h2>
      <div className="space-y-4">
        {bookmarks.map((bookmark) => (
          <BookmarkCard
            key={bookmark.id}
            id={bookmark.id}
            title={bookmark.title}
            url={bookmark.url}
            created_at={bookmark.created_at}
            onDelete={onDelete}
          />
        ))}
      </div>
    </div>
  )
}
