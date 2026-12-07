/*
 * App.jsx
 * The top-level component for Damage Lab.
 */

import { Routes, Route } from "react-router"

import Layout from "./pages/Layout.jsx"
import Calculator from "./pages/Calculator.jsx"
import About from "./pages/About.jsx"

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<About />} />
        <Route path="calculator" element={<Calculator />} />
      </Route>
    </Routes>
  )
}