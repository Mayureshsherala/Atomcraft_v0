"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { AtomVisualization } from "@/components/atom-visualization"
import { ArrowRight, Zap, Play, Pause } from "lucide-react"
import { Button } from "@/components/ui/button"

interface ReactionAnimationProps {
  reactants: Array<{
    id: string
    name: string
    symbol: string
    type: string
  }>
  reactionResult: any
  isAnimating: boolean
}

// Electron configurations for common elements
const electronConfigs: Record<string, number[]> = {
  H: [1], // 1 electron
  He: [2], // 2 electrons
  Li: [2, 1], // 3 electrons
  Be: [2, 2], // 4 electrons
  B: [2, 3], // 5 electrons
  C: [2, 4], // 6 electrons
  N: [2, 5], // 7 electrons
  O: [2, 6], // 8 electrons
  F: [2, 7], // 9 electrons
  Ne: [2, 8], // 10 electrons
  Na: [2, 8, 1], // 11 electrons
  Mg: [2, 8, 2], // 12 electrons
  Al: [2, 8, 3], // 13 electrons
  Si: [2, 8, 4], // 14 electrons
  P: [2, 8, 5], // 15 electrons
  S: [2, 8, 6], // 16 electrons
  Cl: [2, 8, 7], // 17 electrons
  Ar: [2, 8, 8], // 18 electrons
  K: [2, 8, 8, 1], // 19 electrons
  Ca: [2, 8, 8, 2], // 20 electrons
}

// Get total electrons from configuration
const getTotalElectrons = (symbol: string): number => {
  const config = electronConfigs[symbol] || [1]
  return config.reduce((sum, electrons) => sum + electrons, 0)
}

// Get valence electrons (outermost shell)
const getValenceElectrons = (symbol: string): number => {
  const config = electronConfigs[symbol] || [1]
  return config[config.length - 1]
}

// Determine reaction type and electron movement
const getElectronMovement = (reactants: any[], reactionResult: any) => {
  if (!reactants || reactants.length < 2) return null

  const symbol1 = reactants[0].symbol || reactants[0].id
  const symbol2 = reactants[1].symbol || reactants[1].id
  const symbol3 = reactants[2]?.symbol || reactants[2]?.id

  // Define electron movements for specific reactions
  const movements: Record<string, any> = {
    "Na+Cl": {
      type: "ionic",
      from: "Na",
      to: "Cl",
      electrons: 1,
      description: "Sodium transfers 1 electron to Chlorine",
    },
    "Ca+O": {
      type: "ionic",
      from: "Ca",
      to: "O",
      electrons: 2,
      description: "Calcium transfers 2 electrons to Oxygen",
    },
    "Mg+O": {
      type: "ionic",
      from: "Mg",
      to: "O",
      electrons: 2,
      description: "Magnesium transfers 2 electrons to Oxygen",
    },
    "H+H": {
      type: "covalent",
      shared: true,
      electrons: 2,
      description: "Hydrogen atoms share electrons to form H₂",
    },
    "H+O": {
      type: "ionic",
      from: "H",
      to: "O",
      electrons: 1,
      description: "Hydrogen transfers 1 electron to Oxygen forming OH⁻",
    },
    "H+Cl": {
      type: "covalent",
      shared: true,
      electrons: 2,
      description: "Hydrogen and Chlorine share electrons",
    },
    "C+O": {
      type: "covalent",
      shared: true,
      electrons: 4,
      description: "Carbon and Oxygen share electrons",
    },
  }

  // Try different combinations
  const key1 = `${symbol1}+${symbol2}`
  const key2 = `${symbol2}+${symbol1}`

  return (
    movements[key1] ||
    movements[key2] || {
      type: "unknown",
      description: "Complex electron interaction",
    }
  )
}

