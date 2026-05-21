import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { SearchProvider } from "./context/SearchContext.jsx"
import { AuthProvider } from "./context/AuthContext";
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <AuthProvider>
  <StrictMode>
    <SearchProvider>
      <App />
    </SearchProvider>
  </StrictMode>
  </AuthProvider>
)