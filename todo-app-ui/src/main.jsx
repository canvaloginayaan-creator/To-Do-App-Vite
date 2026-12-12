import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
// Global tokens + reset (written as a CSS Module using :global, so the project stays CSS Modules only)
import './styles/base.module.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
