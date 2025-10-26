import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App5.tsx'

const container = document.getElementById('root')!
const root = createRoot(container)

root.render(
  <StrictMode>
    <App />
  </StrictMode>
)