/*
 * App.jsx
 * The top-level component for Damage Lab.
 */

import { Routes } from "react-router"
import { Route } from "react-router"

import Layout from "./pages/layout.jsx"
import Calculator from "./pages/Calculator.jsx"
import About from "./pages/About.jsx"

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Calculator />} />
        <Route path="about" element={<About />} />
      </Route>
    </Routes>
  )
}