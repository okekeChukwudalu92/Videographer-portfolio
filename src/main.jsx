import { StrictMode, lazy, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// /admin loads a separate chunk so visitors never download the editor.
const Admin = lazy(() => import('./admin/AdminApp.jsx'))
const isAdmin = window.location.pathname.replace(/\/+$/, '') === '/admin'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {isAdmin ? (
      <Suspense fallback={<p style={{ padding: '2rem' }}>Loading…</p>}><Admin /></Suspense>
    ) : (
      <App />
    )}
  </StrictMode>,
)
