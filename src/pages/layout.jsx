/*
 * Layout.jsx
 * The page navigation for Damage Labs
 */

import { NavLink, Outlet } from "react-router"

export default function Layout() {
  return (
    <>
      <header>
        <h1>Damage Lab</h1>
        <nav>
          <NavLink to="/">Calculator</NavLink>
          <NavLink to="/about">About</NavLink>
        </nav>
      </header>
      <Outlet />
    </>
  )
}