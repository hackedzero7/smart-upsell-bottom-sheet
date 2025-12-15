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
            transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
          />

          {/* Bottom Sheet */}
          <motion.div
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "100%", opacity: 0 }}
            transition={{
              type: "spring",
              damping: 25,
              stiffness: 350,
              mass: 0.5,
              opacity: { duration: 0.2 },
            }}
            className="fixed bottom-0 left-0 right-0 bg-white rounded-t-3xl shadow-2xl z-50 max-w-2xl mx-auto"
          >
            {/* Handle Bar */}
            <motion.div
              className="flex justify-center pt-3 pb-2"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1, duration: 0.3 }}
            >
              <div className="w-12 h-1.5 bg-gray-300 rounded-full" />
            </motion.div>

            {/* Close Button */}
            <motion.button
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              transition={{ delay: 0.15, duration: 0.3, ease: "easeOut" }}
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              onClick={onClose}
              className="absolute top-5 right-5 p-2 hover:bg-gray-100 rounded-full transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5 text-gray-500" />
            </motion.button>

            {/* Content */}
            <div className="px-6 pb-8 pt-2">
              <motion.div
                className="mb-6"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.4 }}
              >
                <h2 className="text-2xl font-bold text-gray-900 text-pretty">Perfect Pairing</h2>
                <p className="text-sm text-gray-600 mt-1">Save 20% with this bundle</p>
              </motion.div>

              {/* Products Grid */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                {/* Coffee Card */}
                <motion.div
                  className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-4 border border-amber-200"
                  initial={{ x: -50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <motion.div
                    className="flex justify-center mb-3"
                    initial={{ scale: 0.8, rotate: -10 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: 0.4, duration: 0.5, ease: "backOut" }}
                  >
                    <img
                      src={mockData.coffee.image || "/placeholder.svg"}
                      alt={mockData.coffee.name}
                      className="w-20 h-20 object-cover rounded-xl"
                    />
                  </motion.div>
                  <h3 className="font-semibold text-gray-900 text-sm mb-1">{mockData.coffee.name}</h3>
                  <p className="text-xs text-gray-600 mb-2 line-clamp-2">{mockData.coffee.description}</p>
                  <p className="text-sm font-bold text-amber-900">{mockData.coffee.price}</p>
                </motion.div>

                {/* Pastry Card */}
                <motion.div
                  className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-4 border border-amber-200"
                  initial={{ x: 50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <motion.div
                    className="flex justify-center mb-3"
                    initial={{ scale: 0.8, rotate: 10 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: 0.4, duration: 0.5, ease: "backOut" }}
                  >
                    <img
                      src={mockData.pastry.image || "/placeholder.svg"}
                      alt={mockData.pastry.name}
                      className="w-20 h-20 object-cover rounded-xl"
                    />
                  </motion.div>
                  <h3 className="font-semibold text-gray-900 text-sm mb-1">{mockData.pastry.name}</h3>
                  <p className="text-xs text-gray-600 mb-2 line-clamp-2">{mockData.pastry.description}</p>
                  <p className="text-sm font-bold text-amber-900">{mockData.pastry.price}</p>
                </motion.div>
              </div>

              {/* CTA Button */}
              <motion.button
                className="w-full bg-gradient-to-r from-amber-900 to-orange-900 text-white font-bold py-4 px-6 rounded-2xl shadow-lg hover:shadow-xl active:scale-[0.98] transition-all duration-200"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.4, ease: "backOut" }}
                whileHover={{
                  scale: 1.02,
                  boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
                }}
                whileTap={{ scale: 0.98 }}
              >
                Add Bundle for 8€
              </motion.button>

              <motion.p
                className="text-center text-xs text-gray-500 mt-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.4 }}
              >
                Regular price: 10€ • You save 2€
              </motion.p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
