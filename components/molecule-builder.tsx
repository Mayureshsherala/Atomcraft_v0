"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { MoleculeVisualization } from "@/components/molecule-visualization"
import { commonElements } from "@/lib/periodic-data"
import { Plus, Minus, Save, RotateCcw } from "lucide-react"

interface MoleculeBuilderProps {
  onSave: (item: any) => void
}

export function MoleculeBuilder({ onSave }: MoleculeBuilderProps) {
  const [selectedElement, setSelectedElement] = useState("")
  const [atoms, setAtoms] = useState<Array<{ element: string; count: number }>>([])
  const [moleculeName, setMoleculeName] = useState("")

  const addAtom = () => {
    if (!selectedElement) return

    const existingIndex = atoms.findIndex((atom) => atom.element === selectedElement)
    if (existingIndex >= 0) {
      const newAtoms = [...atoms]
      newAtoms[existingIndex].count += 1
      setAtoms(newAtoms)
    } else {
      setAtoms([...atoms, { element: selectedElement, count: 1 }])
    }
  }

  const removeAtom = (element: string) => {
    const existingIndex = atoms.findIndex((atom) => atom.element === element)
    if (existingIndex >= 0) {
      const newAtoms = [...atoms]
      if (newAtoms[existingIndex].count > 1) {
        newAtoms[existingIndex].count -= 1
      } else {
        newAtoms.splice(existingIndex, 1)
      }
      setAtoms(newAtoms)
    }
  }

  const generateFormula = () => {
    return atoms.map((atom) => (atom.count === 1 ? atom.element : `${atom.element}${atom.count}`)).join("")
  }

  const reset = () => {
    setAtoms([])
    setMoleculeName("")
    setSelectedElement("")
  }

  const handleSave = () => {
    if (atoms.length === 0) return

    const formula = generateFormula()
    const molecule = {
      atoms: atoms.flatMap((atom) =>
        Array(atom.count)
          .fill(null)
          .map(() => ({ element: atom.element })),
      ),
      bonds: [], // Simplified for this demo
    }

    onSave({
      type: "molecule",
      name: moleculeName || formula,
      formula,
      molecule,
      atoms,
      createdAt: new Date().toISOString(),
    })

    alert("Molecule saved to Gallery!")
    reset()
  }

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Molecule Builder</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div>
              <Label>Select Element</Label>
              <Select value={selectedElement} onValueChange={setSelectedElement}>
                <SelectTrigger>
                  <SelectValue placeholder="Choose an element" />
                </SelectTrigger>
                <SelectContent>
                  {commonElements.map((element) => (
                    <SelectItem key={element.symbol} value={element.symbol}>
                      {element.name} ({element.symbol})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Button onClick={addAtom} disabled={!selectedElement} className="w-full">
              <Plus className="w-4 h-4 mr-2" />
              Add Atom
            </Button>
          </div>

          {atoms.length > 0 && (
            <div className="space-y-4">
              <div>
                <Label className="text-base font-medium">Current Molecule</Label>
                <div className="mt-2 p-4 bg-blue-50 rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-lg font-mono font-bold">{generateFormula()}</span>
                    <Button onClick={reset} variant="outline" size="sm">
                      <RotateCcw className="w-4 h-4" />
                    </Button>
                  </div>
                  <div className="flex gap-2 flex-wrap">
                    {atoms.map((atom) => (
                      <div key={atom.element} className="flex items-center gap-2">
                        <Badge variant="secondary">
                          {atom.element} × {atom.count}
                        </Badge>
                        <Button
                          onClick={() => removeAtom(atom.element)}
                          variant="outline"
                          size="sm"
                          className="h-6 w-6 p-0"
                        >
                          <Minus className="w-3 h-3" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="moleculeName">Molecule Name (optional)</Label>
                <Input
                  id="moleculeName"
                  value={moleculeName}
                  onChange={(e) => setMoleculeName(e.target.value)}
                  placeholder={`My ${generateFormula()}`}
                />
              </div>

              <Button onClick={handleSave} className="w-full">
                <Save className="w-4 h-4 mr-2" />
                Save Molecule
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Molecule Preview</CardTitle>
        </CardHeader>
        <CardContent>
          {atoms.length > 0 ? (
            <MoleculeVisualization
              molecule={{
                atoms: atoms.flatMap((atom) =>
                  Array(atom.count)
                    .fill(null)
                    .map(() => ({ element: atom.element })),
                ),
                bonds: [],
              }}
            />
          ) : (
            <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
              <div className="text-center text-gray-500">
                <p className="text-lg font-medium">Add atoms to see your molecule!</p>
                <p className="text-sm">Select elements and click "Add Atom"</p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
