import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { Calculator, IndianRupee, Percent, SplitSquareHorizontal } from 'lucide-react'
import { GST_RATES } from '../constants'
import { calculateItemTotal, calculateGST } from '../utils/calculateGST'
import { formatCurrency } from '../utils/invoiceHelpers'

export default function GSTCalculator({ item, onUpdate, currency }) {
  const { quantity, price, gstRate, description } = item
  const symbol = currency === 'INR' ? '₹' : currency === 'USD' ? '$' : currency === 'EUR' ? '€' : '£'

  const result = useMemo(() => {
    const total = calculateItemTotal(Number(quantity) || 0, Number(price) || 0)
    const gst = calculateGST(total, Number(gstRate) || 0)
    return gst
  }, [quantity, price, gstRate])

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      className="glass-card p-5 overflow-hidden"
    >
      <div className="flex items-center gap-2 mb-4">
        <Calculator className="w-4 h-4 text-primary" />
        <h3 className="text-sm font-semibold text-text">GST Calculator</h3>
        {description && (
          <span className="text-xs text-text-secondary ml-1">for "{description}"</span>
        )}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div>
          <label className="block text-[11px] font-medium text-text-secondary uppercase tracking-wider mb-1.5">
            Item Total
          </label>
          <div className="text-2xl font-bold text-text tabular-nums">
            {formatCurrency(result.subtotal, symbol)}
          </div>
        </div>
        <div>
          <label className="block text-[11px] font-medium text-text-secondary uppercase tracking-wider mb-1.5">
            GST ({gstRate}%)
          </label>
          <div className="flex items-center gap-2">
            <Percent className="w-4 h-4 text-primary" />
            <span className="text-2xl font-bold text-primary tabular-nums">
              {formatCurrency(result.gstAmount, symbol)}
            </span>
          </div>
        </div>
        <div className="col-span-2">
          <label className="block text-[11px] font-medium text-text-secondary uppercase tracking-wider mb-1.5">
            Grand Total
          </label>
          <div className="flex items-center gap-2">
            <IndianRupee className="w-5 h-5 text-success" />
            <span className="text-3xl font-bold text-success tabular-nums">
              {formatCurrency(result.grandTotal, symbol)}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-gray-100">
        <div className="flex items-center gap-1.5 mb-2">
          <SplitSquareHorizontal className="w-3.5 h-3.5 text-text-secondary" />
          <span className="text-[11px] font-medium text-text-secondary uppercase tracking-wider">Tax Breakdown</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="bg-blue-50 rounded-lg p-3">
            <p className="text-[10px] font-medium text-blue-600 uppercase tracking-wider">Subtotal</p>
            <p className="text-sm font-bold text-blue-700 tabular-nums">{formatCurrency(result.subtotal, symbol)}</p>
          </div>
          <div className="bg-amber-50 rounded-lg p-3">
            <p className="text-[10px] font-medium text-amber-600 uppercase tracking-wider">CGST ({(gstRate / 2)}%)</p>
            <p className="text-sm font-bold text-amber-700 tabular-nums">{formatCurrency(result.cgst, symbol)}</p>
          </div>
          <div className="bg-amber-50 rounded-lg p-3">
            <p className="text-[10px] font-medium text-amber-600 uppercase tracking-wider">SGST ({(gstRate / 2)}%)</p>
            <p className="text-sm font-bold text-amber-700 tabular-nums">{formatCurrency(result.sgst, symbol)}</p>
          </div>
          <div className="bg-emerald-50 rounded-lg p-3">
            <p className="text-[10px] font-medium text-emerald-600 uppercase tracking-wider">Grand Total</p>
            <p className="text-sm font-bold text-emerald-700 tabular-nums">{formatCurrency(result.grandTotal, symbol)}</p>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
