"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { AtomVisualization } from "@/components/atom-visualization"
import { elements } from "@/lib/periodic-data"
import { Zap, RotateCcw, Target, BookOpen } from "lucide-react"

interface AtomBuilderProps {
  onSave: (item: any) => void
}

export function AtomBuilder({ onSave }: AtomBuilderProps) {
  const [electrons, setElectrons] = useState(0)
  const [guess, setGuess] = useState("")
  const [showResult, setShowResult] = useState(false)
  const [isCorrect, setIsCorrect] = useState(false)
  const [currentElement, setCurrentElement] = useState<any>(null)
  const [customName, setCustomName] = useState("")

  const handleGuess = () => {
    const element = elements.find(
      (el) => el.name.toLowerCase() === guess.toLowerCase() || el.symbol.toLowerCase() === guess.toLowerCase(),
    )

    if (element && element.atomicNumber === electrons) {
      setIsCorrect(true)
      setCurrentElement(element)
    } else {
      setIsCorrect(false)
      setCurrentElement(null)
    }
    setShowResult(true)
  }

  const reset = () => {
    setElectrons(0)
    setGuess("")
    setShowResult(false)
    setIsCorrect(false)
    setCurrentElement(null)
    setCustomName("")
  }

  const getElectronConfiguration = (numElectrons: number) => {
    const shells = [2, 8, 18, 32, 32, 18, 8]
    const config = []
    let remaining = numElectrons

    for (let i = 0; i < shells.length && remaining > 0; i++) {
      const inShell = Math.min(shells[i], remaining)
      config.push(inShell)
      remaining -= inShell
    }

    return config
  }

  const shellNames = ["K", "L", "M", "N", "O", "P", "Q"]

  return (
    <div>
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Build Your Atom</h1>
        <p className="text-gray-600">Add electrons to create different elements and learn about atomic structure</p>
      </div>

      {/* Main Content */}
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Atom Visualization */}
        <Card className="p-6">
          <AtomVisualization electrons={electrons} />

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-6">
            <Button onClick={() => setElectrons(Math.min(electrons + 1, 118))} className="flex items-center gap-2">
              <Zap className="w-4 h-4" />
              Add Electron (e⁻)
            </Button>
            <Button onClick={reset} variant="outline" className="flex items-center gap-2 bg-transparent">
              <RotateCcw className="w-4 h-4" />
              Reset
            </Button>
          </div>
        </Card>

        {/* Right Panel */}
        <div className="space-y-6">
          {/* Element Guessing Game */}
          <Card className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <Target className="w-5 h-5 text-red-500" />
              <h3 className="text-lg font-semibold">Element Guessing Game</h3>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Electrons (e⁻):</span>
                <span className="text-2xl font-bold text-blue-600">{electrons}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-gray-600">Configuration:</span>
                <span className="font-mono text-sm">{electrons}</span>
              </div>

              {electrons > 0 && (
                <>
                  <div>
                    <p className="text-purple-600 font-medium mb-2">Can you identify this element?</p>
                    <Input
                      value={guess}
                      onChange={(e) => setGuess(e.target.value)}
                      placeholder="Enter element name (e.g., Hydrogen, Helium)"
                      className="mb-3"
                      onKeyPress={(e) => e.key === "Enter" && handleGuess()}
                    />
                    <Button onClick={handleGuess} className="w-full bg-purple-500 hover:bg-purple-600">
                      Check My Answer
                    </Button>
                  </div>

                  <div>
                    <h4 className="font-medium mb-2">Shell Distribution:</h4>
                    <div className="space-y-1">
                      {getElectronConfiguration(electrons).map((count, index) => (
                        <div key={index} className="flex items-center justify-between text-sm">
                          <span className="font-medium">{shellNames[index]} Shell:</span>
                          <Badge variant="secondary">{count}e⁻</Badge>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {showResult && (
                <div
                  className={`p-4 rounded-lg ${
                    isCorrect ? "bg-green-50 border border-green-200" : "bg-red-50 border border-red-200"
                  }`}
                >
                  {isCorrect ? (
                    <div>
                      <h4 className="font-bold text-green-800 mb-2">🎉 Correct!</h4>
                      <div className="text-sm space-y-1">
                        <p>
                          <strong>Element:</strong> {currentElement.name} ({currentElement.symbol})
                        </p>
                        <p>
                          <strong>Atomic Number:</strong> {currentElement.atomicNumber}
                        </p>
                        <p>
                          <strong>Category:</strong> {currentElement.category}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div>
                      <h4 className="font-bold text-red-800">❌ Incorrect</h4>
                      <p className="text-sm text-red-700">Try again! Think about the atomic number.</p>
                    </div>
                  )}
                </div>
              )}

              {showResult && isCorrect && (
                <div className="mt-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Save this atom</label>
                  <div className="flex gap-2">
                    <Input
                      placeholder={`My ${currentElement.name}`}
                      value={customName}
                      onChange={(e) => setCustomName(e.target.value)}
                      className="flex-1"
                    />
                    <Button
                      onClick={() => {
                        onSave({
                          type: "atom",
                          name: customName || currentElement.name,
                          element: currentElement,
                          electrons,
                          createdAt: new Date().toISOString(),
                        })
                        setCustomName("")
                        alert("Atom saved to Gallery!")
                      }}
                      className="bg-green-500 hover:bg-green-600"
                    >
                      Save
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </Card>

          {/* Learn Section */}
          <Card className="p-6 bg-green-50 border-green-200">
            <div className="flex items-center gap-2 mb-3">
              <BookOpen className="w-5 h-5 text-green-600" />
              <h3 className="text-lg font-semibold text-green-800">Learn</h3>
            </div>
            <p className="text-sm text-green-700">
              Study the electron configuration and orbital structure. Each shell can hold a specific number of
              electrons: K=2, L=8, M=18, N=32, and so on.
            </p>
          </Card>
        </div>
      </div>
    </div>
  )
}
