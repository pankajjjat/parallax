import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import ErrorBoundary from './components/ErrorBoundary.jsx'

const root = document.getElementById('root')
const { page = 'home', slug = '' } = root.dataset

createRoot(root).render(
  <StrictMode>
    <ErrorBoundary>
      <App page={page} slug={slug} />
    </ErrorBoundary>
  </StrictMode>,
)