export function ReactionAnimation({ reactants, reactionResult, isAnimating }: ReactionAnimationProps) {
  const [animationPhase, setAnimationPhase] = useState<"initial" | "moving" | "final">("initial")
  const [electronMovement, setElectronMovement] = useState<any>(null)
  const [isPlaying, setIsPlaying] = useState(true)
  const [cycleCount, setCycleCount] = useState(0)

  useEffect(() => {
    if (isAnimating && reactants.length >= 2) {
      setElectronMovement(getElectronMovement(reactants, reactionResult))
      setAnimationPhase("initial")
      setIsPlaying(true)
      setCycleCount(0)
      startAnimationCycle()
    }
  }, [isAnimating, reactants, reactionResult])

  const startAnimationCycle = () => {
    if (!isPlaying) return

    // Animation sequence - continuous loop
    const runCycle = () => {
      setAnimationPhase("initial")

      setTimeout(() => {
        if (isPlaying) setAnimationPhase("moving")
      }, 1500)

      setTimeout(() => {
        if (isPlaying) setAnimationPhase("final")
      }, 4000)

      setTimeout(() => {
        if (isPlaying) {
          setCycleCount((prev) => prev + 1)
          runCycle() // Loop the animation
        }
      }, 6500)
    }

    runCycle()
  }

  const toggleAnimation = () => {
    setIsPlaying(!isPlaying)
    if (!isPlaying) {
      startAnimationCycle()
    }
  }

  if (!isAnimating || reactants.length < 2) {
    return null
  }

  const atom1Symbol = reactants[0].symbol || reactants[0].id
  const atom2Symbol = reactants[1].symbol || reactants[1].id
  const atom3Symbol = reactants[2]?.symbol || reactants[2]?.id

  const atom1Electrons = getTotalElectrons(atom1Symbol)
  const atom2Electrons = getTotalElectrons(atom2Symbol)
  const atom3Electrons = atom3Symbol ? getTotalElectrons(atom3Symbol) : 0

  // Calculate final electron counts after reaction
  const getFinalElectrons = (symbol: string, isFrom: boolean, isTo: boolean, electronsTransferred: number) => {
    const initial = getTotalElectrons(symbol)
    if (isFrom) return initial - electronsTransferred
    if (isTo) return initial + electronsTransferred
    return initial
  }

  const finalAtom1Electrons =
    electronMovement?.from === atom1Symbol
      ? getFinalElectrons(atom1Symbol, true, false, electronMovement.electrons || 1)
      : electronMovement?.to === atom1Symbol
        ? getFinalElectrons(atom1Symbol, false, true, electronMovement.electrons || 1)
        : atom1Electrons

  const finalAtom2Electrons =
    electronMovement?.from === atom2Symbol
      ? getFinalElectrons(atom2Symbol, true, false, electronMovement.electrons || 1)
      : electronMovement?.to === atom2Symbol
        ? getFinalElectrons(atom2Symbol, false, true, electronMovement.electrons || 1)
        : atom2Electrons

  return (
    <div className="space-y-8">
      {/* Animation Controls */}
      <div className="flex items-center justify-between">
        <div className="text-center flex-1">
          <h4 className="text-2xl font-bold text-purple-700 mb-2">⚛️ Electron Movement Animation</h4>
          {electronMovement && <p className="text-lg text-gray-700 font-medium">{electronMovement.description}</p>}
        </div>
        <div className="flex items-center gap-4">
          <Button onClick={toggleAnimation} variant="outline" className="bg-white">
            {isPlaying ? <Pause className="w-4 h-4 mr-2" /> : <Play className="w-4 h-4 mr-2" />}
            {isPlaying ? "Pause" : "Play"}
          </Button>
          <div className="text-sm text-gray-600 bg-white px-3 py-1 rounded-lg border">Cycle: {cycleCount + 1}</div>
        </div>
      </div>

      {/* Large Atoms Display */}
      <div className="flex items-center justify-center gap-12">
        {/* First Atom */}
        <div className="text-center">
          <h5 className="text-xl font-bold text-gray-800 mb-4">
            {reactants[0].name} ({atom1Symbol})
          </h5>
          <div className="relative scale-125">
            <AtomVisualization
              electrons={animationPhase === "final" ? finalAtom1Electrons : atom1Electrons}
              key={`atom1-${animationPhase}-${finalAtom1Electrons}-${cycleCount}`}
            />
            {/* Enhanced Electron transfer indicator */}
            {animationPhase === "moving" && electronMovement?.from === atom1Symbol && (
              <>
                {Array.from({ length: electronMovement.electrons || 1 }).map((_, index) => (
                  <motion.div
                    key={`electron-${index}`}
                    className="absolute top-1/2 right-0 w-6 h-6 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-sm text-white font-bold shadow-lg border-2 border-white"
                    initial={{ x: 0, y: -index * 8, opacity: 1, scale: 1 }}
                    animate={{
                      x: 200,
                      y: -index * 8,
                      opacity: [1, 0.8, 0.6, 0.4, 0.2, 0],
                      scale: [1, 1.2, 1, 0.8, 0.6, 0.4],
                    }}
                    transition={{
                      duration: 2.5,
                      ease: "easeInOut",
                      delay: index * 0.3,
                    }}
                  >
                    e⁻
                  </motion.div>
                ))}
                {/* Electron trail effect */}
                <motion.div
                  className="absolute top-1/2 right-0 h-1 bg-gradient-to-r from-blue-400 to-transparent rounded-full"
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 200, opacity: [0, 0.6, 0] }}
                  transition={{ duration: 2.5, ease: "easeInOut" }}
                />
              </>
            )}
          </div>
          <div className="text-base text-gray-600 mt-4 bg-white px-4 py-2 rounded-lg border shadow-sm">
            {animationPhase === "initial" && (
              <div>
                <div className="font-semibold text-blue-600">{atom1Electrons} electrons</div>
                <div className="text-sm">Valence: {getValenceElectrons(atom1Symbol)}</div>
              </div>
            )}
            {animationPhase === "moving" && electronMovement?.from === atom1Symbol && (
              <div className="text-red-600 font-semibold animate-pulse">
                Losing {electronMovement.electrons} electron{electronMovement.electrons > 1 ? "s" : ""}...
              </div>
            )}
            {animationPhase === "final" && (
              <div>
                <div className="font-semibold text-green-600">{finalAtom1Electrons} electrons</div>
                <div className="text-sm">
                  {electronMovement?.from === atom1Symbol ? "Electron donor" : "Stable configuration"}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Arrow and Bond Type */}
        <div className="flex flex-col items-center">
          {animationPhase === "moving" ? (
            <motion.div
              animate={{ rotate: 360, scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: 2, ease: "linear" }}
              className="w-16 h-16 bg-gradient-to-r from-purple-100 to-blue-100 rounded-full flex items-center justify-center mb-4 shadow-lg border-2 border-purple-200"
            >
              <Zap className="w-8 h-8 text-purple-600" />
            </motion.div>
          ) : (
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4 shadow-lg border-2 border-gray-200">
              <ArrowRight className="w-8 h-8 text-gray-400" />
            </div>
          )}

          {electronMovement?.type === "ionic" && (
            <div className="text-center bg-white px-4 py-2 rounded-lg border shadow-sm">
              <div className="font-bold text-purple-600 text-lg">Ionic Bond</div>
              <div className="text-gray-600 text-sm">Electron Transfer</div>
              <div className="text-xs text-gray-500 mt-1">{electronMovement.electrons} e⁻ transferred</div>
            </div>
          )}

          {electronMovement?.type === "covalent" && (
            <div className="text-center bg-white px-4 py-2 rounded-lg border shadow-sm">
              <div className="font-bold text-blue-600 text-lg">Covalent Bond</div>
              <div className="text-gray-600 text-sm">Electron Sharing</div>
              <div className="text-xs text-gray-500 mt-1">{electronMovement.electrons} e⁻ shared</div>
            </div>
          )}
        </div>

        {/* Second Atom */}
        <div className="text-center">
          <h5 className="text-xl font-bold text-gray-800 mb-4">
            {reactants[1].name} ({atom2Symbol})
          </h5>
          <div className="relative scale-125">
            <AtomVisualization
              electrons={animationPhase === "final" ? finalAtom2Electrons : atom2Electrons}
              key={`atom2-${animationPhase}-${finalAtom2Electrons}-${cycleCount}`}
            />
            {/* Enhanced Electron receiving indicator */}
            {animationPhase === "moving" && electronMovement?.to === atom2Symbol && (
              <>
                {Array.from({ length: electronMovement.electrons || 1 }).map((_, index) => (
                  <motion.div
                    key={`electron-receive-${index}`}
                    className="absolute top-1/2 left-0 w-6 h-6 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center text-sm text-white font-bold shadow-lg border-2 border-white"
                    initial={{ x: -200, y: -index * 8, opacity: 0, scale: 0.4 }}
                    animate={{
                      x: 0,
                      y: -index * 8,
                      opacity: [0, 0.2, 0.4, 0.6, 0.8, 1],
                      scale: [0.4, 0.6, 0.8, 1, 1.2, 1],
                    }}
                    transition={{
                      duration: 2.5,
                      ease: "easeInOut",
                      delay: 1 + index * 0.3,
                    }}
                  >
                    e⁻
                  </motion.div>
                ))}
              </>
            )}
          </div>
          <div className="text-base text-gray-600 mt-4 bg-white px-4 py-2 rounded-lg border shadow-sm">
            {animationPhase === "initial" && (
              <div>
                <div className="font-semibold text-blue-600">{atom2Electrons} electrons</div>
                <div className="text-sm">Valence: {getValenceElectrons(atom2Symbol)}</div>
              </div>
            )}
            {animationPhase === "moving" && electronMovement?.to === atom2Symbol && (
              <div className="text-green-600 font-semibold animate-pulse">
                Gaining {electronMovement.electrons} electron{electronMovement.electrons > 1 ? "s" : ""}...
              </div>
            )}
            {animationPhase === "final" && (
              <div>
                <div className="font-semibold text-green-600">{finalAtom2Electrons} electrons</div>
                <div className="text-sm">
                  {electronMovement?.to === atom2Symbol ? "Electron acceptor" : "Stable configuration"}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Third Atom (if present) */}
        {reactants[2] && (
          <>
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center shadow-lg border-2 border-gray-200">
                <ArrowRight className="w-6 h-6 text-gray-400" />
              </div>
            </div>
            <div className="text-center">
              <h5 className="text-xl font-bold text-gray-800 mb-4">
                {reactants[2].name} ({atom3Symbol})
              </h5>
              <div className="scale-125">
                <AtomVisualization electrons={atom3Electrons} />
              </div>
              <div className="text-base text-gray-600 mt-4 bg-white px-4 py-2 rounded-lg border shadow-sm">
                <div className="font-semibold text-blue-600">{atom3Electrons} electrons</div>
                <div className="text-sm">Valence: {getValenceElectrons(atom3Symbol)}</div>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Enhanced Phase Indicator */}
      <div className="flex justify-center">
        <div className="flex items-center gap-6 bg-white px-6 py-3 rounded-xl border shadow-lg">
          <div className="flex items-center gap-2">
            <div
              className={`w-4 h-4 rounded-full transition-all duration-300 ${
                animationPhase === "initial" ? "bg-blue-500 scale-125 shadow-lg" : "bg-gray-300"
              }`}
            />
            <span className={`text-sm font-medium ${animationPhase === "initial" ? "text-blue-600" : "text-gray-500"}`}>
              Initial State
            </span>
          </div>

          <div className="flex items-center gap-2">
            <div
              className={`w-4 h-4 rounded-full transition-all duration-300 ${
                animationPhase === "moving" ? "bg-purple-500 scale-125 shadow-lg animate-pulse" : "bg-gray-300"
              }`}
            />
            <span
              className={`text-sm font-medium ${animationPhase === "moving" ? "text-purple-600" : "text-gray-500"}`}
            >
              Electron Transfer
            </span>
          </div>

          <div className="flex items-center gap-2">
            <div
              className={`w-4 h-4 rounded-full transition-all duration-300 ${
                animationPhase === "final" ? "bg-green-500 scale-125 shadow-lg" : "bg-gray-300"
              }`}
            />
            <span className={`text-sm font-medium ${animationPhase === "final" ? "text-green-600" : "text-gray-500"}`}>
              Final Product
            </span>
          </div>
        </div>
      </div>

      {/* Enhanced Information Panels */}
      {animationPhase === "initial" && (
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl border border-blue-200 shadow-lg">
          <h5 className="font-bold text-blue-800 mb-4 text-lg flex items-center gap-2">
            <span className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm">
              i
            </span>
            Initial Electron Configuration
          </h5>
          <div className="grid grid-cols-2 gap-6 text-base">
            <div className="bg-white p-4 rounded-lg border">
              <strong className="text-blue-700">{atom1Symbol}:</strong>
              <div className="mt-2">
                <div>Total: {getTotalElectrons(atom1Symbol)} electrons</div>
                <div>Valence: {getValenceElectrons(atom1Symbol)} electrons</div>
              </div>
            </div>
            <div className="bg-white p-4 rounded-lg border">
              <strong className="text-blue-700">{atom2Symbol}:</strong>
              <div className="mt-2">
                <div>Total: {getTotalElectrons(atom2Symbol)} electrons</div>
                <div>Valence: {getValenceElectrons(atom2Symbol)} electrons</div>
              </div>
            </div>
            {atom3Symbol && (
              <div className="col-span-2 bg-white p-4 rounded-lg border">
                <strong className="text-blue-700">{atom3Symbol}:</strong>
                <div className="mt-2">
                  <div>Total: {getTotalElectrons(atom3Symbol)} electrons</div>
                  <div>Valence: {getValenceElectrons(atom3Symbol)} electrons</div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {animationPhase === "moving" && (
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-xl border border-purple-200 shadow-lg">
          <h5 className="font-bold text-purple-800 mb-4 text-lg flex items-center gap-2">
            <motion.span
              className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center text-white text-sm"
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
            >
              ⚡
            </motion.span>
            Electron Transfer in Progress
          </h5>
          <div className="text-base space-y-3">
            {electronMovement?.type === "ionic" && (
              <div className="bg-white p-4 rounded-lg border">
                <div className="font-semibold text-purple-700">Ionic Bonding Process:</div>
                <div className="mt-2">
                  • {electronMovement.from} loses {electronMovement.electrons} electron
                  {electronMovement.electrons > 1 ? "s" : ""}
                </div>
                <div>
                  • {electronMovement.to} gains {electronMovement.electrons} electron
                  {electronMovement.electrons > 1 ? "s" : ""}
                </div>
                <div>• Electrostatic attraction forms ionic bond</div>
              </div>
            )}
            {electronMovement?.type === "covalent" && (
              <div className="bg-white p-4 rounded-lg border">
                <div className="font-semibold text-blue-700">Covalent Bonding Process:</div>
                <div className="mt-2">
                  • Atoms share {electronMovement.electrons} electron{electronMovement.electrons > 1 ? "s" : ""}
                </div>
                <div>• Shared electrons create molecular orbital</div>
                <div>• Both atoms achieve stable configuration</div>
              </div>
            )}
          </div>
        </div>
      )}

      {animationPhase === "final" && (
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-xl border border-green-200 shadow-lg">
          <h5 className="font-bold text-green-800 mb-4 text-lg flex items-center gap-2">
            <span className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white text-sm">
              ✓
            </span>
            Reaction Complete - Final State
          </h5>
          <div className="text-base space-y-3">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-lg border">
                ✅ <strong>{atom1Symbol}</strong> now has {finalAtom1Electrons} electrons
                <div className="text-sm text-gray-600 mt-1">
                  {electronMovement?.from === atom1Symbol
                    ? "Became positively charged ion"
                    : "Maintained stable configuration"}
                </div>
              </div>
              <div className="bg-white p-4 rounded-lg border">
                ✅ <strong>{atom2Symbol}</strong> now has {finalAtom2Electrons} electrons
                <div className="text-sm text-gray-600 mt-1">
                  {electronMovement?.to === atom2Symbol
                    ? "Became negatively charged ion"
                    : "Maintained stable configuration"}
                </div>
              </div>
            </div>
            <div className="bg-white p-4 rounded-lg border">
              {electronMovement?.type === "ionic" && (
                <div className="text-green-700 font-semibold">
                  🎉 Stable ionic compound formed through electron transfer!
                  <div className="text-sm font-normal mt-1">
                    The electrostatic attraction between oppositely charged ions creates a strong ionic bond.
                  </div>
                </div>
              )}
              {electronMovement?.type === "covalent" && (
                <div className="text-blue-700 font-semibold">
                  🎉 Stable covalent bond formed through electron sharing!
                  <div className="text-sm font-normal mt-1">
                    The shared electrons create a molecular orbital that bonds the atoms together.
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
