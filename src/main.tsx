import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import '@fontsource/ibm-plex-mono/500.css'
import './styles.css'
import './design.css'
import './wide.css'
import './story/story.css'
import './topbar.css'
import './type.css'
import './story/scroll.css'
import './field.css'
import './space.css'
import './plan.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
