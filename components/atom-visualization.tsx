"use client"

import { motion } from "framer-motion"
import { Atom } from "lucide-react"

interface AtomVisualizationProps {
  electrons: number
}

export function AtomVisualization({ electrons }: AtomVisualizationProps) {
  const getElectronDistribution = (numElectrons: number) => {
    const shells = [2, 8, 18, 32, 32, 18, 8]
    const distribution = []
    let remaining = numElectrons

    for (let i = 0; i < shells.length && remaining > 0; i++) {
      const inShell = Math.min(shells[i], remaining)
      if (inShell > 0) {
        distribution.push({
          shell: i + 1,
          electrons: inShell,
          radius: 50 + i * 35,
        })
      }
      remaining -= inShell
    }

    return distribution
  }

  const distribution = getElectronDistribution(electrons)
  const shellNames = ["K", "L", "M", "N", "O", "P", "Q"]

  return (
    <div className="h-80 bg-white rounded-lg flex items-center justify-center relative overflow-hidden border">
      <svg width="400" height="320" viewBox="0 0 400 320" className="absolute">
        {/* Nucleus */}
        <circle cx="200" cy="160" r="16" fill="#ef4444" className="drop-shadow-lg" />
        <text x="200" y="165" textAnchor="middle" className="text-xs font-bold fill-white">
          +{electrons}
        </text>

        {/* Electron shells */}
        {distribution.map((shell, shellIndex) => {
          const shellName = shellNames[shellIndex] || `Shell ${shell.shell}`

          return (
            <g key={shell.shell}>
              {/* Orbit line */}
              <circle
                cx="200"
                cy="160"
                r={shell.radius}
                fill="none"
                stroke="#d1d5db"
                strokeWidth="1"
                strokeDasharray="3,3"
                opacity="0.6"
              />

              {/* Shell label */}
              <text x={200 + shell.radius + 12} y="165" className="text-xs font-medium fill-gray-500">
                {shellName}
              </text>

              {/* Electrons revolving around nucleus */}
              {Array.from({ length: shell.electrons }).map((_, electronIndex) => {
                const angleOffset = (electronIndex * 360) / shell.electrons
                const animationDuration = 4 + shell.shell * 1.5

                // Calculate initial position on the circle
                const initialX = 200 + shell.radius * Math.cos((angleOffset * Math.PI) / 180)
                const initialY = 160 + shell.radius * Math.sin((angleOffset * Math.PI) / 180)

                return (
                  <motion.g
                    key={`${shell.shell}-${electronIndex}`}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{
                      delay: electronIndex * 0.1,
                      type: "spring",
                      stiffness: 200,
                    }}
                  >
                    {/* Revolving electron group */}
                    <g>
                      <animateTransform
                        attributeName="transform"
                        type="rotate"
                        values={`${angleOffset} 200 160;${angleOffset + 360} 200 160`}
                        dur={`${animationDuration}s`}
                        repeatCount="indefinite"
                        begin={`${electronIndex * 0.1}s`}
                      />

                      {/* Electron */}
                      <circle cx={200 + shell.radius} cy="160" r="6" fill="#3b82f6" className="drop-shadow-sm" />

                      {/* Electron label - counter-rotate to keep upright */}
                      <g>
                        <animateTransform
                          attributeName="transform"
                          type="rotate"
                          values={`${-angleOffset} ${200 + shell.radius} 160;${-angleOffset - 360} ${200 + shell.radius} 160`}
                          dur={`${animationDuration}s`}
                          repeatCount="indefinite"
                          begin={`${electronIndex * 0.1}s`}
                        />
                        <text
                          x={200 + shell.radius}
                          y="161"
                          textAnchor="middle"
                          className="text-xs font-bold fill-white pointer-events-none"
                        >
                          e⁻
                        </text>
                      </g>
                    </g>
                  </motion.g>
                )
              })}
            </g>
          )
        })}
      </svg>

      {electrons === 0 && (
        <div className="text-center text-gray-400">
          <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-3 mx-auto">
            <Atom className="w-6 h-6" />
          </div>
          <p className="text-sm">Add electrons to build your atom!</p>
        </div>
      )}
    </div>
  )
}
