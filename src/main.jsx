/*
 * Damage Lab
 * A combat-balancing tool for hobby and indie game developers. Enter stats
 * for two units to see DPS and time to kill, then simulate many fights to see
 * how the numbers play out, before coding them into a game.
 *
 * Author: Tyler Urben
 * Created: 11/30/2026
 */

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)
