"use client"

import { useState } from "react"
import { BottomSheet } from "@/components/bottom-sheet"

export default function Home() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <main className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100 flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <button
          onClick={() => setIsOpen(true)}
          className="w-full bg-amber-900 text-white font-semibold py-4 px-6 rounded-2xl shadow-lg hover:bg-amber-800 active:scale-[0.98] transition-all duration-200"
        >
          Select Flat White
        </button>
      </div>

      <BottomSheet isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </main>
  )
}
