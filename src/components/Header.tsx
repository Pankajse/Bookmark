"use client"

import type { User } from "@supabase/supabase-js"

interface HeaderProps {
  user: User
  onLogout: () => Promise<void>
}

export default function Header({ user, onLogout }: HeaderProps) {
  return (
    <div className="flex justify-between items-center mb-8">
      <div>
        <h1 className="text-4xl font-bold text-white mb-2">
          My Bookmarks
        </h1>
        <p className=" text-gray-400">
          Welcome, {user.email}
        </p>
      </div>
      <button
        onClick={onLogout}
        className="px-4 py-2 bbg-gray-700 hover:bg-gray-600 text-gray-200 rounded-lg transition-colors duration-200"
      >
        Logout
      </button>
    </div>
  )
}
