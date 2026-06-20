import { motion } from 'framer-motion'
import { Receipt, Calculator } from 'lucide-react'

export default function Header() {
  return (
    <header className="glass sticky top-0 z-50 border-b border-gray-100 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3"
          >
            <div className="gradient-primary p-2 rounded-xl shadow-lg shadow-primary/20">
              <Receipt className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-text tracking-tight">
                Freelancer GST & Invoice Studio
              </h1>
              <p className="text-xs text-text-secondary hidden sm:block">
                Generate professional GST invoices in seconds.
              </p>
            </div>
          </motion.div>

          <motion.a
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            href="https://digitalheroesco.com"
            target="_blank"
            rel="noopener noreferrer"
            className="gradient-warm text-white px-4 py-2 rounded-xl text-sm font-semibold shadow-lg shadow-orange-200 hover:shadow-xl hover:shadow-orange-300 transition-all duration-300 hover:scale-105 active:scale-95 flex items-center gap-2"
          >
            <Calculator className="w-4 h-4" />
            Built for Digital Heroes
          </motion.a>
        </div>
      </div>
    </header>
  )
}
