/*
 * Calculator.jsx
 * The Calculator for Damage Lab
 *
 * Author: Tyler Urben
 * Created: 11/30/2026
 */

import { useState } from "react"

// Tailwind classes reused by every box, label, input and result line
const boxStyle = "rounded-lg border border-zinc-700 bg-zinc-900 p-4"
const headingStyle = "mb-3 text-lg font-semibold text-white"
const labelStyle = "mb-2 flex items-center justify-between gap-2 text-zinc-300"
const inputStyle = "w-28 rounded border border-zinc-600 bg-black px-2 py-1 text-right text-white focus:border-green-400 focus:outline-none"
const resultStyle = "flex justify-between border-b border-zinc-800 py-1 text-zinc-300 last:border-b-0"

export default function Calculator() {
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
    <main className="mx-auto max-w-3xl p-4">
      <p className="mb-4 text-zinc-400">Enter your unit's and target's stats, then click Calculate.</p>

      <div className="grid gap-4 sm:grid-cols-2">
        <section className={boxStyle}>
          <h2 className={headingStyle}>Unit</h2>
          <label className={labelStyle}>Attack <input value={attack} className={inputStyle} type="number" onChange={(e) => setAttack(e.target.value)}/></label>
          <label className={labelStyle}>Attacks per second (/s) <input value={atkSpd} className={inputStyle} type="number" onChange={(e) => setAtkSpd(e.target.value)}/></label>
          <label className={labelStyle}>Critical chance (%) <input value={crit} className={inputStyle} type="number" onChange={(e) => setCrit(e.target.value)}/></label>
          <label className={labelStyle}>Critical damage multiplier (x) <input value={critMult} className={inputStyle} type="number" onChange={(e) => setCritMult(e.target.value)}/></label>
        </section>

        <section className={boxStyle}>
          <h2 className={headingStyle}>Target</h2>
          <label className={labelStyle}>Health <input value={targetHealth} className={inputStyle} type="number" onChange={(e) => setTargetHealth(e.target.value)}/></label>
          <label className={labelStyle}>Dodge chance (%) <input value={targetDodge} className={inputStyle} type="number" onChange={(e) => setTargetDodge(e.target.value)}/></label>
          <label className={labelStyle}>Armor <input value={targetArmor} className={inputStyle} type="number" onChange={(e) => setTargetArmor(e.target.value)}/></label>
        </section>
      </div>

      <button className="mt-4 w-full rounded-lg bg-green-500 px-4 py-2 font-semibold text-black hover:bg-green-400" onClick={handleClick}>Calculate</button>

      {errors && <p className="mt-4 rounded-lg border border-red-500 bg-red-950 p-3 text-red-300">{errors}</p>}

      {dps !== null && (
        <section className={boxStyle + " mt-4"}>
          <h2 className={headingStyle}>Results</h2>
          <p className={resultStyle}>Average damage per hit <span className="font-semibold text-white">{avgHit.toFixed(2)}</span></p>
          <p className={resultStyle}>Damage per second <span className="font-semibold text-white">{dps.toFixed(2)}</span></p>
          <p className={resultStyle}>Time to kill target <span className="font-semibold text-white">{ttk.toFixed(2)} seconds</span></p>
          <p className={resultStyle}>Hits to kill target (without crits) <span className="font-semibold text-white">{hitsToKill}</span></p>
          <p className={resultStyle}>Health percent per hit <span className="font-semibold text-white">{percentPerHit.toFixed(2)}%</span></p>
        </section>
      )}
    </main>
  )
}
