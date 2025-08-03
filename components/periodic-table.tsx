"use client"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { elements } from "@/lib/periodic-data"
import { X } from "lucide-react"

export function PeriodicTable() {
  const [selectedElement, setSelectedElement] = useState<any>(null)

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      "alkali metal": "bg-red-200 hover:bg-red-300",
      "alkaline earth metal": "bg-orange-200 hover:bg-orange-300",
      "transition metal": "bg-yellow-200 hover:bg-yellow-300",
      "post-transition metal": "bg-green-200 hover:bg-green-300",
      metalloid: "bg-blue-200 hover:bg-blue-300",
      nonmetal: "bg-purple-200 hover:bg-purple-300",
      halogen: "bg-pink-200 hover:bg-pink-300",
      "noble gas": "bg-indigo-200 hover:bg-indigo-300",
      lanthanide: "bg-teal-200 hover:bg-teal-300",
      actinide: "bg-cyan-200 hover:bg-cyan-300",
    }
    return colors[category] || "bg-gray-200 hover:bg-gray-300"
  }

  const getStateColor = (state: string) => {
    const colors: Record<string, string> = {
      solid: "border-l-4 border-l-blue-500",
      liquid: "border-l-4 border-l-green-500",
      gas: "border-l-4 border-l-red-500",
    }
    return colors[state] || "border-l-4 border-l-gray-500"
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-2">Interactive Periodic Table</h2>
        <p className="text-gray-600">Click on any element to learn more about it</p>
      </div>

      <div className="flex flex-wrap gap-2 justify-center mb-4">
        <Badge variant="outline" className="bg-red-200">
          Alkali Metals
        </Badge>
        <Badge variant="outline" className="bg-orange-200">
          Alkaline Earth
        </Badge>
        <Badge variant="outline" className="bg-yellow-200">
          Transition Metals
        </Badge>
        <Badge variant="outline" className="bg-green-200">
          Post-transition
        </Badge>
        <Badge variant="outline" className="bg-blue-200">
          Metalloids
        </Badge>
        <Badge variant="outline" className="bg-purple-200">
          Nonmetals
        </Badge>
        <Badge variant="outline" className="bg-pink-200">
          Halogens
        </Badge>
        <Badge variant="outline" className="bg-indigo-200">
          Noble Gases
        </Badge>
      </div>

      <div className="overflow-x-auto">
        <div className="grid grid-cols-18 gap-1 min-w-[1200px] p-4">
          {Array.from({ length: 18 * 10 }, (_, index) => {
            const period = Math.floor(index / 18) + 1
            const group = (index % 18) + 1

            const element = elements.find((el) => el.period === period && el.group === group)

            if (!element) {
              return <div key={index} className="w-12 h-12" />
            }

            return (
              <Button
                key={element.atomicNumber}
                variant="outline"
                className={`w-12 h-12 p-1 text-xs font-medium transition-all ${getCategoryColor(element.category)} ${getStateColor(element.state)}`}
                onClick={() => setSelectedElement(element)}
              >
                <div className="text-center leading-tight">
                  <div className="text-[8px]">{element.atomicNumber}</div>
                  <div className="font-bold">{element.symbol}</div>
                </div>
              </Button>
            )
          })}
        </div>
      </div>

      <Dialog open={!!selectedElement} onOpenChange={() => setSelectedElement(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center justify-between">
              {selectedElement?.name}
              <Button variant="ghost" size="sm" onClick={() => setSelectedElement(null)}>
                <X className="w-4 h-4" />
              </Button>
            </DialogTitle>
          </DialogHeader>

          {selectedElement && (
            <div className="space-y-4">
              <div className="text-center">
                <div
                  className={`inline-block w-20 h-20 rounded-lg ${getCategoryColor(selectedElement.category)} flex items-center justify-center mb-4`}
                >
                  <div className="text-center">
                    <div className="text-sm">{selectedElement.atomicNumber}</div>
                    <div className="text-2xl font-bold">{selectedElement.symbol}</div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <strong>Atomic Number:</strong> {selectedElement.atomicNumber}
                </div>
                <div>
                  <strong>Atomic Mass:</strong> {selectedElement.atomicMass}
                </div>
                <div>
                  <strong>Category:</strong> {selectedElement.category}
                </div>
                <div>
                  <strong>State:</strong> {selectedElement.state}
                </div>
                <div className="col-span-2">
                  <strong>Electron Configuration:</strong> {selectedElement.electronConfiguration}
                </div>
              </div>

              {selectedElement.description && (
                <div>
                  <strong>Description:</strong>
                  <p className="text-sm text-gray-600 mt-1">{selectedElement.description}</p>
                </div>
              )}

              {selectedElement.uses && (
                <div>
                  <strong>Common Uses:</strong>
                  <p className="text-sm text-gray-600 mt-1">{selectedElement.uses}</p>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
