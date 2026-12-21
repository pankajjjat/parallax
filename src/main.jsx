import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

const root = document.getElementById('root')
const { page = 'home', slug = '' } = root.dataset

createRoot(root).render(
  <StrictMode>
    <App page={page} slug={slug} />
  </StrictMode>,
)
