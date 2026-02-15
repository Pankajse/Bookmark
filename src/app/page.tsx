"use client"

import { useAuth } from "@/hooks/useAuth"
import { useBookmarks } from "@/hooks/useBookmarks"
import { useBookmarksRealtime } from "@/hooks/useBookmarksRealtime"
import Header from "@/components/Header"
import AddBookmarkForm from "@/components/AddBookmarkForm"
import BookmarksList from "@/components/BookmarksList"

export default function HomePage() {
  const { user, loading, logout } = useAuth()
  const { bookmarks, loading: bookmarksLoading, addBookmark, deleteBookmark, setBookmarks } = useBookmarks(user)
  
  // Set up real-time subscriptions
  useBookmarksRealtime(user, setBookmarks)

  const handleAddBookmark = async (url: string, title: string) => {
    await addBookmark(url, title)
  }

  const handleDeleteBookmark = async (id: string) => {
    if (!confirm("Are you sure you want to delete this bookmark?")) return
    try {
      await deleteBookmark(id)
    } catch {
      alert("Failed to delete bookmark. Please try again.")
    }
  }

  if (loading || bookmarksLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
        <div className="text-lg text-gray-900 dark:text-white">Loading...</div>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-gray-900 to-gray-800">
        <div className="text-center">
          <p className="text-lg text-white mb-4">
            Not authenticated
          </p>
          <a
            href="/login"
            className="text-blue-400 hover:underline"
          >
            Go to login
          </a>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-900 to-gray-800">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Header user={user} onLogout={logout} />
        <AddBookmarkForm onSubmit={handleAddBookmark} />
        <BookmarksList bookmarks={bookmarks} onDelete={handleDeleteBookmark} />
      </div>
    </div>
  )
}
