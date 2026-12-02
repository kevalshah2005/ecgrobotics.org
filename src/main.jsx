import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// After a new deploy an open tab still asks for the old chunk names (vercel.json answers with index.html): reload once
window.addEventListener('vite:preloadError', () => {
  try {
    if (Date.now() - sessionStorage.getItem('ecg-reload') < 10000) return
    sessionStorage.setItem('ecg-reload', Date.now())
  } catch { return }
  location.reload()
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
