/*
 * Layout.jsx
 * The page navigation for Damage Lab
 *
 * Author: Tyler Urben
 * Created: 11/30/2026
 */

import { NavLink, Outlet } from "react-router"

// The active page's link is filled in green, so the user can see which page they're on
function linkStyle({ isActive }) {
  return isActive
    ? "rounded-lg bg-green-500 px-3 py-1 text-black"
    : "rounded-lg px-3 py-1 text-green-400 hover:bg-zinc-800"
}

export default function Layout() {
  return (
    <div className="min-h-screen bg-black text-white">
      <header className="border-b border-zinc-800">
        <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-2 p-4">
          <h1 className="font-terminal text-4xl text-green-400">Damage Lab</h1>
          <nav className="flex gap-2 font-terminal text-2xl">
            <NavLink className={linkStyle} to="/">About</NavLink>
            <NavLink className={linkStyle} to="/calculator">Calculator</NavLink>
          </nav>
        </div>
      </header>
      <Outlet />
    </div>
  )
}
