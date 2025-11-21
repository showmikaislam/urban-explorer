"use client"

import type React from "react"

import { useState } from "react"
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

export default function SpotCard({ spot }: { spot: Spot }) {
  const { isBookmarked, toggleBookmark } = useLocalStorage()
  const [bookmarked, setBookmarked] = useState(isBookmarked(spot.id))

  const handleBookmark = (e: React.MouseEvent) => {
    e.stopPropagation()
    toggleBookmark(spot.id)
    setBookmarked(!bookmarked)
  }

  return (
    <div className="bg-slate-800 rounded-lg overflow-hidden border border-emerald-800/30 hover:border-emerald-500 transition-all hover:shadow-lg hover:shadow-emerald-500/20">
      {/* Image */}
      <div className="h-48 bg-gradient-to-br from-emerald-600 to-slate-700 flex items-center justify-center relative overflow-hidden">
        <span className="text-6xl">{["🏙️", "☕", "🍽️", "🌳", "🎨", "🎭", "🍾"][Math.floor(Math.random() * 7)]}</span>
        <button
          onClick={handleBookmark}
          className="absolute top-3 right-3 bg-slate-900/80 hover:bg-emerald-500 text-white p-2 rounded-full transition-colors"
          title={bookmarked ? "Unbookmark" : "Bookmark"}
        >
          {bookmarked ? "❤️" : "🤍"}
        </button>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-xl font-bold text-white flex-1">{spot.title}</h3>
          <span className="text-xs bg-emerald-500/20 text-emerald-300 px-2 py-1 rounded">{spot.category}</span>
        </div>
        <p className="text-emerald-100 text-sm mb-3 line-clamp-2">{spot.description}</p>
        <p className="text-slate-400 text-xs">📍 {spot.address}</p>
      </div>
    </div>
  )
}
