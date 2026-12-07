/*
 * About.jsx
 * The description and instructions for running Damage Lab
 * 
 * Author: Tyler Urben
 * Created: 11/30/2026
 */

import { Link } from "react-router"

export default function About() {
    return (
        <main className="mx-auto max-w-3xl p-4">
            <section className="rounded-lg border border-zinc-700 bg-zinc-900 p-4">
                <h2 className="mb-3 text-lg font-semibold text-white">About Damage Lab</h2>
                <p className="mb-4 text-zinc-300">
                    Damage Lab is a combat-balancing tool for hobby and indie game developers. Enter stats for your unit and its target, then click Calculate to see average damage, DPS, time to kill, hits to kill, and percent of health per hit.
                </p>
                <h3 className="mb-2 font-semibold text-white">Rules</h3>
                <ul className="list-disc pl-6 text-zinc-300">
                    <li>Armor is subtracted after critical hits.</li>
                    <li>Every hit does at least 1 damage.</li>
                    <li>Dodge chance is capped at 95%.</li>
                </ul>
                <Link to="/calculator" className="mt-4 block rounded-lg bg-green-500 px-4 py-2 text-center font-semibold text-black hover:bg-green-400">Open the Calculator</Link>
            </section>
        </main>
    )
}
