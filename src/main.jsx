import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { inject } from '@vercel/analytics'
import { injectSpeedInsights } from '@vercel/speed-insights'
import './index.css'
import App from './App.jsx'
import ErrorBoundary from './components/ErrorBoundary.jsx'

if (import.meta.env.PROD) {
  inject()
  injectSpeedInsights()
}

const root = document.getElementById('root')
const { page = 'home', slug = '' } = root.dataset

createRoot(root).render(
  <StrictMode>
    <ErrorBoundary>
      <App page={page} slug={slug} />
    </ErrorBoundary>
  </StrictMode>,
)
