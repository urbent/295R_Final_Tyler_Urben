/*
 * App.jsx
 * The top-level component for Damage Lab. For now it shows the app's name so
 * the deployed site is clearly this project. The Calculator and Simulator
 * routes will be added here.
 */

import { useState } from "react"

export default function App() {
  const [errors, setError] = useState("")
  const [u1Attack, setU1Attack] = useState("10")
  const [u1AtkSpd, setU1AtkSpd] = useState("1")
  const [u1DPS, setU1DPS] = useState(null)
  const [u1Health, setU1Health] = useState("100")
  const [u1TTK, setU1TTK] = useState(null)

  const [u2Attack, setU2Attack] = useState("10")
  const [u2AtkSpd, setU2AtkSpd] = useState("1")
  const [u2DPS, setU2DPS] = useState(null)
  const [u2Health, setU2Health] = useState("100")
  const [u2TTK, setU2TTK] = useState(null)

  function handleClick() {
    const messages = [
      checkField(u1Attack,"Unit 1 Attack",1,9999999),
      checkField(u1AtkSpd,"Unit 1 Attacks per Second",0.1,9999999),
      checkField(u1Health,"Unit 1 Health",1,9999999),
      checkField(u2Attack,"Unit 2 Attack",1,9999999),
      checkField(u2AtkSpd,"Unit 2 Attacks per Second",0.1,9999999),
      checkField(u2Health,"Unit 2 Health",1,9999999)
    ].filter((message) => message !== "")
    if (messages.length > 0) {
      setError(messages.join(" "))
      return
    }
    setError("")

    const newU1DPS = Number(u1Attack) * Number(u1AtkSpd)
    const newU2DPS = Number(u2Attack) * Number(u2AtkSpd)    

    setU1DPS(newU1DPS)
    setU1TTK(Number(u2Health) / newU1DPS)

    setU2DPS(newU2DPS)
    setU2TTK(Number(u1Health) / newU2DPS)
  }

  function checkField(text, name, min, max) {
    const value = Number(text)
    if (text.trim() === "" || Number.isNaN(value)) {
      return `${name} must be a number.`
    }
    if (value < min || value > max) {
      return `${name} must be between ${min} and ${max}.`
    }
    return ""
  }

  return (
    <main>
      <label>Unit 1 Attack: <input value={u1Attack} className="border" type="number" onChange={(e) => setU1Attack(e.target.value)}/><br/></label>
      <label>Unit 1 Attacks/s: <input value={u1AtkSpd} className="border" type="number" onChange={(e) => setU1AtkSpd(e.target.value)}/><br/></label>
      <label>Unit 1 Health: <input value={u1Health} className="border" type="number" onChange={(e) => setU1Health(e.target.value)}/><br/></label>

      <label>Unit 2 Attack: <input value={u2Attack} className="border" type="number" onChange={(e) => setU2Attack(e.target.value)}/><br/></label>
      <label>Unit 2 Attacks/s: <input value={u2AtkSpd} className="border" type="number" onChange={(e) => setU2AtkSpd(e.target.value)}/><br/></label>
      <label>Unit 2 Health: <input value={u2Health} className="border" type="number" onChange={(e) => setU2Health(e.target.value)}/><br/></label>


      <button className="border" onClick={handleClick}>Calculate</button>
      {errors && <p className="text-red-500">{errors}</p>}
      {u1DPS !== null && <p>Unit 1 DPS: {u1DPS.toFixed(2)}<br/></p>}
      {u1TTK !== null && <p>Unit 1 kills Unit 2 in: {u1TTK.toFixed(2)} seconds<br/></p>}

      {u2DPS !== null && <p>Unit 2 DPS: {u2DPS.toFixed(2)}<br/></p>}
      {u2TTK !== null && <p>Unit 2 kills Unit 1 in: {u2TTK.toFixed(2)} seconds<br/></p>}
    </main>
  )
}
