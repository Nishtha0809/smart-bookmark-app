'use client'

import { supabase } from '../lib/supabaseClient'

import styles from './dashboard/dashboard.module.css'

export default function Home() {
  const handleLogin = async () => {
    try {
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/dashboard`
        }
      })
      if (error) throw error
      console.log('Login success:', data)
    } catch (err) {
      console.error('Login error:', err)
    }
  }

  return (
    <div className={styles.loginPage}>
  <div className={styles.loginContainer}>
    <h1 className={styles.loginTitle}>Supabase Google Login</h1>
    <button onClick={handleLogin} className={styles.googleButton}>
      Login with Google
    </button>
  </div>
</div>
  )
}
