import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import PersoProvider from './assets/contexts/PersoContext.jsx'
import EvenementProvider from './assets/contexts/EvenementContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PersoProvider>
      <EvenementProvider>
        <App />
      </EvenementProvider>
    </PersoProvider>
  </StrictMode>,
)
