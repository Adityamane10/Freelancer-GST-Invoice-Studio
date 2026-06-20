import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Trash2, Copy } from 'lucide-react'
import toast from 'react-hot-toast'
import { GST_RATES } from '../constants'
import { createInvoiceItem } from '../utils/invoiceHelpers'
import SummaryCards from './SummaryCards'
import GSTCalculator from './GSTCalculator'

export default function InvoiceForm({ data, onChange, currency }) {
  const d = typeof data === 'object' && data !== null ? data : {}
  const items = d.items || []

  function handleFieldChange(field, value) {
    onChange({ ...d, [field]: value })
  }

  function handleNestedChange(section, field, value) {
    onChange({
      ...d,
      [section]: { ...(d[section] || {}), [field]: value },
    })
  }

  function handleItemChange(index, field, value) {
    const newItems = [...items]
    newItems[index] = { ...newItems[index], [field]: value }
    onChange({ ...d, items: newItems })
  }

  function addItem() {
    const newItem = createInvoiceItem()
    onChange({ ...d, items: [...items, newItem] })
    toast.success('Item added')
  }

  function removeItem(index) {
    if (items.length <= 1) {
      toast.error('Need at least one item')
      return
    }
    const newItems = items.filter((_, i) => i !== index)
    onChange({ ...d, items: newItems })
  }

  function duplicateItem(index) {
    const source = items[index]
    if (!source) return
    const newItem = createInvoiceItem({ ...source, id: undefined })
    const newItems = [...items]
    newItems.splice(index + 1, 0, newItem)
    onChange({ ...d, items: newItems })
    toast.success('Item duplicated')
  }

  const inputClass = "w-full px-3 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
  const textareaClass = `${inputClass} resize-none`

  return (
    <div className="space-y-6">
      <SummaryCards data={{ ...data, items }} currency={currency} />

      <div className="glass-card p-6">
        <h3 className="text-sm font-semibold text-text mb-5 flex items-center gap-2">
          <span className="w-1.5 h-5 gradient-primary rounded-full inline-block" />
          Invoice Information
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-medium text-text-secondary mb-1.5">Invoice Number</label>
            <input
              value={d.invoiceNumber || ''}
              onChange={e => handleFieldChange('invoiceNumber', e.target.value)}
              className={inputClass}
              placeholder="INV-001"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-text-secondary mb-1.5">Invoice Date</label>
            <input
              type="date"
              value={d.invoiceDate || ''}
              onChange={e => handleFieldChange('invoiceDate', e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-text-secondary mb-1.5">Due Date</label>
            <input
              type="date"
              value={d.dueDate || ''}
              onChange={e => handleFieldChange('dueDate', e.target.value)}
              className={inputClass}
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card p-6">
          <h3 className="text-sm font-semibold text-text mb-5 flex items-center gap-2">
            <span className="w-1.5 h-5 bg-gradient-to-b from-emerald-400 to-teal-500 rounded-full inline-block" />
            Your Details
          </h3>
          <div className="space-y-4">
            {[
              { key: 'businessName', label: 'Business Name', placeholder: 'Your Business Name' },
              { key: 'name', label: 'Your Name', placeholder: 'John Doe' },
              { key: 'email', label: 'Email', placeholder: 'you@example.com', type: 'email' },
              { key: 'phone', label: 'Phone', placeholder: '+91 98765 43210' },
              { key: 'address', label: 'Address', placeholder: 'Your business address', type: 'textarea' },
              { key: 'gstin', label: 'GSTIN', placeholder: '22AAAAA0000A1Z5' },
            ].map(field => (
              <div key={field.key}>
                <label className="block text-xs font-medium text-text-secondary mb-1.5">{field.label}</label>
                {field.type === 'textarea' ? (
                  <textarea
                    value={d.business?.[field.key] || ''}
                    onChange={e => handleNestedChange('business', field.key, e.target.value)}
                    className={textareaClass}
                    rows={2}
                    placeholder={field.placeholder}
                  />
                ) : (
                  <input
                    type={field.type || 'text'}
                    value={d.business?.[field.key] || ''}
                    onChange={e => handleNestedChange('business', field.key, e.target.value)}
                    className={inputClass}
                    placeholder={field.placeholder}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card p-6">
          <h3 className="text-sm font-semibold text-text mb-5 flex items-center gap-2">
            <span className="w-1.5 h-5 bg-gradient-to-b from-blue-400 to-cyan-500 rounded-full inline-block" />
            Client Details
          </h3>
          <div className="space-y-4">
            {[
              { key: 'name', label: 'Client Name', placeholder: 'Client Name' },
              { key: 'email', label: 'Client Email', placeholder: 'client@example.com', type: 'email' },
              { key: 'company', label: 'Company Name', placeholder: 'Company Name' },
              { key: 'address', label: 'Address', placeholder: 'Client address', type: 'textarea' },
              { key: 'gstin', label: 'Client GSTIN', placeholder: '22AAAAA0000A1Z5' },
            ].map(field => (
              <div key={field.key}>
                <label className="block text-xs font-medium text-text-secondary mb-1.5">{field.label}</label>
                {field.type === 'textarea' ? (
                  <textarea
                    value={d.client?.[field.key] || ''}
                    onChange={e => handleNestedChange('client', field.key, e.target.value)}
                    className={textareaClass}
                    rows={2}
                    placeholder={field.placeholder}
                  />
                ) : (
                  <input
                    type={field.type || 'text'}
                    value={d.client?.[field.key] || ''}
                    onChange={e => handleNestedChange('client', field.key, e.target.value)}
                    className={inputClass}
                    placeholder={field.placeholder}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="glass-card p-6">
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-sm font-semibold text-text flex items-center gap-2">
            <span className="w-1.5 h-5 bg-gradient-to-b from-amber-400 to-orange-500 rounded-full inline-block" />
            Invoice Items
          </h3>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={addItem}
            className="flex items-center gap-1.5 px-4 py-2 gradient-primary text-white rounded-xl text-xs font-semibold shadow-lg shadow-primary/20 hover:shadow-xl transition-all"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Item
          </motion.button>
        </div>

        <AnimatePresence>
          {items.map((item, index) => (
            <motion.div
              key={item.id || index}
              initial={{ opacity: 0, y: -10, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={{ opacity: 0, y: -10, height: 0 }}
              transition={{ duration: 0.2 }}
              className="mb-4 last:mb-0"
            >
              <div className="bg-gray-50/50 rounded-xl p-4 border border-gray-100">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-semibold text-text-secondary uppercase tracking-wider">
                    Item {index + 1}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => duplicateItem(index)}
                      className="p-1.5 rounded-lg hover:bg-gray-200/70 text-text-secondary hover:text-text transition-colors"
                      title="Duplicate item"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => removeItem(index)}
                      className="p-1.5 rounded-lg hover:bg-red-50 text-text-secondary hover:text-danger transition-colors"
                      title="Remove item"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
                  <div className="sm:col-span-2">
                    <label className="block text-[10px] font-medium text-text-secondary uppercase tracking-wider mb-1">Description</label>
                    <input
                      value={item.description || ''}
                      onChange={e => handleItemChange(index, 'description', e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-gray-200 bg-white text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                      placeholder="Service description"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-medium text-text-secondary uppercase tracking-wider mb-1">Quantity</label>
                    <input
                      type="number"
                      min="1"
                      step="1"
                      value={item.quantity || ''}
                      onChange={e => handleItemChange(index, 'quantity', e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-gray-200 bg-white text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                      placeholder="1"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-medium text-text-secondary uppercase tracking-wider mb-1">Unit Price</label>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={item.price || ''}
                      onChange={e => handleItemChange(index, 'price', e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-gray-200 bg-white text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                      placeholder="0.00"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-medium text-text-secondary uppercase tracking-wider mb-1">GST %</label>
                    <select
                      value={item.gstRate || 18}
                      onChange={e => handleItemChange(index, 'gstRate', Number(e.target.value))}
                      className="w-full px-3 py-2 rounded-lg border border-gray-200 bg-white text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all appearance-none cursor-pointer"
                    >
                      {GST_RATES.map(rate => (
                        <option key={rate.value} value={rate.value}>{rate.label}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {(Number(item.quantity) > 0 && Number(item.price) > 0) && (
                  <GSTCalculator item={item} currency={currency} />
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="glass-card p-6">
        <h3 className="text-sm font-semibold text-text mb-4 flex items-center gap-2">
          <span className="w-1.5 h-5 bg-gradient-to-b from-purple-400 to-pink-500 rounded-full inline-block" />
          Notes & Terms
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-text-secondary mb-1.5">Notes</label>
            <textarea
              value={d.notes || ''}
              onChange={e => handleFieldChange('notes', e.target.value)}
              className={textareaClass}
              rows={3}
              placeholder="Thank you for your business!"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-text-secondary mb-1.5">Terms & Conditions</label>
            <textarea
              value={d.terms || ''}
              onChange={e => handleFieldChange('terms', e.target.value)}
              className={textareaClass}
              rows={3}
              placeholder="Payment is due within 15 days."
            />
          </div>
        </div>
      </div>
    </div>
  )
}
