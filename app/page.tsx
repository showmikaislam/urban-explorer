"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Navigation from "@/components/navigation"
import SpotCard from "@/components/spot-card"
import { useLocalStorage } from "@/lib/storage"

interface Spot {
  id: number
  title: string
  description: string
  category: string
  lat: string
  lng: string
  address: string
  image?: string
}

export default function Home() {
  const router = useRouter()
  const { getSpots } = useLocalStorage()
  const [spots, setSpots] = useState<Spot[]>([])
  const [filtered, setFiltered] = useState<Spot[]>([])
  const [search, setSearch] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")

  useEffect(() => {
    const allSpots = getSpots()
    setSpots(allSpots)
    setFiltered(allSpots)
  }, [])

  useEffect(() => {
    let result = spots

    if (search) {
      result = result.filter(
        (spot) =>
          spot.title.toLowerCase().includes(search.toLowerCase()) ||
          spot.description.toLowerCase().includes(search.toLowerCase()),
      )
    }

    if (selectedCategory !== "all") {
      result = result.filter((spot) => spot.category === selectedCategory)
    }

    setFiltered(result)
  }, [search, selectedCategory, spots])

  const categories = ["all", "cafe", "restaurant", "park", "museum", "art", "nightlife"]

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-emerald-900 to-slate-900">
      <Navigation />

      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="mb-12">
          <h1 className="text-5xl font-bold text-white mb-4 text-balance">Discover Hidden Gems</h1>
          <p className="text-emerald-100 text-lg mb-8">Explore local spots, events, and deals in your city</p>

          {/* Search Bar */}
          <div className="mb-8">
            <input
              type="text"
              placeholder="Search spots..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full px-6 py-3 rounded-lg bg-slate-800 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 border border-slate-700"
            />
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full font-medium transition-all ${
                  selectedCategory === cat
                    ? "bg-emerald-500 text-white"
                    : "bg-slate-800 text-emerald-100 hover:bg-slate-700"
                }`}
              >
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Spots Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((spot) => (
            <div key={spot.id} onClick={() => router.push(`/spot/${spot.id}`)} className="cursor-pointer">
              <SpotCard spot={spot} />
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-12">
            <p className="text-emerald-100 text-lg">No spots found. Try a different search!</p>
          </div>
        )}
      </div>
    </main>
  )
}
