import { motion } from 'framer-motion'
import { useMemo } from 'react'
import { Package, Hash, Banknote, Receipt, IndianRupee } from 'lucide-react'
import { formatCurrency } from '../utils/invoiceHelpers'

const cardConfig = [
  { key: 'items', icon: Package, label: 'Items', color: 'from-blue-400 to-cyan-400' },
  { key: 'quantity', icon: Hash, label: 'Total Qty', color: 'from-violet-400 to-purple-400' },
  { key: 'subtotal', icon: Banknote, label: 'Subtotal', color: 'from-emerald-400 to-teal-400' },
  { key: 'tax', icon: Receipt, label: 'Total Tax', color: 'from-amber-400 to-orange-400' },
  { key: 'total', icon: IndianRupee, label: 'Grand Total', color: 'from-rose-400 to-pink-400' },
]

export default function SummaryCards({ data, currency }) {
  const stats = useMemo(() => {
    const items = data.items || []
    const filtered = items.filter(i => i.description)
    const quantity = filtered.reduce((s, i) => s + (Number(i.quantity) || 0), 0)
    const subtotal = filtered.reduce((s, i) => s + (Number(i.quantity) || 0) * (Number(i.price) || 0), 0)
    const gstRate = filtered.length > 0 ? Math.max(...filtered.map(i => Number(i.gstRate) || 0)) : 0
    const tax = subtotal * (gstRate / 100)
    const total = subtotal + tax
    return { items: filtered.length, quantity, subtotal, tax, total }
  }, [data])

  const symbol = currency === 'INR' ? '₹' : currency === 'USD' ? '$' : currency === 'EUR' ? '€' : '£'

  return (
    <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
      {cardConfig.map((cfg, idx) => {
        const Icon = cfg.icon
        const val = stats[cfg.key]
        const display = ['subtotal', 'tax', 'total'].includes(cfg.key) ? formatCurrency(val, symbol) : val

        return (
          <motion.div
            key={cfg.key}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.08 }}
            className="glass-card p-4 hover:shadow-lg transition-all duration-300 cursor-default"
          >
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-lg bg-gradient-to-br ${cfg.color} shadow-lg`}>
                <Icon className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="text-[10px] font-medium text-text-secondary uppercase tracking-wider">
                  {cfg.label}
                </p>
                <p className="text-lg font-bold text-text mt-0.5 tabular-nums">
                  {display}
                </p>
              </div>
            </div>
          </motion.div>
        )
      })}
    </div>
  )
}
