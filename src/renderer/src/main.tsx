import './assets/main.css'

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import BrowserNotice from './components/BrowserNotice'

createRoot(document.getElementById('root')!).render(
  <StrictMode>{window.api ? <App /> : <BrowserNotice />}</StrictMode>
)