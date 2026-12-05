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
  const [crit, setCrit] = useState("0")
  const [critMult, setCritMult] = useState("2")

  const [targetHealth, setTargetHealth] = useState("100")
  const [targetDodge, setTargetDodge] = useState("0")
  const [targetArmor, setTargetArmor] = useState("0")

  const [dps, setDPS] = useState(null)
  const [ttk, setTTK] = useState(null)
  const [avgHit, setAvgHit] = useState(null)
  const [hitsToKill, setHitsToKill] = useState(null)
  const [percentPerHit, setPercentPerHit] = useState(null)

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

    const newAttack = Number(attack)
    const newAtkSpd = Number(atkSpd)
    const newCrit = Number(crit) / 100
    const newCritMult = Number(critMult)
    const newHealth = Number(targetHealth)
    const newDodge = Number(targetDodge) / 100
    const newArmor = Number(targetArmor)

    const normalHit = Math.max((newAttack - newArmor), 1)
    const critHit = Math.max((newAttack * newCritMult - newArmor), 1)
    const newAvgHit = (normalHit * (1 - newCrit) + critHit * newCrit) * (1 - newDodge)
    const newDPS = newAvgHit * newAtkSpd
    const newTTK = newHealth / newDPS
    const newHitsToKill = Math.ceil(newHealth / normalHit)
    const newPercentPerHit = newAvgHit / newHealth * 100

    setAvgHit(newAvgHit)
    setDPS(newDPS)
    setTTK(newTTK)
    setHitsToKill(newHitsToKill)
    setPercentPerHit(newPercentPerHit)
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
      {avgHit !== null && <p>Average Damage Per Hit: {avgHit.toFixed(2)}<br/></p>}
      {dps !== null && <p>Damage per second: {dps.toFixed(2)}<br/></p>}
      {ttk !== null && <p>Time to kill target: {ttk.toFixed(2)} seconds<br/></p>}
      {hitsToKill !== null && <p>Hits to kill target: {hitsToKill} <br/></p>}
      {percentPerHit !== null && <p>Health percent per hit: {percentPerHit.toFixed(2)}%<br/></p>}
    </main>
  )
}
