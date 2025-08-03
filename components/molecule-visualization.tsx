"use client"

import { motion } from "framer-motion"

interface MoleculeVisualizationProps {
  molecule?: {
    atoms: Array<{ element: string }>
    bonds: Array<{ from: number; to: number }>
  } | null
}

const elementColors: Record<string, string> = {
  H: "#ffffff",
  C: "#909090",
  N: "#3050f8",
  O: "#ff0d0d",
  F: "#90e050",
  Cl: "#1ff01f",
  Br: "#a62929",
  I: "#940094",
  S: "#ffff30",
  P: "#ff8000",
}

export function MoleculeVisualization({ molecule }: MoleculeVisualizationProps) {
  // Handle undefined or null molecule
  if (!molecule || !molecule.atoms || molecule.atoms.length === 0) {
    return (
      <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
        <p className="text-gray-500">No atoms to display</p>
      </div>
    )
  }

  const { atoms } = molecule

  // Simple layout for small molecules
  const getAtomPosition = (index: number, total: number) => {
    if (total === 1) return { x: 200, y: 150 }
    if (total === 2) {
      return {
        x: 200 + (index === 0 ? -40 : 40),
        y: 150,
      }
    }

    const angle = (index * 360) / total
    const radius = 60
    return {
      x: 200 + radius * Math.cos((angle * Math.PI) / 180),
      y: 150 + radius * Math.sin((angle * Math.PI) / 180),
    }
  }

  return (
    <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center relative overflow-hidden">
      <svg width="400" height="300" viewBox="0 0 400 300" className="absolute">
        {/* Bonds (simplified - connect adjacent atoms) */}
        {atoms.length > 1 &&
          atoms.map((_, index) => {
            if (index === atoms.length - 1) return null
            const pos1 = getAtomPosition(index, atoms.length)
            const pos2 = getAtomPosition(index + 1, atoms.length)

            return (
              <line
                key={`bond-${index}`}
                x1={pos1.x}
                y1={pos1.y}
                x2={pos2.x}
                y2={pos2.y}
                stroke="#666"
                strokeWidth="3"
              />
            )
          })}

        {/* Atoms */}
        {atoms.map((atom, index) => {
          const position = getAtomPosition(index, atoms.length)
          const color = elementColors[atom.element] || "#cccccc"

          return (
            <motion.g key={index} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: index * 0.1 }}>
              <circle
                cx={position.x}
                cy={position.y}
                r="20"
                fill={color}
                stroke="#333"
                strokeWidth="2"
                className="drop-shadow-md"
              />
              <text
                x={position.x}
                y={position.y + 5}
                textAnchor="middle"
                className="text-sm font-bold"
                fill={atom.element === "H" ? "#000" : "#fff"}
              >
                {atom.element}
              </text>
            </motion.g>
          )
        })}
      </svg>
    </div>
  )
}
