"use client"

import Navigation from "@/components/navigation"

export default function Transport() {
  const transportInfo = [
    {
      type: "Bus Route 5",
      stops: "Downtown → Central Station → Airport",
      frequency: "Every 15 mins",
    },
    {
      type: "Bus Route 12",
      stops: "Mall → University → Hospital",
      frequency: "Every 20 mins",
    },
    {
      type: "Metro Line A",
      stops: "North Station → City Center → South Terminal",
      frequency: "Every 10 mins",
    },
    {
      type: "Tram Line 3",
      stops: "Riverside → Arts District → Tech Park",
      frequency: "Every 12 mins",
    },
  ]

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-emerald-900 to-slate-900">
      <Navigation />

      <div className="max-w-7xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold text-white mb-2">Public Transport Guide</h1>
        <p className="text-emerald-100 mb-8">Navigate the city with ease</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {transportInfo.map((info, idx) => (
            <div
              key={idx}
              className="bg-slate-800 rounded-lg p-6 border border-emerald-800/30 hover:border-emerald-500 transition-all"
            >
              <h3 className="text-2xl font-bold text-white mb-4">{info.type}</h3>
              <div className="space-y-3">
                <div>
                  <p className="text-slate-400 text-sm">Stops</p>
                  <p className="text-emerald-100">{info.stops}</p>
                </div>
                <div>
                  <p className="text-slate-400 text-sm">Frequency</p>
                  <p className="text-emerald-100">🕐 {info.frequency}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
