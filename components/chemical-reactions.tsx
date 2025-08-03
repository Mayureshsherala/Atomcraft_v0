"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Save, Plus, Zap, Beaker } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { ReactionAnimation } from "@/components/reaction-animation"

interface ChemicalReactionsProps {
  savedItems: any[]
  onSave: (item: any) => void
}

const commonReactants = [
  // Elements
  { id: "H", name: "Hydrogen", symbol: "H", type: "element" },
  { id: "O", name: "Oxygen", symbol: "O", type: "element" },
  { id: "C", name: "Carbon", symbol: "C", type: "element" },
  { id: "N", name: "Nitrogen", symbol: "N", type: "element" },
  { id: "Na", name: "Sodium", symbol: "Na", type: "element" },
  { id: "Cl", name: "Chlorine", symbol: "Cl", type: "element" },
  { id: "Ca", name: "Calcium", symbol: "Ca", type: "element" },
  { id: "Mg", name: "Magnesium", symbol: "Mg", type: "element" },
  { id: "S", name: "Sulfur", symbol: "S", type: "element" },
  { id: "P", name: "Phosphorus", symbol: "P", type: "element" },
  { id: "Zn", name: "Zinc", symbol: "Zn", type: "element" },
  { id: "Fe", name: "Iron", symbol: "Fe", type: "element" },
  { id: "Cu", name: "Copper", symbol: "Cu", type: "element" },
  { id: "Ag", name: "Silver", symbol: "Ag", type: "element" },
  { id: "K", name: "Potassium", symbol: "K", type: "element" },
  { id: "Ba", name: "Barium", symbol: "Ba", type: "element" },
  { id: "Hg", name: "Mercury", symbol: "Hg", type: "element" },
  { id: "Pb", name: "Lead", symbol: "Pb", type: "element" },
  { id: "Mn", name: "Manganese", symbol: "Mn", type: "element" },
  { id: "I", name: "Iodine", symbol: "I", type: "element" },
  { id: "Cd", name: "Cadmium", symbol: "Cd", type: "element" },
  { id: "Cr", name: "Chromium", symbol: "Cr", type: "element" },

  // Common Molecules and Compounds
  { id: "H2", name: "Hydrogen Gas", formula: "H₂", type: "molecule" },
  { id: "O2", name: "Oxygen Gas", formula: "O₂", type: "molecule" },
  { id: "N2", name: "Nitrogen Gas", formula: "N₂", type: "molecule" },
  { id: "Cl2", name: "Chlorine Gas", formula: "Cl₂", type: "molecule" },
  { id: "H2O", name: "Water", formula: "H₂O", type: "molecule" },
  { id: "CO2", name: "Carbon Dioxide", formula: "CO₂", type: "molecule" },
  { id: "NH3", name: "Ammonia", formula: "NH₃", type: "molecule" },
  { id: "HCl", name: "Hydrochloric Acid", formula: "HCl", type: "molecule" },
  { id: "H2SO4", name: "Sulfuric Acid", formula: "H₂SO₄", type: "molecule" },
  { id: "HNO3", name: "Nitric Acid", formula: "HNO₃", type: "molecule" },
  { id: "NaOH", name: "Sodium Hydroxide", formula: "NaOH", type: "molecule" },
  { id: "KOH", name: "Potassium Hydroxide", formula: "KOH", type: "molecule" },
  { id: "Ca(OH)2", name: "Calcium Hydroxide", formula: "Ca(OH)₂", type: "molecule" },
  { id: "CaO", name: "Calcium Oxide", formula: "CaO", type: "molecule" },
  { id: "CaCO3", name: "Calcium Carbonate", formula: "CaCO₃", type: "molecule" },
  { id: "Na2CO3", name: "Sodium Carbonate", formula: "Na₂CO₃", type: "molecule" },
  { id: "NaCl", name: "Sodium Chloride", formula: "NaCl", type: "molecule" },
  { id: "CuSO4", name: "Copper Sulfate", formula: "CuSO₄", type: "molecule" },
  { id: "ZnSO4", name: "Zinc Sulfate", formula: "ZnSO₄", type: "molecule" },
  { id: "FeSO4", name: "Iron Sulfate", formula: "FeSO₄", type: "molecule" },
  { id: "AgNO3", name: "Silver Nitrate", formula: "AgNO₃", type: "molecule" },
  { id: "Cu(NO3)2", name: "Copper Nitrate", formula: "Cu(NO₃)₂", type: "molecule" },
  { id: "BaCl2", name: "Barium Chloride", formula: "BaCl₂", type: "molecule" },
  { id: "Na2SO4", name: "Sodium Sulfate", formula: "Na₂SO₄", type: "molecule" },
  { id: "BaSO4", name: "Barium Sulfate", formula: "BaSO₄", type: "molecule" },
  { id: "AgCl", name: "Silver Chloride", formula: "AgCl", type: "molecule" },
  { id: "KI", name: "Potassium Iodide", formula: "KI", type: "molecule" },
  { id: "KCl", name: "Potassium Chloride", formula: "KCl", type: "molecule" },
  { id: "H2O2", name: "Hydrogen Peroxide", formula: "H₂O₂", type: "molecule" },
  { id: "KClO3", name: "Potassium Chlorate", formula: "KClO₃", type: "molecule" },
  { id: "HgO", name: "Mercury Oxide", formula: "HgO", type: "molecule" },
  { id: "Pb(NO3)2", name: "Lead Nitrate", formula: "Pb(NO₃)₂", type: "molecule" },
  { id: "PbO", name: "Lead Oxide", formula: "PbO", type: "molecule" },
  { id: "NO2", name: "Nitrogen Dioxide", formula: "NO₂", type: "molecule" },
  { id: "CuO", name: "Copper Oxide", formula: "CuO", type: "molecule" },
  { id: "MnO2", name: "Manganese Dioxide", formula: "MnO₂", type: "molecule" },
  { id: "ZnCl2", name: "Zinc Chloride", formula: "ZnCl₂", type: "molecule" },
  { id: "MgCl2", name: "Magnesium Chloride", formula: "MgCl₂", type: "molecule" },
  { id: "FeCl3", name: "Iron Chloride", formula: "FeCl₃", type: "molecule" },
  { id: "FeCl2", name: "Iron Chloride", formula: "FeCl₂", type: "molecule" },
  { id: "H2S", name: "Hydrogen Sulfide", formula: "H₂S", type: "molecule" },
  { id: "MnCl2", name: "Manganese Chloride", formula: "MnCl₂", type: "molecule" },
  { id: "CH4", name: "Methane", formula: "CH₄", type: "molecule" },
  { id: "C3H8", name: "Propane", formula: "C₃H₈", type: "molecule" },
  { id: "C2H6", name: "Ethane", formula: "C₂H₆", type: "molecule" },
  { id: "K2SO4", name: "Potassium Sulfate", formula: "K₂SO₄", type: "molecule" },
  { id: "NH4OH", name: "Ammonium Hydroxide", formula: "NH₄OH", type: "molecule" },
  { id: "NH4NO3", name: "Ammonium Nitrate", formula: "NH₄NO₃", type: "molecule" },
  { id: "NH4Cl", name: "Ammonium Chloride", formula: "NH₄Cl", type: "molecule" },
  { id: "Na2S", name: "Sodium Sulfide", formula: "Na₂S", type: "molecule" },
  { id: "CdCl2", name: "Cadmium Chloride", formula: "CdCl₂", type: "molecule" },
  { id: "CdS", name: "Cadmium Sulfide", formula: "CdS", type: "molecule" },
  { id: "K2CrO4", name: "Potassium Chromate", formula: "K₂CrO₄", type: "molecule" },
  { id: "Ba(NO3)2", name: "Barium Nitrate", formula: "Ba(NO₃)₂", type: "molecule" },
  { id: "BaCrO4", name: "Barium Chromate", formula: "BaCrO₄", type: "molecule" },
  { id: "KNO3", name: "Potassium Nitrate", formula: "KNO₃", type: "molecule" },
  { id: "CaCl2", name: "Calcium Chloride", formula: "CaCl₂", type: "molecule" },
  { id: "NaNO3", name: "Sodium Nitrate", formula: "NaNO₃", type: "molecule" },
  { id: "NH4NO3", name: "Ammonium Nitrate", formula: "NH₄NO₃", type: "molecule" },
]

