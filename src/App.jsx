/*
 * App.jsx
 * The top-level component for Damage Lab. For now it shows the app's name so
 * the deployed site is clearly this project. The Calculator and Simulator
 * routes will be added here.
 */

export default function App() {
  return (
    <main className="min-h-screen bg-gray-900 text-gray-100 flex flex-col items-center justify-center gap-2">
      <h1 className="text-4xl font-bold">Damage Lab</h1>
      <p className="text-gray-400">Combat balancing for game developers. Coming soon.</p>
    </main>
  )
}
