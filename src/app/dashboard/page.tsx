'use client'

import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabaseClient'
import styles from "./dashboard.module.css";

interface Bookmark {
  id: string
  title: string
  url: string
}

export default function DashboardPage() {
  const [user, setUser] = useState<any>(null)
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([])
  const [title, setTitle] = useState('')
  const [url, setUrl] = useState('')

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (!data.session) window.location.href = '/'
      else setUser(data.session.user)
    })

    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => {
      authListener.subscription.unsubscribe()
    }
  }, [])

  useEffect(() => {
    if (!user) return
    const fetchBookmarks = async () => {
      const { data, error } = await supabase
        .from('bookmarks')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
      if (!error && data) setBookmarks(data)
    }
    fetchBookmarks()
  }, [user])

  const addBookmark = async () => {
    if (!title || !url) return
    const { data, error } = await supabase
      .from('bookmarks')
      .insert([{ user_id: user.id, title, url }])
      .select()
    if (!error && data) {
      setBookmarks([data[0], ...bookmarks])
      setTitle('')
      setUrl('')
    }
  }

  const deleteBookmark = async (id: string) => {
    const { error } = await supabase
      .from('bookmarks')
      .delete()
      .eq('id', id)
      .eq('user_id', user.id)
    if (!error) setBookmarks(bookmarks.filter((b) => b.id !== id))
  }

  const handleLogout = async () => {
    if (confirm('Are you sure you want to logout?')) {
      await supabase.auth.signOut()
      window.location.href = '/'
    }
  }

  if (!user) return <p className="text-center mt-20 text-lg font-semibold text-gray-600">Loading...</p>

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-blue-100 to-pink-100 flex flex-col items-center p-8">
      <div className={styles.centerContainer}>
        <h1 className={styles.title}>Dashboard</h1>

        {/* User Info */}
        <div className="flex flex-col items-center bg-white p-8 rounded-2xl shadow-2xl mb-8 w-full border border-gray-200">
          {user.user_metadata?.avatar_url && (
            <img
              src={user.user_metadata.avatar_url}
              alt="Profile"
              className={styles.userPhoto} 
            />
          )}
          <h2 className="text-3xl font-bold mb-2 text-gray-800">{user.email}</h2>
          <p className="text-gray-500 text-center">Welcome to your Smart Bookmark App! 🌟</p>
        </div>

        {/* Add Bookmark Form */}
        <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-200 mb-6 w-full flex flex-col gap-4">
          <div className={styles.formRow}>
            <input
              type="text"
              placeholder="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className={styles.inputField}
            />
            <input
              type="url"
              placeholder="URL"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className={styles.inputField}
            />
          </div>
          <button onClick={addBookmark} className={styles.addButton}>
            Add
          </button>
        </div>

        {/* Bookmark List */}
        <ul className="flex flex-col items-center gap-4 w-full">
          {bookmarks.map((b) => (
            <li
              key={b.id}
              className={styles.bookmarkBox}
            >
              <div className={styles.bookmarkRow}>
                <a
                  href={b.url}
                  target="_blank"
                  className={styles.bookmarkTitle}
                >
                  {b.title}
                </a>
                <button
                  onClick={() => deleteBookmark(b.id)}
                  className={styles.deleteButton}
                >
                  Delete
                </button>
              </div>
              <div className={styles.bookmarkUrl}>
                {b.url}
              </div>
            </li>
          ))}
          {bookmarks.length === 0 && (
            <p className="text-gray-400 text-center mt-4">No bookmarks yet. Add one above! ✨</p>
          )}
        </ul>

        {/* Logout Button at the bottom */}
        <button onClick={handleLogout} className={styles.logoutButton}>
          Logout
        </button>
      </div>
    </div>
  )
}
