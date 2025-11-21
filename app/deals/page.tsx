"use client"

import { useEffect, useState } from "react"
import Navigation from "@/components/navigation"
import { useLocalStorage } from "@/lib/storage"

interface Deal {
  id: number
  title: string
  business: string
  discount: string
  description: string
  validUntil: string
}

export default function Deals() {
  const { getDeals } = useLocalStorage()
  const [deals, setDeals] = useState<Deal[]>([])

  useEffect(() => {
    const allDeals = getDeals()
    setDeals(allDeals)
  }, [])

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-emerald-900 to-slate-900">
      <Navigation />

      <div className="max-w-7xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold text-white mb-2">Local Deals & Discounts</h1>
        <p className="text-emerald-100 mb-8">Save money on great experiences</p>

        {deals.length === 0 ? (
          <div className="text-center py-12 bg-slate-800/50 rounded-lg border border-emerald-800/30">
            <p className="text-emerald-100 text-lg">No deals available right now</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {deals.map((deal) => (
              <div
                key={deal.id}
                className="bg-slate-800 rounded-lg overflow-hidden border border-emerald-800/30 hover:border-emerald-500 transition-all hover:shadow-lg hover:shadow-emerald-500/20"
              >
                <div className="bg-gradient-to-r from-emerald-600 to-emerald-500 p-6 text-white">
                  <p className="text-4xl font-bold">{deal.discount}</p>
                  <p className="text-emerald-100">discount</p>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-2">{deal.title}</h3>
                  <p className="text-emerald-100 font-medium mb-3">{deal.business}</p>
                  <p className="text-slate-400 mb-4">{deal.description}</p>
                  <p className="text-xs text-slate-500">Valid until {deal.validUntil}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
