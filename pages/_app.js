// pages/_app.js
import '../styles/globals.css'
import { ThemeProvider } from '../contexts/ThemeContext'
import { AuthProvider } from '../contexts/AuthContext'
import { useEffect } from 'react'

function MyApp({ Component, pageProps }) {
  // Garante que o tema seja aplicado no carregamento inicial
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'dark'
    document.body.className = savedTheme
  }, [])

  return (
    <ThemeProvider>
      <AuthProvider>
        <Component {...pageProps} />
      </AuthProvider>
    </ThemeProvider>
  )
}

export default MyApp