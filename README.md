# Smart Bookmarks App

A modern bookmark manager built with Next.js, Supabase, and Tailwind CSS. Features Google OAuth authentication, real-time updates, and private bookmarks per user.

## Features

- 🔐 Google OAuth authentication (no email/password)
- ➕ Add bookmarks with URL and title
- 🗑️ Delete bookmarks
- 🔒 Private bookmarks (users can only see their own)
- ⚡ Real-time updates (changes appear instantly across all tabs)
- 🎨 Modern, responsive UI with Tailwind CSS

## Tech Stack

- **Next.js 16** (App Router)
- **Supabase** (Auth, Database, Realtime)
- **Tailwind CSS** (Styling)
- **TypeScript**

## Problems Faced & Solutions

### 1. Google OAuth Setup with Supabase
**Problem**: Setting up Google OAuth authentication with Supabase is time consuming and confusing.

**Solution**:
- Added both localhost and production URLs to Supabase's authorized redirect URLs
-  Google OAuth credentials are added in Supabase Dashboard

### 2. Real-time Updates Not Working Immediately
**Problem**: Bookmarks added or deleted didn't appear/disappear immediately in the UI until page refresh or tab switch.

**Solution**: 
- Combined with Supabase Realtime subscriptions for cross-tab synchronization
