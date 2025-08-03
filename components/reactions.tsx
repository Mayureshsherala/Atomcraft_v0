"use client"

import { useState } from "react"
import { Beaker, Atom, FlaskConical } from "lucide-react"
import { MoleculeBuilder } from "@/components/molecule-builder"
import { ChemicalReactions } from "@/components/chemical-reactions"
import { MyMolecules } from "@/components/my-molecules"

interface ReactionsProps {
  savedItems: any[]
  onSave: (item: any) => void
}

export function Reactions({ savedItems, onSave }: ReactionsProps) {
  const [activeSubTab, setActiveSubTab] = useState("reactions")

  const subTabs = [
    { id: "molecules", label: "Build Molecules", icon: Atom },
    { id: "reactions", label: "Chemical Reactions", icon: FlaskConical },
    { id: "my-molecules", label: "My Molecules", icon: Beaker },
  ]

  return (
    <div>
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Chemistry Lab</h1>
        <p className="text-gray-600">Combine atoms to create molecules and explore chemical reactions</p>
      </div>

      {/* Sub Navigation */}
      <div className="flex justify-center mb-8">
        <div className="flex bg-white rounded-lg p-1 shadow-sm border">
          {subTabs.map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveSubTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeSubTab === tab.id ? "bg-blue-100 text-blue-700" : "text-gray-600 hover:text-gray-900"
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Content */}
      {activeSubTab === "molecules" && <MoleculeBuilder onSave={onSave} />}
      {activeSubTab === "reactions" && <ChemicalReactions savedItems={savedItems} onSave={onSave} />}
      {activeSubTab === "my-molecules" && <MyMolecules savedItems={savedItems} />}
    </div>
  )
}
