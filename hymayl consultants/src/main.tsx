import React, { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { CONTACT_PHONE_DISPLAY, buildWhatsAppHref } from './config/contact'

interface ErrorBoundaryState {
  hasError: boolean
}

class AppErrorBoundary extends React.Component<{ children: React.ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  componentDidCatch(error: Error) {
    console.error('Application render error:', error)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#07090E] text-slate-100 flex items-center justify-center p-6 text-center">
          <div className="max-w-md w-full rounded-3xl bg-[#0B0F17] border border-white/10 p-8 space-y-4">
            <h1 className="text-xl font-bold text-white">Humayl Consultants SMC (Pvt) Limited</h1>
            <p className="text-sm text-slate-300">
              A temporary display issue occurred. Tap below to reload the page or message our admissions desk directly.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="px-5 py-3 rounded-xl bg-red-600 text-white text-xs font-bold"
              >
                Reload Website
              </button>
              <a
                href={buildWhatsAppHref('Assalam-o-Alaikum Humayl Team, please share 2027 admission details.')}
                className="px-5 py-3 rounded-xl bg-emerald-600 text-white text-xs font-bold"
              >
                WhatsApp ({CONTACT_PHONE_DISPLAY})
              </a>
            </div>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}

const rootEl = document.getElementById('root')!
;(window as Window & { __HUMAYL_MOUNTED__?: boolean }).__HUMAYL_MOUNTED__ = true

createRoot(rootEl).render(
  <StrictMode>
    <AppErrorBoundary>
      <App />
    </AppErrorBoundary>
  </StrictMode>,
)
