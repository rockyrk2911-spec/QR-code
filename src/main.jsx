import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { UserCode } from './UserCode'
// import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <UserCode />
  </StrictMode>,
)
