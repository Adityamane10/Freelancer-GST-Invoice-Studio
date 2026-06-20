import { motion } from 'framer-motion'
import { Download, Printer, Copy, RefreshCw, FileText, FileSpreadsheet } from 'lucide-react'
import toast from 'react-hot-toast'
import { copyToClipboard } from '../utils/invoiceHelpers'
import { downloadPDF, downloadGSTSummary } from '../utils/generatePDF'

export default function ActionButtons({ data, template, onPrint, onReset }) {
  const hasItems = (data.items || []).some(i => i.description)

  const actions = [
    {
      label: 'Preview Invoice',
      icon: FileText,
      onClick: () => {
        const preview = document.getElementById('invoice-preview')
        if (preview) preview.scrollIntoView({ behavior: 'smooth', block: 'start' })
      },
      gradient: 'from-primary to-primary-dark',
      disabled: !hasItems,
    },
    {
      label: 'Download PDF',
      icon: Download,
      onClick: () => {
        try {
          downloadPDF(data, template)
          toast.success('Invoice PDF downloaded!')
        } catch {
          toast.error('Failed to generate PDF')
        }
      },
      gradient: 'from-emerald-400 to-teal-500',
      disabled: !hasItems,
    },
    {
      label: 'Print Invoice',
      icon: Printer,
      onClick: onPrint,
      gradient: 'from-violet-400 to-purple-500',
      disabled: !hasItems,
    },
    {
      label: 'Download GST Summary',
      icon: FileSpreadsheet,
      onClick: () => {
        try {
          downloadGSTSummary(data)
          toast.success('GST Summary downloaded!')
        } catch {
          toast.error('Failed to generate summary')
        }
      },
      gradient: 'from-amber-400 to-orange-500',
      disabled: !hasItems,
    },
    {
      label: 'Copy Summary',
      icon: Copy,
      onClick: async () => {
        const items = data.items || []
        const subtotal = items.reduce((s, i) => s + (Number(i.quantity) || 0) * (Number(i.price) || 0), 0)
        const gstRate = items.length > 0 ? Math.max(...items.map(i => Number(i.gstRate) || 0)) : 0
        const gst = subtotal * (gstRate / 100)
        const summary = `Invoice: ${data.invoiceNumber}
Client: ${data.client?.name || 'N/A'}
Items: ${items.filter(i => i.description).length}
Subtotal: ₹${subtotal.toFixed(2)}
GST (${gstRate}%): ₹${gst.toFixed(2)}
Grand Total: ₹${(subtotal + gst).toFixed(2)}`
        await copyToClipboard(summary)
        toast.success('Summary copied!')
      },
      gradient: 'from-sky-400 to-blue-500',
      disabled: !hasItems,
    },
    {
      label: 'Reset Form',
      icon: RefreshCw,
      onClick: () => {
        onReset()
        toast.success('Form has been reset')
      },
      gradient: 'from-red-400 to-rose-500',
      disabled: false,
    },
  ]

  return (
    <div className="flex flex-wrap gap-2">
      {actions.map((action, idx) => (
        <motion.button
          key={action.label}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: idx * 0.05 }}
          onClick={action.onClick}
          disabled={action.disabled}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white shadow-lg transition-all duration-200 ${
            action.disabled
              ? 'opacity-40 cursor-not-allowed'
              : 'hover:shadow-xl hover:scale-105 active:scale-95'
          } bg-gradient-to-r ${action.gradient}`}
        >
          <action.icon className="w-4 h-4" />
          <span className="hidden sm:inline">{action.label}</span>
        </motion.button>
      ))}
    </div>
  )
}
