"use client"

import { useEffect, useState } from "react"
import Navigation from "@/components/navigation"
import { useLocalStorage } from "@/lib/storage"

interface Event {
  id: number
  title: string
  date: string
  location: string
  description?: string
}

export default function Events() {
  const { getEvents } = useLocalStorage()
  const [events, setEvents] = useState<Event[]>([])
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null)

  useEffect(() => {
    const allEvents = getEvents()
    setEvents(allEvents)
  }, [])

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-emerald-900 to-slate-900">
      <Navigation />

      <div className="max-w-7xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold text-white mb-2">Upcoming Events</h1>
        <p className="text-emerald-100 mb-8">Don't miss what's happening in your city</p>

        {events.length === 0 ? (
          <div className="text-center py-12 bg-slate-800/50 rounded-lg border border-emerald-800/30">
            <p className="text-emerald-100 text-lg">No events scheduled yet</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {events.map((event) => (
              <div
                key={event.id}
                onClick={() => setSelectedEvent(event)}
                className="bg-slate-800 rounded-lg p-6 border border-emerald-800/30 hover:border-emerald-500 cursor-pointer transition-all hover:shadow-lg hover:shadow-emerald-500/20"
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-2xl font-bold text-white">{event.title}</h3>
                  <span className="bg-emerald-500/20 text-emerald-300 px-3 py-1 rounded text-sm">📅 {event.date}</span>
                </div>
                <p className="text-emerald-100 mb-2">📍 {event.location}</p>
                {event.description && <p className="text-slate-400">{event.description}</p>}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Event Modal */}
      {selectedEvent && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedEvent(null)}
        >
          <div
            className="bg-slate-800 rounded-lg p-8 max-w-md w-full border border-emerald-800/30"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-3xl font-bold text-white mb-4">{selectedEvent.title}</h2>
            <p className="text-emerald-100 mb-2 text-lg">
              <strong>📅</strong> {selectedEvent.date}
            </p>
            <p className="text-emerald-100 mb-4 text-lg">
              <strong>📍</strong> {selectedEvent.location}
            </p>
            {selectedEvent.description && <p className="text-slate-400 mb-6">{selectedEvent.description}</p>}
            <button
              onClick={() => setSelectedEvent(null)}
              className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-medium py-2 rounded transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </main>
  )
}
