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

export default function Bookmarks() {
  const router = useRouter()
  const { getSpots, getBookmarks } = useLocalStorage()
  const [bookmarkedSpots, setBookmarkedSpots] = useState<Spot[]>([])

  useEffect(() => {
    const allSpots = getSpots()
    const bookmarkIds = getBookmarks()
    const bookmarks = allSpots.filter((spot) => bookmarkIds.includes(spot.id))
    setBookmarkedSpots(bookmarks)
  }, [])

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-emerald-900 to-slate-900">
      <Navigation />

      <div className="max-w-7xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold text-white mb-2">My Bookmarks</h1>
        <p className="text-emerald-100 mb-8">Saved spots for later exploration</p>

        {bookmarkedSpots.length === 0 ? (
          <div className="text-center py-12 bg-slate-800/50 rounded-lg border border-emerald-800/30">
            <p className="text-emerald-100 text-lg mb-4">No bookmarked spots yet</p>
            <button
              onClick={() => router.push("/")}
              className="bg-emerald-500 hover:bg-emerald-600 text-white font-medium py-2 px-6 rounded transition-colors"
            >
              Explore Spots
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {bookmarkedSpots.map((spot) => (
              <div key={spot.id} onClick={() => router.push(`/spot/${spot.id}`)} className="cursor-pointer">
                <SpotCard spot={spot} />
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
