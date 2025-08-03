"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AtomVisualization } from "@/components/atom-visualization"
import { MoleculeVisualization } from "@/components/molecule-visualization"
import { Atom, Beaker, Calendar } from "lucide-react"

interface GalleryProps {
  items: any[]
}

export function Gallery({ items }: GalleryProps) {
  if (items.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-12">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
            <Atom className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No items saved yet</h3>
          <p className="text-gray-500 text-center max-w-md">
            Start building atoms and molecules to see them appear in your gallery!
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Your Chemistry Gallery</h2>
        <Badge variant="secondary">{items.length} items saved</Badge>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item) => (
          <Card key={item.id} className="overflow-hidden">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg flex items-center gap-2">
                  {item.type === "atom" ? (
                    <Atom className="w-5 h-5 text-blue-500" />
                  ) : (
                    <Beaker className="w-5 h-5 text-green-500" />
                  )}
                  {item.name}
                </CardTitle>
                <Badge variant={item.type === "atom" ? "default" : "secondary"}>{item.type}</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="h-48 bg-gray-50 rounded-lg flex items-center justify-center">
                {item.type === "atom" ? (
                  <div className="scale-75">
                    <AtomVisualization electrons={item.electrons} />
                  </div>
                ) : (
                  <MoleculeVisualization molecule={item.molecule || null} />
                )}
              </div>

              <div className="space-y-2 text-sm">
                {item.type === "atom" && item.element && (
                  <>
                    <p>
                      <strong>Element:</strong> {item.element.name} ({item.element.symbol})
                    </p>
                    <p>
                      <strong>Atomic Number:</strong> {item.element.atomicNumber}
                    </p>
                    <p>
                      <strong>Electrons:</strong> {item.electrons}
                    </p>
                  </>
                )}

                {item.type === "molecule" && (
                  <>
                    <p>
                      <strong>Formula:</strong> {item.formula}
                    </p>
                    <p>
                      <strong>Atoms:</strong> {item.molecule?.atoms.length || 0}
                    </p>
                  </>
                )}

                <div className="flex items-center gap-1 text-gray-500 pt-2 border-t">
                  <Calendar className="w-3 h-3" />
                  <span className="text-xs">{new Date(item.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