// Comprehensive chemistry reaction database based on the provided educational reactions
const reactionDatabase: Record<string, any> = {
  // 1. Combination (Synthesis) Reactions
  "H2+Cl2": {
    equation: "H₂ + Cl₂ → 2HCl",
    product: "Hydrogen Chloride (HCl)",
    byproduct: null,
    type: "Combination",
    energy: "Exothermic",
    description: "Hydrogen gas combines with chlorine gas to form hydrogen chloride gas",
    labNote: "Produces acidic gas - handle with care",
  },
  "Mg+O2": {
    equation: "2Mg + O₂ → 2MgO",
    product: "Magnesium Oxide (MgO)",
    byproduct: null,
    type: "Combination",
    energy: "Exothermic",
    description: "Magnesium burns in oxygen with bright white light to form magnesium oxide",
    labNote: "Brilliant white flame - do not look directly",
  },
  "C+O2": {
    equation: "C + O₂ → CO₂",
    product: "Carbon Dioxide (CO₂)",
    byproduct: null,
    type: "Combination",
    energy: "Exothermic",
    description: "Carbon burns in oxygen to produce carbon dioxide gas",
    labNote: "Complete combustion with sufficient oxygen",
  },
  "CaO+H2O": {
    equation: "CaO + H₂O → Ca(OH)₂",
    product: "Calcium Hydroxide (Ca(OH)₂)",
    byproduct: null,
    type: "Combination",
    energy: "Exothermic",
    description: "Quicklime reacts with water to form slaked lime, releasing heat",
    labNote: "Highly exothermic - water may boil",
  },
  "N2+H2": {
    equation: "N₂ + 3H₂ ⇌ 2NH₃",
    product: "Ammonia (NH₃)",
    byproduct: null,
    type: "Combination",
    energy: "Exothermic",
    description: "Haber process: nitrogen and hydrogen form ammonia with iron catalyst",
    labNote: "Requires high pressure and temperature with Fe catalyst",
  },

  // 2. Decomposition Reactions
  H2O2: {
    equation: "2H₂O₂ → 2H₂O + O₂",
    product: "Water (H₂O)",
    byproduct: "Oxygen Gas (O₂)",
    type: "Decomposition",
    energy: "Exothermic",
    description: "Hydrogen peroxide decomposes to water and oxygen with MnO₂ catalyst",
    labNote: "MnO₂ acts as catalyst - speeds up reaction",
  },
  KClO3: {
    equation: "2KClO₃ → 2KCl + 3O₂",
    product: "Potassium Chloride (KCl)",
    byproduct: "Oxygen Gas (O₂)",
    type: "Decomposition",
    energy: "Endothermic",
    description: "Potassium chlorate decomposes on heating to produce oxygen gas",
    labNote: "Common lab method for oxygen preparation with MnO₂ catalyst",
  },
  CaCO3: {
    equation: "CaCO₃ → CaO + CO₂",
    product: "Calcium Oxide (CaO)",
    byproduct: "Carbon Dioxide (CO₂)",
    type: "Decomposition",
    energy: "Endothermic",
    description: "Limestone decomposes on strong heating to form quicklime and CO₂",
    labNote: "Industrial process for lime production",
  },
  HgO: {
    equation: "2HgO → 2Hg + O₂",
    product: "Mercury (Hg)",
    byproduct: "Oxygen Gas (O₂)",
    type: "Decomposition",
    energy: "Endothermic",
    description: "Mercury oxide decomposes on heating to form mercury and oxygen",
    labNote: "Historic method used by Priestley to discover oxygen",
  },
  "Pb(NO3)2": {
    equation: "2Pb(NO₃)₂ → 2PbO + 4NO₂ + O₂",
    product: "Lead Oxide (PbO)",
    byproduct: "Nitrogen Dioxide (NO₂)",
    type: "Decomposition",
    energy: "Endothermic",
    description: "Lead nitrate decomposes on heating to form lead oxide, nitrogen dioxide and oxygen",
    labNote: "Brown NO₂ gas evolved - toxic, handle with care",
  },

  // 3. Single Displacement Reactions
  "Zn+CuSO4": {
    equation: "Zn + CuSO₄ → ZnSO₄ + Cu",
    product: "Zinc Sulfate (ZnSO₄)",
    byproduct: "Copper Metal (Cu)",
    type: "Single Displacement",
    energy: "Exothermic",
    description: "Zinc displaces copper from copper sulfate solution",
    labNote: "Blue solution turns colorless, copper deposits",
  },
  "Fe+CuSO4": {
    equation: "Fe + CuSO₄ → FeSO₄ + Cu",
    product: "Iron Sulfate (FeSO₄)",
    byproduct: "Copper Metal (Cu)",
    type: "Single Displacement",
    energy: "Exothermic",
    description: "Iron displaces copper from copper sulfate solution",
    labNote: "Iron nail gets coated with copper",
  },
  "Mg+HCl": {
    equation: "Mg + 2HCl → MgCl₂ + H₂",
    product: "Magnesium Chloride (MgCl₂)",
    byproduct: "Hydrogen Gas (H₂)",
    type: "Single Displacement",
    energy: "Exothermic",
    description: "Magnesium reacts with hydrochloric acid to produce hydrogen gas",
    labNote: "Vigorous reaction with gas evolution",
  },
  "Cl2+KI": {
    equation: "Cl₂ + 2KI → 2KCl + I₂",
    product: "Potassium Chloride (KCl)",
    byproduct: "Iodine (I₂)",
    type: "Single Displacement",
    energy: "Exothermic",
    description: "Chlorine displaces iodine from potassium iodide solution",
    labNote: "Solution turns brown due to iodine formation",
  },
  "Cu+AgNO3": {
    equation: "Cu + 2AgNO₃ → Cu(NO₃)₂ + 2Ag",
    product: "Copper Nitrate (Cu(NO₃)₂)",
    byproduct: "Silver Metal (Ag)",
    type: "Single Displacement",
    energy: "Exothermic",
    description: "Copper displaces silver from silver nitrate solution",
    labNote: "Silver crystals form on copper surface",
  },

  // 4. Double Displacement Reactions
  "NaOH+HCl": {
    equation: "NaOH + HCl → NaCl + H₂O",
    product: "Sodium Chloride (NaCl)",
    byproduct: "Water (H₂O)",
    type: "Neutralization",
    energy: "Exothermic",
    description: "Acid-base neutralization forming salt and water",
    labNote: "Classic neutralization reaction",
  },
  "BaCl2+Na2SO4": {
    equation: "BaCl₂ + Na₂SO₄ → BaSO₄↓ + 2NaCl",
    product: "Barium Sulfate (BaSO₄)",
    byproduct: "Sodium Chloride (NaCl)",
    type: "Precipitation",
    energy: "Exothermic",
    description: "Forms white precipitate of barium sulfate",
    labNote: "White precipitate indicates sulfate ions",
  },
  "AgNO3+NaCl": {
    equation: "AgNO₃ + NaCl → AgCl↓ + NaNO₃",
    product: "Silver Chloride (AgCl)",
    byproduct: "Sodium Nitrate (NaNO₃)",
    type: "Precipitation",
    energy: "Exothermic",
    description: "Forms white precipitate of silver chloride",
    labNote: "Test for chloride ions - white precipitate",
  },
  "Na2CO3+CaCl2": {
    equation: "Na₂CO₃ + CaCl₂ → CaCO₃↓ + 2NaCl",
    product: "Calcium Carbonate (CaCO₃)",
    byproduct: "Sodium Chloride (NaCl)",
    type: "Precipitation",
    energy: "Exothermic",
    description: "Forms white precipitate of calcium carbonate",
    labNote: "Test for carbonate ions",
  },
  "K2CrO4+Ba(NO3)2": {
    equation: "K₂CrO₄ + Ba(NO₃)₂ → BaCrO₄↓ + 2KNO₃",
    product: "Barium Chromate (BaCrO₄)",
    byproduct: "Potassium Nitrate (KNO₃)",
    type: "Precipitation",
    energy: "Exothermic",
    description: "Forms yellow precipitate of barium chromate",
    labNote: "Characteristic yellow precipitate",
  },

  // 5. Redox Reactions
  "CuO+H2": {
    equation: "CuO + H₂ → Cu + H₂O",
    product: "Copper Metal (Cu)",
    byproduct: "Water (H₂O)",
    type: "Reduction",
    energy: "Endothermic",
    description: "Hydrogen reduces copper oxide to copper metal",
    labNote: "Black powder turns reddish-brown",
  },
  "Zn+HCl": {
    equation: "Zn + 2HCl → ZnCl₂ + H₂",
    product: "Zinc Chloride (ZnCl₂)",
    byproduct: "Hydrogen Gas (H₂)",
    type: "Redox",
    energy: "Exothermic",
    description: "Zinc is oxidized while hydrogen is reduced",
    labNote: "Common lab preparation of hydrogen gas",
  },
  "FeCl3+H2S": {
    equation: "2FeCl₃ + H₂S → 2FeCl₂ + 2HCl + S",
    product: "Iron Chloride (FeCl₂)",
    byproduct: "Sulfur (S)",
    type: "Redox",
    energy: "Exothermic",
    description: "Iron(III) chloride is reduced by hydrogen sulfide",
    labNote: "Yellow sulfur precipitate forms",
  },
  "MnO2+HCl": {
    equation: "MnO₂ + 4HCl → MnCl₂ + Cl₂ + 2H₂O",
    product: "Manganese Chloride (MnCl₂)",
    byproduct: "Chlorine Gas (Cl₂)",
    type: "Redox",
    energy: "Exothermic",
    description: "Lab preparation of chlorine gas using manganese dioxide",
    labNote: "Produces greenish-yellow chlorine gas",
  },

  // 6. Combustion Reactions
  "CH4+O2": {
    equation: "CH₄ + 2O₂ → CO₂ + 2H₂O",
    product: "Carbon Dioxide (CO₂)",
    byproduct: "Water (H₂O)",
    type: "Combustion",
    energy: "Exothermic",
    description: "Methane burns in oxygen producing carbon dioxide and water",
    labNote: "Complete combustion of natural gas",
  },
  "C3H8+O2": {
    equation: "C₃H₈ + 5O₂ → 3CO₂ + 4H₂O",
    product: "Carbon Dioxide (CO₂)",
    byproduct: "Water (H₂O)",
    type: "Combustion",
    energy: "Exothermic",
    description: "Propane burns completely in oxygen",
    labNote: "Common fuel gas combustion",
  },
  "C2H6+O2": {
    equation: "C₂H₆ + 3.5O₂ → 2CO₂ + 3H₂O",
    product: "Carbon Dioxide (CO₂)",
    byproduct: "Water (H₂O)",
    type: "Combustion",
    energy: "Exothermic",
    description: "Ethane undergoes complete combustion",
    labNote: "Hydrocarbon combustion pattern",
  },
  "H2+O2": {
    equation: "2H₂ + O₂ → 2H₂O",
    product: "Water (H₂O)",
    byproduct: null,
    type: "Combustion",
    energy: "Exothermic",
    description: "Hydrogen burns in oxygen to form water",
    labNote: "Clean fuel - only water produced",
  },

  // 7. Acid-Base Reactions
  "H2SO4+KOH": {
    equation: "H₂SO₄ + 2KOH → K₂SO₄ + 2H₂O",
    product: "Potassium Sulfate (K₂SO₄)",
    byproduct: "Water (H₂O)",
    type: "Neutralization",
    energy: "Exothermic",
    description: "Sulfuric acid neutralized by potassium hydroxide",
    labNote: "Diprotic acid requires 2 moles of base",
  },
  "HNO3+NH4OH": {
    equation: "HNO₃ + NH₄OH → NH₄NO₃ + H₂O",
    product: "Ammonium Nitrate (NH₄NO₃)",
    byproduct: "Water (H₂O)",
    type: "Neutralization",
    energy: "Exothermic",
    description: "Nitric acid reacts with ammonium hydroxide",
    labNote: "Forms important fertilizer compound",
  },

  // 8. Common Laboratory Reactions
  "Na2CO3+HCl": {
    equation: "Na₂CO₃ + 2HCl → 2NaCl + CO₂ + H₂O",
    product: "Sodium Chloride (NaCl)",
    byproduct: "Carbon Dioxide (CO₂)",
    type: "Acid-Carbonate",
    energy: "Exothermic",
    description: "Carbonate reacts with acid producing CO₂ gas",
    labNote: "Effervescence indicates carbonate presence",
  },
  "Zn+H2SO4": {
    equation: "Zn + H₂SO₄ → ZnSO₄ + H₂",
    product: "Zinc Sulfate (ZnSO₄)",
    byproduct: "Hydrogen Gas (H₂)",
    type: "Single Displacement",
    energy: "Exothermic",
    description: "Zinc reacts with sulfuric acid to produce hydrogen",
    labNote: "Alternative method for hydrogen preparation",
  },
  "Ca(OH)2+CO2": {
    equation: "Ca(OH)₂ + CO₂ → CaCO₃↓ + H₂O",
    product: "Calcium Carbonate (CaCO₃)",
    byproduct: "Water (H₂O)",
    type: "Precipitation",
    energy: "Exothermic",
    description: "Limewater test for carbon dioxide - turns milky",
    labNote: "Standard test for CO₂ gas",
  },
  "AgNO3+NH4Cl": {
    equation: "AgNO₃ + NH₄Cl → AgCl↓ + NH₄NO₃",
    product: "Silver Chloride (AgCl)",
    byproduct: "Ammonium Nitrate (NH₄NO₃)",
    type: "Precipitation",
    energy: "Exothermic",
    description: "Forms white precipitate of silver chloride",
    labNote: "Qualitative test for chloride ions",
  },
  "Na2S+CdCl2": {
    equation: "Na₂S + CdCl₂ → CdS↓ + 2NaCl",
    product: "Cadmium Sulfide (CdS)",
    byproduct: "Sodium Chloride (NaCl)",
    type: "Precipitation",
    energy: "Exothermic",
    description: "Forms yellow precipitate of cadmium sulfide",
    labNote: "Characteristic yellow precipitate",
  },

  // Additional single element combinations for better coverage
  "H+Cl": {
    equation: "H + Cl → HCl",
    product: "Hydrogen Chloride (HCl)",
    byproduct: null,
    type: "Combination",
    energy: "Exothermic",
    description: "Hydrogen and chlorine atoms combine to form hydrogen chloride",
    labNote: "Atomic combination forming covalent bond",
  },
  "Na+Cl": {
    equation: "Na + Cl → NaCl",
    product: "Sodium Chloride (NaCl)",
    byproduct: null,
    type: "Combination",
    energy: "Exothermic",
    description: "Sodium and chlorine form ionic compound sodium chloride",
    labNote: "Classic example of ionic bonding",
  },
  "Ca+O": {
    equation: "Ca + O → CaO",
    product: "Calcium Oxide (CaO)",
    byproduct: null,
    type: "Combination",
    energy: "Exothermic",
    description: "Calcium and oxygen form calcium oxide through ionic bonding",
    labNote: "Metal oxide formation",
  },
  "Mg+O": {
    equation: "Mg + O → MgO",
    product: "Magnesium Oxide (MgO)",
    byproduct: null,
    type: "Combination",
    energy: "Exothermic",
    description: "Magnesium and oxygen form magnesium oxide",
    labNote: "Bright white light emission during reaction",
  },
  "H+O": {
    equation: "2H + O → H₂O",
    product: "Water (H₂O)",
    byproduct: null,
    type: "Combination",
    energy: "Exothermic",
    description: "Hydrogen and oxygen atoms combine to form water",
    labNote: "Formation of most important compound",
  },
}

