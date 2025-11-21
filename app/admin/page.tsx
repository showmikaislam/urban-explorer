"use client"

import type React from "react"

import { useState } from "react"
import Navigation from "@/components/navigation"
import { useLocalStorage } from "@/lib/storage"

interface Spot {
  id: number
  title: string
  description: string
  category: string
  lat: string
  lng: string
  address: string
}

interface Event {
  id: number
  title: string
  date: string
  location: string
  description?: string
}

interface Deal {
  id: number
  title: string
  business: string
  discount: string
  description: string
  validUntil: string
}

export default function Admin() {
  const { getSpots, getEvents, getDeals, addSpot, addEvent, addDeal } = useLocalStorage()
  const [activeTab, setActiveTab] = useState<"spots" | "events" | "deals">("spots")
  const [password, setPassword] = useState("")
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  const [spotForm, setSpotForm] = useState({
    title: "",
    description: "",
    category: "cafe",
    lat: "",
    lng: "",
    address: "",
  })

  const [eventForm, setEventForm] = useState({
    title: "",
    date: "",
    location: "",
    description: "",
  })

  const [dealForm, setDealForm] = useState({
    title: "",
    business: "",
    discount: "",
    description: "",
    validUntil: "",
  })

  const [message, setMessage] = useState("")

  const adminPassword = "admin123"

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault()
    if (password === adminPassword) {
      setIsAuthenticated(true)
      setPassword("")
      setMessage("")
    } else {
      setMessage("❌ Invalid password")
    }
  }

  const handleAddSpot = (e: React.FormEvent) => {
    e.preventDefault()
    const newSpot: Spot = {
      id: Date.now(),
      ...spotForm,
    }
    addSpot(newSpot)
    setSpotForm({
      title: "",
      description: "",
      category: "cafe",
      lat: "",
      lng: "",
      address: "",
    })
    setMessage("✓ Spot added successfully!")
    setTimeout(() => setMessage(""), 2000)
  }

  const handleAddEvent = (e: React.FormEvent) => {
    e.preventDefault()
    const newEvent: Event = {
      id: Date.now(),
      ...eventForm,
    }
    addEvent(newEvent)
    setEventForm({
      title: "",
      date: "",
      location: "",
      description: "",
    })
    setMessage("✓ Event added successfully!")
    setTimeout(() => setMessage(""), 2000)
  }

  const handleAddDeal = (e: React.FormEvent) => {
    e.preventDefault()
    const newDeal: Deal = {
      id: Date.now(),
      ...dealForm,
    }
    addDeal(newDeal)
    setDealForm({
      title: "",
      business: "",
      discount: "",
      description: "",
      validUntil: "",
    })
    setMessage("✓ Deal added successfully!")
    setTimeout(() => setMessage(""), 2000)
  }

  if (!isAuthenticated) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-slate-900 via-emerald-900 to-slate-900">
        <Navigation />

        <div className="max-w-md mx-auto px-4 py-24">
          <div className="bg-slate-800 rounded-lg p-8 border border-emerald-800/30">
            <h1 className="text-3xl font-bold text-white mb-6 text-center">Admin Panel</h1>
            <form onSubmit={handleAuth} className="space-y-4">
              <input
                type="password"
                placeholder="Enter admin password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 rounded bg-slate-700 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
              <button
                type="submit"
                className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-medium py-2 rounded transition-colors"
              >
                Login
              </button>
            </form>
            {message && <p className="text-red-400 text-center mt-4">{message}</p>}
            <p className="text-slate-400 text-xs mt-6 text-center">Demo password: admin123</p>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-emerald-900 to-slate-900">
      <Navigation />

      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-bold text-white">Admin Panel</h1>
          <button
            onClick={() => setIsAuthenticated(false)}
            className="bg-red-500 hover:bg-red-600 text-white font-medium py-2 px-4 rounded transition-colors"
          >
            Logout
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8">
          {(["spots", "events", "deals"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-lg font-medium transition-all ${
                activeTab === tab ? "bg-emerald-500 text-white" : "bg-slate-800 text-emerald-100 hover:bg-slate-700"
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {message && <p className="bg-emerald-500/20 text-emerald-300 p-3 rounded mb-6">{message}</p>}

        {/* Spots Tab */}
        {activeTab === "spots" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <form onSubmit={handleAddSpot} className="bg-slate-800 rounded-lg p-8 border border-emerald-800/30 h-fit">
              <h2 className="text-2xl font-bold text-white mb-6">Add New Spot</h2>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Title"
                  value={spotForm.title}
                  onChange={(e) => setSpotForm({ ...spotForm, title: e.target.value })}
                  className="w-full px-4 py-2 rounded bg-slate-700 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                />
                <textarea
                  placeholder="Description"
                  value={spotForm.description}
                  onChange={(e) => setSpotForm({ ...spotForm, description: e.target.value })}
                  className="w-full px-4 py-2 rounded bg-slate-700 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
                  required
                />
                <select
                  value={spotForm.category}
                  onChange={(e) => setSpotForm({ ...spotForm, category: e.target.value })}
                  className="w-full px-4 py-2 rounded bg-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="cafe">Cafe</option>
                  <option value="restaurant">Restaurant</option>
                  <option value="park">Park</option>
                  <option value="museum">Museum</option>
                  <option value="art">Art</option>
                  <option value="nightlife">Nightlife</option>
                </select>
                <input
                  type="text"
                  placeholder="Latitude"
                  value={spotForm.lat}
                  onChange={(e) => setSpotForm({ ...spotForm, lat: e.target.value })}
                  className="w-full px-4 py-2 rounded bg-slate-700 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                />
                <input
                  type="text"
                  placeholder="Longitude"
                  value={spotForm.lng}
                  onChange={(e) => setSpotForm({ ...spotForm, lng: e.target.value })}
                  className="w-full px-4 py-2 rounded bg-slate-700 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                />
                <input
                  type="text"
                  placeholder="Address"
                  value={spotForm.address}
                  onChange={(e) => setSpotForm({ ...spotForm, address: e.target.value })}
                  className="w-full px-4 py-2 rounded bg-slate-700 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                />
                <button
                  type="submit"
                  className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-medium py-2 rounded transition-colors"
                >
                  Add Spot
                </button>
              </div>
            </form>

            <div className="bg-slate-800 rounded-lg p-8 border border-emerald-800/30">
              <h2 className="text-2xl font-bold text-white mb-6">Current Spots ({getSpots().length})</h2>
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {getSpots().map((spot) => (
                  <div key={spot.id} className="bg-slate-700 p-4 rounded">
                    <p className="text-white font-medium">{spot.title}</p>
                    <p className="text-slate-400 text-sm">{spot.category}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Events Tab */}
        {activeTab === "events" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <form onSubmit={handleAddEvent} className="bg-slate-800 rounded-lg p-8 border border-emerald-800/30 h-fit">
              <h2 className="text-2xl font-bold text-white mb-6">Add New Event</h2>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Event Title"
                  value={eventForm.title}
                  onChange={(e) => setEventForm({ ...eventForm, title: e.target.value })}
                  className="w-full px-4 py-2 rounded bg-slate-700 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                />
                <input
                  type="date"
                  value={eventForm.date}
                  onChange={(e) => setEventForm({ ...eventForm, date: e.target.value })}
                  className="w-full px-4 py-2 rounded bg-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                />
                <input
                  type="text"
                  placeholder="Location"
                  value={eventForm.location}
                  onChange={(e) => setEventForm({ ...eventForm, location: e.target.value })}
                  className="w-full px-4 py-2 rounded bg-slate-700 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                />
                <textarea
                  placeholder="Description"
                  value={eventForm.description}
                  onChange={(e) => setEventForm({ ...eventForm, description: e.target.value })}
                  className="w-full px-4 py-2 rounded bg-slate-700 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
                />
                <button
                  type="submit"
                  className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-medium py-2 rounded transition-colors"
                >
                  Add Event
                </button>
              </div>
            </form>

            <div className="bg-slate-800 rounded-lg p-8 border border-emerald-800/30">
              <h2 className="text-2xl font-bold text-white mb-6">Current Events ({getEvents().length})</h2>
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {getEvents().map((event) => (
                  <div key={event.id} className="bg-slate-700 p-4 rounded">
                    <p className="text-white font-medium">{event.title}</p>
                    <p className="text-slate-400 text-sm">
                      {event.date} • {event.location}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Deals Tab */}
        {activeTab === "deals" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <form onSubmit={handleAddDeal} className="bg-slate-800 rounded-lg p-8 border border-emerald-800/30 h-fit">
              <h2 className="text-2xl font-bold text-white mb-6">Add New Deal</h2>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Deal Title"
                  value={dealForm.title}
                  onChange={(e) => setDealForm({ ...dealForm, title: e.target.value })}
                  className="w-full px-4 py-2 rounded bg-slate-700 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                />
                <input
                  type="text"
                  placeholder="Business Name"
                  value={dealForm.business}
                  onChange={(e) => setDealForm({ ...dealForm, business: e.target.value })}
                  className="w-full px-4 py-2 rounded bg-slate-700 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                />
                <input
                  type="text"
                  placeholder="Discount (e.g., 20%)"
                  value={dealForm.discount}
                  onChange={(e) => setDealForm({ ...dealForm, discount: e.target.value })}
                  className="w-full px-4 py-2 rounded bg-slate-700 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                />
                <textarea
                  placeholder="Description"
                  value={dealForm.description}
                  onChange={(e) => setDealForm({ ...dealForm, description: e.target.value })}
                  className="w-full px-4 py-2 rounded bg-slate-700 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
                  required
                />
                <input
                  type="date"
                  placeholder="Valid Until"
                  value={dealForm.validUntil}
                  onChange={(e) => setDealForm({ ...dealForm, validUntil: e.target.value })}
                  className="w-full px-4 py-2 rounded bg-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                />
                <button
                  type="submit"
                  className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-medium py-2 rounded transition-colors"
                >
                  Add Deal
                </button>
              </div>
            </form>

            <div className="bg-slate-800 rounded-lg p-8 border border-emerald-800/30">
              <h2 className="text-2xl font-bold text-white mb-6">Current Deals ({getDeals().length})</h2>
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {getDeals().map((deal) => (
                  <div key={deal.id} className="bg-slate-700 p-4 rounded">
                    <p className="text-white font-medium">{deal.title}</p>
                    <p className="text-slate-400 text-sm">
                      {deal.business} • {deal.discount}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
