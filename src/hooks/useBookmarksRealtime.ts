import { useEffect } from "react"
import { createSupabaseClient } from "@/lib/supabase/client"
import type { User } from "@supabase/supabase-js"
import type { RealtimePostgresChangesPayload } from "@supabase/supabase-js"
import type { Bookmark } from "./useBookmarks"

export function useBookmarksRealtime(
  user: User | null,
  setBookmarks: React.Dispatch<React.SetStateAction<Bookmark[]>>
) {
  const supabase = createSupabaseClient()

  useEffect(() => {
    if (!user || !setBookmarks) return

    const channel = supabase
      .channel(`bookmarks-changes-${user.id}`)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "bookmarks",
          filter: `user_id=eq.${user.id}`,
        },
        (payload: RealtimePostgresChangesPayload<Bookmark>) => {
          if (payload.eventType === "INSERT") {
            // Only add if it doesn't already exist (avoid duplicates from optimistic update)
            setBookmarks((prev) => {
              const exists = prev.some((b) => b.id === payload.new.id)
              if (exists) return prev
              return [payload.new as Bookmark, ...prev]
            })
          } else if (payload.eventType === "DELETE") {
            setBookmarks((prev) =>
              prev.filter((b) => b.id !== payload.old.id)
            )
          } else if (payload.eventType === "UPDATE") {
            setBookmarks((prev) =>
              prev.map((b) =>
                b.id === payload.new.id ? (payload.new as Bookmark) : b
              )
            )
          }
        }
      )
      .subscribe((status) => {
        if (status === "SUBSCRIBED") {
          console.log("Real-time subscription active")
        } else if (status === "CHANNEL_ERROR") {
          console.error("Real-time subscription error")
        }
      })

    return () => {
      supabase.removeChannel(channel)
    }
  }, [user, setBookmarks, supabase])
}
