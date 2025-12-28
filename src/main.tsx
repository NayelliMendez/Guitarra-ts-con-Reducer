import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import App from './App.js'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

//el ! es para decir que el elemento no sera null