export function ChemicalReactions({ savedItems, onSave }: ChemicalReactionsProps) {
  const [reactant1, setReactant1] = useState("")
  const [reactant2, setReactant2] = useState("")
  const [reactant3, setReactant3] = useState("")
  const [useThreeReactants, setUseThreeReactants] = useState(false)
  const [showReaction, setShowReaction] = useState(false)
  const [reactionResult, setReactionResult] = useState<any>(null)
  const [isAnimating, setIsAnimating] = useState(false)
  const [currentReactants, setCurrentReactants] = useState<any[]>([])

  // Combine predefined elements with user-saved items
  const allReactants = [
    ...commonReactants,
    ...savedItems.map((item) => ({
      id: `saved-${item.id}`,
      name: item.name,
      symbol: item.element?.symbol || item.formula,
      type: item.type,
      savedItem: true,
    })),
  ]

  const simulateReaction = () => {
    if (!reactant1 || !reactant2 || (useThreeReactants && !reactant3)) return

    const item1 = allReactants.find((item) => item.id === reactant1)
    const item2 = allReactants.find((item) => item.id === reactant2)
    const item3 = useThreeReactants ? allReactants.find((item) => item.id === reactant3) : null

    if (!item1 || !item2 || (useThreeReactants && !item3)) return

    // Set current reactants for animation
    const reactantsForAnimation = useThreeReactants && item3 ? [item1, item2, item3] : [item1, item2]
    setCurrentReactants(reactantsForAnimation)

    // Start animation - keep it running
    setIsAnimating(true)
    setShowReaction(false)
    setReactionResult(null)

    // Create reaction key for lookup
    const key1 = item1.symbol || item1.id.replace("saved-", "")
    const key2 = item2.symbol || item2.id.replace("saved-", "")
    const key3 = item3 ? item3.symbol || item3.id.replace("saved-", "") : ""

    let reactionKey = ""
    let reaction = null

    if (useThreeReactants && item3) {
      // Try all permutations for 3 reactants
      const keys = [key1, key2, key3].sort()
      reactionKey = keys.join("+")
      reaction =
        reactionDatabase[reactionKey] ||
        reactionDatabase[`${key1}+${key2}+${key3}`] ||
        reactionDatabase[`${key1}+${key3}+${key2}`] ||
        reactionDatabase[`${key2}+${key1}+${key3}`] ||
        reactionDatabase[`${key2}+${key3}+${key1}`] ||
        reactionDatabase[`${key3}+${key1}+${key2}`] ||
        reactionDatabase[`${key3}+${key2}+${key1}`]
    } else {
      // Two reactants - try both combinations and single reactant decomposition
      reactionKey = `${key1}+${key2}`
      const reverseKey = `${key2}+${key1}`
      reaction =
        reactionDatabase[reactionKey] ||
        reactionDatabase[reverseKey] ||
        reactionDatabase[key1] ||
        reactionDatabase[key2]
    }

    // If no specific reaction found, create a generic one
    if (!reaction) {
      const reactantNames = reactantsForAnimation.map((r) => r.name)

      reaction = {
        equation: `${reactantNames.join(" + ")} → Unknown Product`,
        product: "Unknown Compound",
        byproduct: null,
        type: "Unknown",
        energy: Math.random() > 0.5 ? "Exothermic" : "Endothermic",
        description:
          "This reaction needs further study to determine the products. The reactants may not readily combine under normal conditions.",
        labNote: "Experimental conditions may be required",
      }
    }

    // Set reaction result immediately for animation
    const fullReactionResult = {
      reactants: reactantsForAnimation,
      ...reaction,
    }
    setReactionResult(fullReactionResult)

    // Show results panel after a short delay, but keep animation running
    setTimeout(() => {
      setShowReaction(true)
    }, 3000)
  }

  const saveProduct = () => {
    if (!reactionResult) return

    onSave({
      type: "product",
      name: reactionResult.product,
      formula: reactionResult.product.match(/$$(.*?)$$/)?.[1] || reactionResult.product,
      reactionType: reactionResult.type,
      energy: reactionResult.energy,
      sourceReaction: reactionResult.equation,
      createdAt: new Date().toISOString(),
    })

    alert("Product saved to Gallery!")
  }

  const saveByproduct = () => {
    if (!reactionResult || !reactionResult.byproduct) return

    onSave({
      type: "byproduct",
      name: reactionResult.byproduct,
      formula: reactionResult.byproduct.match(/$$(.*?)$$/)?.[1] || reactionResult.byproduct,
      reactionType: reactionResult.type,
      energy: reactionResult.energy,
      sourceReaction: reactionResult.equation,
      createdAt: new Date().toISOString(),
    })

    alert("Byproduct saved to Gallery!")
  }

  const saveReaction = () => {
    if (!reactionResult) return

    onSave({
      type: "reaction",
      name: `${reactionResult.reactants.map((r: any) => r.name).join(" + ")}`,
      equation: reactionResult.equation,
      product: reactionResult.product,
      byproduct: reactionResult.byproduct,
      reactionType: reactionResult.type,
      energy: reactionResult.energy,
      reactants: reactionResult.reactants,
      createdAt: new Date().toISOString(),
    })

    alert("Reaction saved to Gallery!")
  }

  const reset = () => {
    setReactant1("")
    setReactant2("")
    setReactant3("")
    setShowReaction(false)
    setReactionResult(null)
    setIsAnimating(false)
    setCurrentReactants([])
  }

  const renderReactantSelect = (
    value: string,
    onChange: (value: string) => void,
    placeholder: string,
    exclude: string[] = [],
  ) => (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger>
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        <div className="px-2 py-1 text-xs font-medium text-gray-500 uppercase tracking-wide">Common Elements</div>
        {commonReactants
          .filter((item) => item.type === "element" && !exclude.includes(item.id))
          .map((item) => (
            <SelectItem key={item.id} value={item.id}>
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="text-xs">
                  Element
                </Badge>
                {item.name} ({item.symbol})
              </div>
            </SelectItem>
          ))}
        <div className="px-2 py-1 text-xs font-medium text-gray-500 uppercase tracking-wide mt-2">Common Molecules</div>
        {commonReactants
          .filter((item) => item.type === "molecule" && !exclude.includes(item.id))
          .map((item) => (
            <SelectItem key={item.id} value={item.id}>
              <div className="flex items-center gap-2">
                <Badge variant="secondary" className="text-xs">
                  Molecule
                </Badge>
                {item.name} ({item.formula})
              </div>
            </SelectItem>
          ))}
        {savedItems.length > 0 && (
          <>
            <div className="px-2 py-1 text-xs font-medium text-gray-500 uppercase tracking-wide mt-2">
              Your Saved Items
            </div>
            {savedItems
              .filter((item) => !exclude.includes(`saved-${item.id}`))
              .map((item) => (
                <SelectItem key={`saved-${item.id}`} value={`saved-${item.id}`}>
                  <div className="flex items-center gap-2">
                    <Badge variant="default" className="text-xs bg-green-100 text-green-800">
                      Saved
                    </Badge>
                    {item.name} {item.formula && `(${item.formula})`}
                  </div>
                </SelectItem>
              ))}
          </>
        )}
      </SelectContent>
    </Select>
  )

  return (
    <div className="space-y-8">
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Select Atoms to React */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-6">Select Reactants</h3>

          <div className="space-y-6">
            {/* Toggle for 2 or 3 reactants */}
            <div className="flex items-center gap-4">
              <Button
                onClick={() => setUseThreeReactants(false)}
                variant={!useThreeReactants ? "default" : "outline"}
                size="sm"
              >
                2 Reactants
              </Button>
              <Button
                onClick={() => setUseThreeReactants(true)}
                variant={useThreeReactants ? "default" : "outline"}
                size="sm"
              >
                3 Reactants
              </Button>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">First Reactant</label>
              {renderReactantSelect(reactant1, setReactant1, "Select first reactant...")}
            </div>

            <div className="flex justify-center">
              <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                <Plus className="w-4 h-4 text-gray-600" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Second Reactant</label>
              {renderReactantSelect(reactant2, setReactant2, "Select second reactant...", [reactant1])}
            </div>

            {useThreeReactants && (
              <>
                <div className="flex justify-center">
                  <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                    <Plus className="w-4 h-4 text-gray-600" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Third Reactant</label>
                  {renderReactantSelect(reactant3, setReactant3, "Select third reactant...", [reactant1, reactant2])}
                </div>
              </>
            )}

            <div className="space-y-2">
              <Button
                onClick={simulateReaction}
                disabled={!reactant1 || !reactant2 || (useThreeReactants && !reactant3)}
                className="w-full bg-purple-500 hover:bg-purple-600"
              >
                <Zap className="w-4 h-4 mr-2" />
                Start Reaction
              </Button>

              <Button onClick={reset} variant="outline" className="w-full bg-transparent">
                Reset
              </Button>
            </div>
          </div>
        </Card>

        {/* Reaction Result */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-6">Reaction Result</h3>

          <div className="h-80 bg-gray-50 rounded-lg flex items-center justify-center relative overflow-hidden">
            <AnimatePresence mode="wait">
              {!reactionResult ? (
                <motion.div key="placeholder" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4 mx-auto">
                    <ArrowRight className="w-8 h-8 text-gray-400" />
                  </div>
                  <p className="text-gray-500">Select reactants to see their reaction</p>
                </motion.div>
              ) : showReaction ? (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="w-full space-y-4 p-4"
                >
                  {/* Reaction Equation */}
                  <div className="text-center">
                    <div className="text-lg font-mono font-bold mb-2 p-3 bg-blue-50 rounded-lg border">
                      {reactionResult.equation}
                    </div>
                  </div>

                  {/* Reaction Details */}
                  <div className="space-y-3">
                    <div>
                      <span className="font-medium text-gray-700">Main Product:</span>
                      <div className="flex items-center justify-between mt-1">
                        <p className="text-blue-600 font-medium">{reactionResult.product}</p>
                        <Button onClick={saveProduct} size="sm" variant="outline" className="bg-transparent">
                          <Save className="w-3 h-3 mr-1" />
                          Save
                        </Button>
                      </div>
                    </div>

                    {reactionResult.byproduct && (
                      <div>
                        <span className="font-medium text-gray-700">Byproduct:</span>
                        <div className="flex items-center justify-between mt-1">
                          <p className="text-green-600 font-medium">{reactionResult.byproduct}</p>
                          <Button onClick={saveByproduct} size="sm" variant="outline" className="bg-transparent">
                            <Save className="w-3 h-3 mr-1" />
                            Save
                          </Button>
                        </div>
                      </div>
                    )}

                    <div className="flex items-center gap-4">
                      <div>
                        <span className="font-medium text-gray-700">Type:</span>
                        <Badge variant="outline" className="ml-2">
                          {reactionResult.type}
                        </Badge>
                      </div>
                      <div>
                        <span className="font-medium text-gray-700">Energy:</span>
                        <Badge
                          variant={reactionResult.energy === "Exothermic" ? "destructive" : "secondary"}
                          className="ml-2"
                        >
                          {reactionResult.energy}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                    <p className="text-sm text-green-800">{reactionResult.description}</p>
                  </div>

                  {/* Lab Note */}
                  {reactionResult.labNote && (
                    <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                      <p className="text-sm text-yellow-800">
                        <strong>Lab Note:</strong> {reactionResult.labNote}
                      </p>
                    </div>
                  )}

                  {/* Save Buttons */}
                  <div className="flex justify-center gap-2 pt-2">
                    <Button onClick={saveReaction} variant="outline" className="flex items-center gap-2 bg-transparent">
                      <Beaker className="w-4 h-4" />
                      Save Reaction
                    </Button>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="animating"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center"
                >
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                    className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-4 mx-auto"
                  >
                    <Zap className="w-8 h-8 text-purple-600" />
                  </motion.div>
                  <p className="text-lg font-medium text-gray-900">Reaction Starting...</p>
                  <p className="text-gray-600 text-sm">Watch the electron movement below!</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Card>
      </div>

      {/* Electron Movement Animation - Continuous Loop */}
      {isAnimating && reactionResult && currentReactants.length >= 2 && (
        <Card className="p-8 bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50 border-purple-200 shadow-xl">
          <ReactionAnimation reactants={currentReactants} reactionResult={reactionResult} isAnimating={isAnimating} />
        </Card>
      )}
    </div>
  )
}
