"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import Navigation from "@/components/navigation"
import ReviewForm from "@/components/review-form"
import ReviewList from "@/components/review-list"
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

interface Review {
  spotId: number
  rating: number
  comment: string
  createdAt: string
}

export default function SpotDetails() {
  const params = useParams()
  const router = useRouter()
  const id = Number.parseInt(params.id as string)
  const { getSpots, getReviews, isBookmarked, toggleBookmark } = useLocalStorage()

  const [spot, setSpot] = useState<Spot | null>(null)
  const [reviews, setReviews] = useState<Review[]>([])
  const [bookmarked, setBookmarked] = useState(false)
  const [avgRating, setAvgRating] = useState(0)

  useEffect(() => {
    const spots = getSpots()
    const found = spots.find((s) => s.id === id)
    setSpot(found || null)
    setBookmarked(isBookmarked(id))

    const spotReviews = getReviews(id)
    setReviews(spotReviews)

    if (spotReviews.length > 0) {
      const avg = spotReviews.reduce((sum, r) => sum + r.rating, 0) / spotReviews.length
      setAvgRating(Math.round(avg * 10) / 10)
    }
  }, [id])

  const handleAddReview = (review: Review) => {
    setReviews([...reviews, review])
    if (reviews.length > 0) {
      const newAvg = [...reviews, review].reduce((sum, r) => sum + r.rating, 0) / (reviews.length + 1)
      setAvgRating(Math.round(newAvg * 10) / 10)
    } else {
      setAvgRating(review.rating)
    }
  }

  const handleBookmark = () => {
    toggleBookmark(id)
    setBookmarked(!bookmarked)
  }

  if (!spot) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-slate-900 via-emerald-900 to-slate-900">
        <Navigation />
        <div className="flex items-center justify-center h-96">
          <p className="text-emerald-100 text-lg">Spot not found</p>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-emerald-900 to-slate-900">
      <Navigation />

      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Back Button */}
        <button onClick={() => router.back()} className="text-emerald-400 hover:text-emerald-300 mb-6 font-medium">
          ← Back
        </button>

        {/* Hero Image */}
        <div className="h-96 bg-gradient-to-br from-emerald-600 to-slate-700 rounded-lg flex items-center justify-center text-8xl mb-8 relative overflow-hidden">
          <span>{["🏙️", "☕", "🍽️", "🌳", "🎨", "🎭", "🍾"][Math.floor(Math.random() * 7)]}</span>
          <button
            onClick={handleBookmark}
            className="absolute top-6 right-6 bg-slate-900/80 hover:bg-emerald-500 text-white px-6 py-3 rounded-full transition-colors font-medium"
          >
            {bookmarked ? "❤️ Bookmarked" : "🤍 Bookmark"}
          </button>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="bg-slate-800/50 rounded-lg p-8 border border-emerald-800/30">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h1 className="text-4xl font-bold text-white mb-2">{spot.title}</h1>
                  <div className="flex items-center gap-4">
                    <span className="inline-block bg-emerald-500/20 text-emerald-300 px-3 py-1 rounded">
                      {spot.category}
                    </span>
                    {avgRating > 0 && (
                      <span className="text-yellow-400 font-medium">
                        ⭐ {avgRating} ({reviews.length} reviews)
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <p className="text-emerald-100 text-lg mb-6 leading-relaxed">{spot.description}</p>

              <div className="bg-slate-700/50 rounded p-4 mb-8">
                <p className="text-emerald-200 mb-2">
                  <strong>📍 Location:</strong> {spot.address}
                </p>
                <p className="text-emerald-200 mb-2">
                  <strong>🗺️ Coordinates:</strong> {spot.lat}, {spot.lng}
                </p>
              </div>

              {/* Reviews Section */}
              <div>
                <h2 className="text-2xl font-bold text-white mb-6">Reviews</h2>
                <ReviewForm spotId={spot.id} onReviewAdded={handleAddReview} />
                <ReviewList reviews={reviews} />
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-slate-800/50 rounded-lg p-6 border border-emerald-800/30 sticky top-6">
              <h3 className="text-xl font-bold text-white mb-4">Quick Info</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-slate-400 text-sm">Category</p>
                  <p className="text-emerald-100 font-medium capitalize">{spot.category}</p>
                </div>
                <div>
                  <p className="text-slate-400 text-sm">Total Reviews</p>
                  <p className="text-emerald-100 font-medium">{reviews.length}</p>
                </div>
                {avgRating > 0 && (
                  <div>
                    <p className="text-slate-400 text-sm">Average Rating</p>
                    <p className="text-yellow-400 font-medium">⭐ {avgRating}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
