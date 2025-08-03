"use client"

import { useState } from "react"
import { AtomBuilder } from "@/components/atom-builder"
import { Gallery } from "@/components/gallery"
import { Reactions } from "@/components/reactions"
import { PeriodicTable } from "@/components/periodic-table"
import { Atom, Grid3X3, Beaker, Table } from "lucide-react"

export default function AtomCraftApp() {
  const [activeTab, setActiveTab] = useState("build-atom")
  const [savedItems, setSavedItems] = useState<any[]>([])

  const addToGallery = (item: any) => {
    setSavedItems((prev) => [...prev, { ...item, id: Date.now() }])
  }

  const tabs = [
    { id: "build-atom", label: "Build Atom", icon: Atom },
    { id: "gallery", label: "Gallery", icon: Grid3X3 },
    { id: "reactions", label: "Reactions", icon: Beaker },
    { id: "periodic-table", label: "Periodic Table", icon: Table },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <Atom className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">AtomCraft</h1>
                <p className="text-sm text-gray-500">Learn Atomic Structure</p>
              </div>
            </div>

            {/* Navigation Tabs */}
            <nav className="flex items-center gap-1">
              {tabs.map((tab) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      activeTab === tab.id
                        ? "bg-blue-100 text-blue-700"
                        : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {tab.label}
                  </button>
                )
              })}
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {activeTab === "build-atom" && <AtomBuilder onSave={addToGallery} />}
        {activeTab === "gallery" && <Gallery items={savedItems} />}
        {activeTab === "reactions" && <Reactions savedItems={savedItems} onSave={addToGallery} />}
        {activeTab === "periodic-table" && <PeriodicTable />}
      </main>
    </div>
  )
}
