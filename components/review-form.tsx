"use client"

import type React from "react"

import { useState } from "react"
import { useLocalStorage } from "@/lib/storage"

interface ReviewFormProps {
  spotId: number
  onReviewAdded: (review: { spotId: number; rating: number; comment: string; createdAt: string }) => void
}

export default function ReviewForm({ spotId, onReviewAdded }: ReviewFormProps) {
  const { addReview } = useLocalStorage()
  const [rating, setRating] = useState(5)
  const [comment, setComment] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const review = {
      spotId,
      rating,
      comment,
      createdAt: new Date().toISOString().split("T")[0],
    }
    addReview(review)
    onReviewAdded(review)
    setComment("")
    setRating(5)
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 2000)
  }

  return (
    <form onSubmit={handleSubmit} className="bg-slate-700/50 rounded-lg p-6 mb-8">
      <h3 className="text-xl font-bold text-white mb-4">Add Your Review</h3>

      <div className="mb-4">
        <label className="text-emerald-100 font-medium block mb-2">Rating</label>
        <div className="flex gap-2">
          {[1, 2, 3, 4, 5].map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRating(r)}
              className={`text-3xl transition-transform hover:scale-110 ${r <= rating ? "opacity-100" : "opacity-30"}`}
            >
              ⭐
            </button>
          ))}
        </div>
      </div>

      <div className="mb-4">
        <label className="text-emerald-100 font-medium block mb-2">Comment</label>
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Share your thoughts about this spot..."
          className="w-full px-4 py-3 rounded bg-slate-800 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
          rows={3}
          required
        />
      </div>

      <button
        type="submit"
        className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-medium py-2 rounded transition-colors"
      >
        Submit Review
      </button>

      {submitted && <p className="text-emerald-300 text-sm mt-2">✓ Review added successfully!</p>}
    </form>
  )
}
