import { useState, useEffect } from "react"
import { createSupabaseClient } from "@/lib/supabase/client"
import type { User } from "@supabase/supabase-js"

export interface Bookmark {
  id: string
  url: string
  title: string
  created_at: string
}

export function useBookmarks(user: User | null) {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createSupabaseClient()

  const fetchBookmarks = async (userId: string) => {
    const { data, error } = await supabase
      .from("bookmarks")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false })

    if (error) {
      console.error("Error fetching bookmarks:", error)
    } else {
      setBookmarks(data || [])
    }
  }

  useEffect(() => {
    if (user) {
      fetchBookmarks(user.id).finally(() => setLoading(false))
    } else {
      setLoading(false)
    }
  }, [user])

  const addBookmark = async (url: string, title: string) => {
    if (!user) throw new Error("User not authenticated")

    // Validate URL
    let validUrl = url.trim()
    if (!validUrl.startsWith("http://") && !validUrl.startsWith("https://")) {
      validUrl = `https://${validUrl}`
    }

    const { data, error } = await supabase
      .from("bookmarks")
      .insert({
        user_id: user.id,
        url: validUrl,
        title: title.trim(),
      })
      .select()
      .single()

    if (error) {
      console.error("Error adding bookmark:", error)
      throw error
    }

    // Optimistically update the UI immediately
    if (data) {
      setBookmarks((prev) => [data, ...prev])
    }

    return data
  }

  const deleteBookmark = async (id: string) => {
    if (!user) throw new Error("User not authenticated")

    // Optimistically remove from UI immediately
    setBookmarks((prev) => prev.filter((b) => b.id !== id))

    const { error } = await supabase.from("bookmarks").delete().eq("id", id)

    if (error) {
      console.error("Error deleting bookmark:", error)
      // Revert optimistic update on error by refetching
      if (user) {
        fetchBookmarks(user.id)
      }
      throw error
    }
  }

  return {
    bookmarks,
    loading,
    addBookmark,
    deleteBookmark,
    setBookmarks,
  }
}
