import { forwardRef } from 'react'
import { Building2, MapPin, Phone, Mail, Hash, Clock } from 'lucide-react'
import { formatCurrency, formatDate } from '../utils/invoiceHelpers'

const InvoicePreview = forwardRef(function InvoicePreview({ data, template = 'modern', currency }, ref) {
  const items = data.items || []
  const hasData = data.client?.name || items.some(i => i.description)
  const symbol = currency === 'INR' ? '₹' : currency === 'USD' ? '$' : currency === 'EUR' ? '€' : '£'

  const subtotal = items.reduce((s, i) => s + (Number(i.quantity) || 0) * (Number(i.price) || 0), 0)
  const gstRate = items.length > 0 ? Math.max(...items.map(i => Number(i.gstRate) || 0)) : 0
  const gstAmount = subtotal * (gstRate / 100)
  const grandTotal = subtotal + gstAmount
  const cgst = gstAmount / 2
  const sgst = gstAmount / 2

  if (!hasData) {
    return (
      <div className="glass-card p-12 text-center">
        <div className="w-20 h-20 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <Building2 className="w-10 h-10 text-gray-300" />
        </div>
        <h3 className="text-lg font-bold text-text mb-2">No Invoice Data Yet</h3>
        <p className="text-sm text-text-secondary max-w-md mx-auto">
          Fill in your business details, client information, and add items to see a live preview of your invoice.
        </p>
      </div>
    )
  }

  const headerBg = template === 'modern' ? 'bg-gradient-to-r from-primary to-primary-dark' :
    template === 'professional' ? 'bg-slate-800' : 'bg-white border-b border-gray-200'

  const headerTextColor = template === 'minimal' ? 'text-text' : 'text-white'

  const accentColor = template === 'modern' ? 'from-primary to-primary-dark' :
    template === 'professional' ? 'from-blue-600 to-blue-700' : 'from-gray-400 to-gray-500'

  return (
    <div
      id="invoice-preview"
      ref={ref}
      className="invoice-preview max-w-[210mm] mx-auto"
    >
      <div className={`${headerBg} px-8 py-8`}>
        <div className="flex justify-between items-start">
          <div>
            <h1 className={`text-3xl font-bold tracking-tight ${headerTextColor}`}>INVOICE</h1>
            {template !== 'minimal' && (
              <p className={`text-sm mt-1 ${template === 'modern' ? 'text-white/70' : 'text-slate-400'}`}>
                #{data.invoiceNumber}
              </p>
            )}
          </div>
          <div className={`text-right ${headerTextColor}`}>
            {template === 'minimal' && (
              <p className="text-sm font-semibold mb-2">#{data.invoiceNumber}</p>
            )}
            <div className={`flex items-center gap-4 ${template === 'minimal' ? 'text-text-secondary' : 'text-white/80'}`}>
              <div className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                <span className="text-xs">Date: {formatDate(data.invoiceDate)}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                <span className="text-xs">Due: {formatDate(data.dueDate)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-8">
        <div className="grid grid-cols-2 gap-8 mb-8">
          <div>
            <div className={`w-12 h-1 rounded-full bg-gradient-to-r ${accentColor} mb-3`} />
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-text-secondary mb-2">From</h3>
            <div className="space-y-1">
              {data.business?.businessName && <p className="text-sm font-bold text-text">{data.business.businessName}</p>}
              {data.business?.name && <p className="text-sm text-text">{data.business.name}</p>}
              <div className="space-y-0.5 text-xs text-text-secondary">
                {data.business?.email && (
                  <p className="flex items-center gap-1.5"><Mail className="w-3 h-3" />{data.business.email}</p>
                )}
                {data.business?.phone && (
                  <p className="flex items-center gap-1.5"><Phone className="w-3 h-3" />{data.business.phone}</p>
                )}
                {data.business?.address && (
                  <p className="flex items-start gap-1.5"><MapPin className="w-3 h-3 mt-0.5 shrink-0" />{data.business.address}</p>
                )}
                {data.business?.gstin && (
                  <p className="flex items-center gap-1.5"><Hash className="w-3 h-3" />GSTIN: {data.business.gstin}</p>
                )}
              </div>
            </div>
          </div>
          <div>
            <div className={`w-12 h-1 rounded-full bg-gradient-to-r ${accentColor} mb-3`} />
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-text-secondary mb-2">Bill To</h3>
            <div className="space-y-1">
              {data.client?.name && <p className="text-sm font-bold text-text">{data.client.name}</p>}
              {data.client?.company && <p className="text-sm text-text-secondary">{data.client.company}</p>}
              <div className="space-y-0.5 text-xs text-text-secondary">
                {data.client?.email && <p className="flex items-center gap-1.5"><Mail className="w-3 h-3" />{data.client.email}</p>}
                {data.client?.address && (
                  <p className="flex items-start gap-1.5"><MapPin className="w-3 h-3 mt-0.5 shrink-0" />{data.client.address}</p>
                )}
                {data.client?.gstin && (
                  <p className="flex items-center gap-1.5"><Hash className="w-3 h-3" />GSTIN: {data.client.gstin}</p>
                )}
              </div>
            </div>
          </div>
        </div>

        <table className="w-full mb-6">
          <thead>
            <tr className={`bg-gradient-to-r ${accentColor}`}>
              <th className="text-left text-[10px] font-semibold text-white uppercase tracking-wider px-4 py-3 rounded-l-lg">Description</th>
              <th className="text-center text-[10px] font-semibold text-white uppercase tracking-wider px-4 py-3">Qty</th>
              <th className="text-right text-[10px] font-semibold text-white uppercase tracking-wider px-4 py-3">Price</th>
              <th className="text-center text-[10px] font-semibold text-white uppercase tracking-wider px-4 py-3">GST%</th>
              <th className="text-right text-[10px] font-semibold text-white uppercase tracking-wider px-4 py-3 rounded-r-lg">Total</th>
            </tr>
          </thead>
          <tbody>
            {items.filter(i => i.description).map((item, idx) => {
              const total = (Number(item.quantity) || 0) * (Number(item.price) || 0)
              return (
                <tr key={item.id || idx} className={idx % 2 === 0 ? 'bg-gray-50/50' : ''}>
                  <td className="px-4 py-3 text-sm text-text">{item.description}</td>
                  <td className="px-4 py-3 text-sm text-center text-text tabular-nums">{Number(item.quantity) || 0}</td>
                  <td className="px-4 py-3 text-sm text-right text-text tabular-nums">{formatCurrency(Number(item.price) || 0, symbol)}</td>
                  <td className="px-4 py-3 text-sm text-center text-text-secondary tabular-nums">{Number(item.gstRate) || 0}%</td>
                  <td className="px-4 py-3 text-sm text-right font-semibold text-text tabular-nums">{formatCurrency(total, symbol)}</td>
                </tr>
              )
            })}
          </tbody>
        </table>

        <div className="flex justify-end mb-8">
          <div className="w-72 space-y-2">
            <div className={`h-0.5 rounded-full bg-gradient-to-r ${accentColor}`} />
            <div className="flex justify-between text-sm">
              <span className="text-text-secondary">Subtotal</span>
              <span className="font-semibold text-text tabular-nums">{formatCurrency(subtotal, symbol)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-text-secondary">CGST @ {gstRate / 2}%</span>
              <span className="text-text tabular-nums">{formatCurrency(cgst, symbol)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-text-secondary">SGST @ {gstRate / 2}%</span>
              <span className="text-text tabular-nums">{formatCurrency(sgst, symbol)}</span>
            </div>
            <div className={`h-px bg-gray-200`} />
            <div className="flex justify-between text-base">
              <span className="font-bold text-text">Grand Total</span>
              <span className="font-bold text-primary tabular-nums">{formatCurrency(grandTotal, symbol)}</span>
            </div>
            <div className={`h-0.5 rounded-full bg-gradient-to-r ${accentColor}`} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8 pt-6 border-t border-gray-100">
          {data.notes && (
            <div>
              <h4 className="text-[10px] font-bold uppercase tracking-widest text-text-secondary mb-2">Notes</h4>
              <p className="text-xs text-text-secondary leading-relaxed">{data.notes}</p>
            </div>
          )}
          {data.terms && (
            <div>
              <h4 className="text-[10px] font-bold uppercase tracking-widest text-text-secondary mb-2">Terms & Conditions</h4>
              <p className="text-xs text-text-secondary leading-relaxed">{data.terms}</p>
            </div>
          )}
        </div>
      </div>

      <div className="px-8 py-4 border-t border-gray-100">
        <p className="text-[9px] text-gray-400 text-center">
          Freelancer GST & Invoice Studio · Generated on {formatDate(new Date().toISOString())}
        </p>
      </div>
    </div>
  )
})

export default InvoicePreview
