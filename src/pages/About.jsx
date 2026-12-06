/*
 * About.jsx
 * The description and instructions for running Damage Labs
 */

export default function About() {
    return (
        <main>
            <h2>Damage Lab</h2>
            <p>
                Damage Lab is a combat-balancing tool for hobby and indie game developers. Enter stats for your unit and click calculate to see average damage, DPS, time to kill, hits to kill, and percent of health per hit. 
                Rules: Armor is subtracted after critical hits. Attacks do at least 1 damage. Dodge chance is capped at 95%.
            </p>
        </main>
    )
}