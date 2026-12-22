import { renderToString } from 'react-dom/server'
import App from './App.jsx'

export function render(page, slug) {
  return renderToString(<App page={page} slug={slug} />)
}
