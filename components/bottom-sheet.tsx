"use client"

import { motion, AnimatePresence } from "framer-motion"
import { X } from "lucide-react"

interface BottomSheetProps {
  isOpen: boolean
  onClose: () => void
}

const mockData = {
  coffee: {
    name: "Flat White",
    description: "Rich espresso with velvety microfoam",
    price: "4.50€",
    image: "/flat-white-coffee-cup.jpg",
  },
  pastry: {
    name: "Almond Croissant",
    description: "Buttery pastry with almond cream",
    price: "3.50€",
    image: "/almond-croissant.png",
  },
}

export function BottomSheet({ isOpen, onClose }: BottomSheetProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
          />

          {/* Bottom Sheet */}
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{
              type: "spring",
              damping: 30,
              stiffness: 300,
              mass: 0.8,
            }}
            className="fixed bottom-0 left-0 right-0 bg-white rounded-t-3xl shadow-2xl z-50 max-w-2xl mx-auto"
          >
            {/* Handle Bar */}
            <div className="flex justify-center pt-3 pb-2">
              <div className="w-12 h-1.5 bg-gray-300 rounded-full" />
            </div>

            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-5 right-5 p-2 hover:bg-gray-100 rounded-full transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>

            {/* Content */}
            <div className="px-6 pb-8 pt-2">
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900 text-pretty">Perfect Pairing</h2>
                <p className="text-sm text-gray-600 mt-1">Save 20% with this bundle</p>
              </div>

              {/* Products Grid */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                {/* Coffee Card */}
                <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-4 border border-amber-200">
                  <div className="flex justify-center mb-3">
                    <img
                      src={mockData.coffee.image || "/placeholder.svg"}
                      alt={mockData.coffee.name}
                      className="w-20 h-20 object-cover rounded-xl"
                    />
                  </div>
                  <h3 className="font-semibold text-gray-900 text-sm mb-1">{mockData.coffee.name}</h3>
                  <p className="text-xs text-gray-600 mb-2 line-clamp-2">{mockData.coffee.description}</p>
                  <p className="text-sm font-bold text-amber-900">{mockData.coffee.price}</p>
                </div>

                {/* Pastry Card */}
                <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-4 border border-amber-200">
                  <div className="flex justify-center mb-3">
                    <img
                      src={mockData.pastry.image || "/placeholder.svg"}
                      alt={mockData.pastry.name}
                      className="w-20 h-20 object-cover rounded-xl"
                    />
                  </div>
                  <h3 className="font-semibold text-gray-900 text-sm mb-1">{mockData.pastry.name}</h3>
                  <p className="text-xs text-gray-600 mb-2 line-clamp-2">{mockData.pastry.description}</p>
                  <p className="text-sm font-bold text-amber-900">{mockData.pastry.price}</p>
                </div>
              </div>

              {/* CTA Button */}
              <button className="w-full bg-gradient-to-r from-amber-900 to-orange-900 text-white font-bold py-4 px-6 rounded-2xl shadow-lg hover:shadow-xl active:scale-[0.98] transition-all duration-200">
                Add Bundle for 8€
              </button>

              <p className="text-center text-xs text-gray-500 mt-3">Regular price: 10€ • You save 2€</p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
