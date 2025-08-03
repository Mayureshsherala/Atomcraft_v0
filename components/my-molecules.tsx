"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { MoleculeVisualization } from "@/components/molecule-visualization"
import { Beaker, Atom, FlaskConical, Calendar, Search, Filter } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface MyMoleculesProps {
  savedItems: any[]
}

export function MyMolecules({ savedItems }: MyMoleculesProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterType, setFilterType] = useState("all")

  // Filter items to show molecules, products, and byproducts
  const molecularItems = savedItems.filter(
    (item) =>
      item.type === "molecule" || item.type === "product" || item.type === "byproduct" || item.type === "reaction",
  )

  // Apply search and filter
  const filteredItems = molecularItems.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.formula && item.formula.toLowerCase().includes(searchTerm.toLowerCase()))

    const matchesFilter = filterType === "all" || item.type === filterType

    return matchesSearch && matchesFilter
  })

  const getItemIcon = (type: string) => {
    switch (type) {
      case "molecule":
        return <Atom className="w-5 h-5 text-blue-500" />
      case "product":
        return <Beaker className="w-5 h-5 text-green-500" />
      case "byproduct":
        return <FlaskConical className="w-5 h-5 text-orange-500" />
      case "reaction":
        return <FlaskConical className="w-5 h-5 text-purple-500" />
      default:
        return <Atom className="w-5 h-5 text-gray-500" />
    }
  }

  const getItemBadgeColor = (type: string) => {
    switch (type) {
      case "molecule":
        return "default"
      case "product":
        return "secondary"
      case "byproduct":
        return "outline"
      case "reaction":
        return "destructive"
      default:
        return "secondary"
    }
  }

  const getItemDescription = (item: any) => {
    switch (item.type) {
      case "molecule":
        return `Built from ${item.atoms?.length || 0} atoms`
      case "product":
        return `Main product from ${item.reactionType || "reaction"}`
      case "byproduct":
        return `Secondary product from ${item.reactionType || "reaction"}`
      case "reaction":
        return `${item.reactionType || "Chemical"} reaction`
      default:
        return "Chemical compound"
    }
  }

  if (molecularItems.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-12">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
            <Beaker className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No molecules saved yet</h3>
          <p className="text-gray-500 text-center max-w-md">
            Start building molecules or performing reactions to see them appear here!
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header with stats */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">My Molecules & Products</h2>
          <p className="text-gray-600">Your collection of molecules, products, and reactions</p>
        </div>
        <div className="flex gap-2">
          <Badge variant="secondary" className="bg-blue-100 text-blue-800">
            {molecularItems.filter((item) => item.type === "molecule").length} Molecules
          </Badge>
          <Badge variant="secondary" className="bg-green-100 text-green-800">
            {molecularItems.filter((item) => item.type === "product").length} Products
          </Badge>
          <Badge variant="secondary" className="bg-orange-100 text-orange-800">
            {molecularItems.filter((item) => item.type === "byproduct").length} Byproducts
          </Badge>
          <Badge variant="secondary" className="bg-purple-100 text-purple-800">
            {molecularItems.filter((item) => item.type === "reaction").length} Reactions
          </Badge>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="flex gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input
            placeholder="Search molecules, products, or formulas..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={filterType} onValueChange={setFilterType}>
          <SelectTrigger className="w-48">
            <Filter className="w-4 h-4 mr-2" />
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Items</SelectItem>
            <SelectItem value="molecule">Molecules Only</SelectItem>
            <SelectItem value="product">Products Only</SelectItem>
            <SelectItem value="byproduct">Byproducts Only</SelectItem>
            <SelectItem value="reaction">Reactions Only</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Items Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => (
          <Card key={item.id} className="overflow-hidden hover:shadow-lg transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg flex items-center gap-2">
                  {getItemIcon(item.type)}
                  {item.name}
                </CardTitle>
                <Badge variant={getItemBadgeColor(item.type)}>{item.type}</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Visualization */}
              <div className="h-48 bg-gray-50 rounded-lg flex items-center justify-center">
                {item.type === "molecule" && item.molecule ? (
                  <MoleculeVisualization molecule={item.molecule} />
                ) : item.type === "reaction" ? (
                  <div className="text-center p-4">
                    <div className="text-sm font-mono bg-blue-50 p-3 rounded border mb-2">{item.equation}</div>
                    <div className="text-xs text-gray-600">
                      {item.reactionType} • {item.energy}
                    </div>
                  </div>
                ) : (
                  <div className="text-center p-4">
                    <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center mb-2 mx-auto">
                      {getItemIcon(item.type)}
                    </div>
                    <div className="text-lg font-bold text-gray-700">{item.formula || item.name}</div>
                    {item.sourceReaction && (
                      <div className="text-xs text-gray-500 mt-1">From: {item.sourceReaction}</div>
                    )}
                  </div>
                )}
              </div>

              {/* Details */}
              <div className="space-y-2 text-sm">
                {item.formula && (
                  <p>
                    <strong>Formula:</strong> {item.formula}
                  </p>
                )}

                {item.type === "molecule" && item.atoms && (
                  <p>
                    <strong>Composition:</strong> {item.atoms.map((atom: any) => atom.element).join(", ")}
                  </p>
                )}

                {item.reactionType && (
                  <p>
                    <strong>Type:</strong> {item.reactionType}
                  </p>
                )}

                {item.energy && (
                  <p>
                    <strong>Energy:</strong>
                    <Badge
                      variant={item.energy === "Exothermic" ? "destructive" : "secondary"}
                      className="ml-2 text-xs"
                    >
                      {item.energy}
                    </Badge>
                  </p>
                )}

                {item.sourceReaction && (
                  <p>
                    <strong>Source:</strong> {item.sourceReaction}
                  </p>
                )}

                <p className="text-gray-500">{getItemDescription(item)}</p>

                <div className="flex items-center gap-1 text-gray-500 pt-2 border-t">
                  <Calendar className="w-3 h-3" />
                  <span className="text-xs">{new Date(item.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* No results message */}
      {filteredItems.length === 0 && molecularItems.length > 0 && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <Search className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No items found</h3>
            <p className="text-gray-500 text-center max-w-md">Try adjusting your search terms or filter settings.</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
