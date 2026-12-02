/*
 * App.jsx
 * The top-level component for Damage Lab. For now it shows the app's name so
 * the deployed site is clearly this project. The Calculator and Simulator
 * routes will be added here.
 */

import { useState } from "react"

export default function App() {

  const [u1attack, setu1Attack] = useState("10")
  const [u1atkSpd, setu1AtkSpd] = useState("1")
  const [u1dps, setu1DPS] = useState(null)
  const [u1health, setu1Health] = useState("100")
  const [u1ttk, setu1Ttk] = useState(null)

  const [u2attack, setu2Attack] = useState("10")
  const [u2atkSpd, setu2AtkSpd] = useState("1")
  const [u2dps, setu2DPS] = useState(null)
  const [u2health, setu2Health] = useState("100")
  const [u2ttk, setu2Ttk] = useState(null)

  function handleClick() {
    const newu1Dps = Number(u1attack) * Number(u1atkSpd)

    const newu2Dps = Number(u2attack) * Number(u2atkSpd)    

    setu1DPS(newu1Dps)
    setu1Ttk(u2health / newu1Dps)

    setu2DPS(newu2Dps)
    setu2Ttk(u1health / newu2Dps)
  }

  return (
    <main>
      <label>Unit 1 Attack: <input value={u1attack} className="border" onChange={(e) => setu1Attack(e.target.value)}/><br/></label>
      <label>Unit 1 Attacks/s: <input value={u1atkSpd} className="border" onChange={(e) => setu1AtkSpd(e.target.value)}/><br/></label>
      <label>Unit 1 Health: <input value={u1health} className="border" onChange={(e) => setu1Health(e.target.value)}/><br/></label>

      <label>Unit 2 Attack: <input value={u2attack} className="border" onChange={(e) => setu2Attack(e.target.value)}/><br/></label>
      <label>Unit 2 Attacks/s: <input value={u2atkSpd} className="border" onChange={(e) => setu2AtkSpd(e.target.value)}/><br/></label>
      <label>Unit 2 Health: <input value={u2health} className="border" onChange={(e) => setu2Health(e.target.value)}/><br/></label>


      <button className="border" onClick={handleClick}>Calculate</button>

      {u1dps !== null && <p>Unit 1 DPS: {u1dps.toFixed(2)}<br/></p>}
      {u1ttk !== null && <p>Unit 1 Time to kill: {u1ttk.toFixed(2)} seconds<br/></p>}

      {u2dps !== null && <p>Unit 2 DPS: {u2dps.toFixed(2)}<br/></p>}
      {u2ttk !== null && <p>Unit 2 Time to kill: {u2ttk.toFixed(2)} seconds<br/></p>}
    </main>
  )
}
