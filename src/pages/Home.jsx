import { useState, useEffect, useCallback, useRef } from 'react'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { DEFAULT_INVOICE_DATA, CURRENCIES } from '../constants'
import { generateInvoiceNumber } from '../utils/invoiceHelpers'
import InvoiceForm from '../components/InvoiceForm'
import InvoicePreview from '../components/InvoicePreview'
import TemplateSelector from '../components/TemplateSelector'
import ActionButtons from '../components/ActionButtons'

const STORAGE_KEY = 'gst-invoice-data'

function getInitialData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      const parsed = JSON.parse(saved)
      if (parsed?.items?.length) return parsed
    }
  } catch {}
  return { ...DEFAULT_INVOICE_DATA, invoiceNumber: generateInvoiceNumber() }
}

export default function Home() {
  const [data, setData] = useState(getInitialData)
  const [template, setTemplate] = useState('modern')
  const [currency, setCurrency] = useState('INR')
  const printRef = useRef(null)
  const saveTimer = useRef(null)

  useEffect(() => {
    if (saveTimer.current) clearTimeout(saveTimer.current)
    saveTimer.current = setTimeout(() => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    }, 500)
    return () => { if (saveTimer.current) clearTimeout(saveTimer.current) }
  }, [data])

  const handlePrint = useCallback(() => {
    const printContent = printRef.current
    if (!printContent) {
      toast.error('Nothing to print')
      return
    }

    const stylesheets = Array.from(document.querySelectorAll('link[rel="stylesheet"], style'))
      .map(el => el.outerHTML)
      .join('\n')

    const printWindow = window.open('', '_blank')
    if (!printWindow) {
      toast.error('Please allow popups for printing')
      return
    }

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Invoice-${data.invoiceNumber || 'draft'}</title>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
        ${stylesheets}
        <style>
          body { margin: 0; padding: 20mm 15mm; font-family: 'Inter', system-ui, sans-serif; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
          .no-print { display: none !important; }
          .invoice-preview { box-shadow: none !important; border: none !important; border-radius: 0 !important; max-width: 100% !important; }
          .rounded-l-lg, .rounded-r-lg { border-radius: 0 !important; }
          @page { margin: 0; size: A4; }
        </style>
      </head>
      <body>
        ${printContent.innerHTML}
        <script>window.onload=function(){window.print();window.close()}</script>
      </body>
      </html>
    `)
    printWindow.document.close()
  }, [data])

  const handleReset = useCallback(() => {
    setData({ ...DEFAULT_INVOICE_DATA, invoiceNumber: generateInvoiceNumber() })
    localStorage.removeItem(STORAGE_KEY)
  }, [])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div>
          <h2 className="text-2xl font-bold text-text tracking-tight">Invoice Studio</h2>
          <p className="text-sm text-text-secondary mt-1">Create professional GST invoices in seconds</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <label className="text-xs font-medium text-text-secondary">Currency:</label>
            <select
              value={currency}
              onChange={e => setCurrency(e.target.value)}
              className="px-3 py-2 rounded-xl border border-gray-200 bg-white text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all cursor-pointer"
            >
              {CURRENCIES.map(c => (
                <option key={c.code} value={c.code}>{c.symbol} {c.code}</option>
              ))}
            </select>
          </div>
        </div>
      </motion.div>

      <TemplateSelector selected={template} onSelect={setTemplate} />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="glass-card p-6"
      >
        <ActionButtons
          data={data}
          template={template}
          onPrint={handlePrint}
          onReset={handleReset}
        />
      </motion.div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          <InvoiceForm data={data} onChange={setData} currency={currency} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="xl:sticky xl:top-24 xl:self-start"
        >
          <div ref={printRef}>
            <InvoicePreview
              data={data}
              template={template}
              currency={currency}
            />
          </div>
        </motion.div>
      </div>
    </div>
  )
}
