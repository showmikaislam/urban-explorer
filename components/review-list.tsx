"use client"

interface Review {
  spotId: number
  rating: number
  comment: string
  createdAt: string
}

export default function ReviewList({ reviews }: { reviews: Review[] }) {
  if (reviews.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-slate-400">No reviews yet. Be the first to review!</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {reviews.map((review, idx) => (
        <div key={idx} className="bg-slate-700/50 rounded-lg p-4 border border-emerald-800/20">
          <div className="flex items-center justify-between mb-2">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <span key={i} className={i < review.rating ? "text-yellow-400" : "text-slate-600"}>
                  ⭐
                </span>
              ))}
            </div>
            <span className="text-slate-400 text-xs">{review.createdAt}</span>
          </div>
          <p className="text-emerald-100">{review.comment}</p>
        </div>
      ))}
    </div>
  )
}
