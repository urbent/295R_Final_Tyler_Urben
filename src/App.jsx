/*
 * App.jsx
 * The top-level component for Damage Lab. For now it shows the app's name so
 * the deployed site is clearly this project. The Calculator and Simulator
 * routes will be added here.
 */

import { useState } from "react"

export default function App() {
  const [errors, setErrors] = useState("")
  const [attack, setAttack] = useState("10")
  const [atkSpd, setAtkSpd] = useState("1")
  const [dps, setDPS] = useState(null)
  const [ttk, setTTK] = useState(null)
  const [crit, setCrit] = useState("0")
  const [critMult, setCritMult] = useState("2")

  const [targetHealth, setTargetHealth] = useState("100")
  const [targetDodge, setTargetDodge] = useState("0")
  const [targetArmor, setTargetArmor] = useState("0")

  function handleClick() {
    const messages = [
      checkField(attack,"Unit's Attack",1,9999999),
      checkField(atkSpd,"Unit's Attacks per Second",0.1,9999999),
      checkField(crit,"Unit's Critical Chance",0,100),
      checkField(critMult,"Unit's Critical Damage Multiplier",1,10),
      checkField(targetHealth,"Target's Health",1,9999999),
      checkField(targetDodge,"Target's Dodge Chance",0,95),
      checkField(targetArmor,"Target's Armor",0,9999999)            
    ].filter((message) => message !== "")
    if (messages.length > 0) {
      setErrors(messages.join(" "))
      return
    }
    setErrors("")

    const newDPS = Number(attack) * Number(atkSpd)  

    setDPS(newDPS)
    setTTK(Number(targetHealth) / newDPS)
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
      <label>Unit's Attack: <input value={attack} className="border" type="number" onChange={(e) => setAttack(e.target.value)}/><br/></label>
      <label>Unit's Attacks/s: <input value={atkSpd} className="border" type="number" onChange={(e) => setAtkSpd(e.target.value)}/>/s<br/></label>
      <label>Unit's Critical Chance: <input value={crit} className="border" type="number" onChange={(e) => setCrit(e.target.value)}/>%<br/></label>
      <label>Unit's Critical Damage Multiplier: <input value={critMult} className="border" type="number" onChange={(e) => setCritMult(e.target.value)}/><br/></label>

      <label>Target's Health: <input value={targetHealth} className="border" type="number" onChange={(e) => setTargetHealth(e.target.value)}/><br/></label>
      <label>Target's Dodge Chance: <input value={targetDodge} className="border" type="number" onChange={(e) => setTargetDodge(e.target.value)}/>%<br/></label>
      <label>Target's Armor: <input value={targetArmor} className="border" type="number" onChange={(e) => setTargetArmor(e.target.value)}/><br/></label>

      <button className="border" onClick={handleClick}>Calculate</button>
      {errors && <p className="text-red-500">{errors}</p>}
      {dps !== null && <p>Unit's DPS: {dps.toFixed(2)}<br/></p>}
      {ttk !== null && <p>Unit kills Target in: {ttk.toFixed(2)} seconds<br/></p>}
    </main>
  )
}
