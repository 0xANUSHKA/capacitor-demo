import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { App as CapacitorApp } from '@capacitor/app'; // Register App plugin

console.log('📱 Capacitor App plugin registered:', !!CapacitorApp);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
