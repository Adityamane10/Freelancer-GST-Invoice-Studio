import { v4 as uuidv4 } from 'uuid'

export function createInvoiceItem(overrides = {}) {
  return {
    id: uuidv4(),
    description: '',
    quantity: 1,
    price: 0,
    gstRate: 18,
    ...overrides,
  }
}

export function generateInvoiceNumber() {
  const prefix = 'INV'
  const timestamp = Date.now().toString(36).toUpperCase()
  const random = Math.random().toString(36).substring(2, 5).toUpperCase()
  return `${prefix}-${timestamp}${random}`
}

export function formatCurrency(amount, currencySymbol = '₹') {
  const formatted = Math.abs(amount).toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  return amount < 0 ? `-${currencySymbol}${formatted}` : `${currencySymbol}${formatted}`
}

export function formatDate(dateString) {
  if (!dateString) return ''
  const date = new Date(dateString)
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

export function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export function validateGSTIN(gstin) {
  return /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/.test(gstin)
}

export function copyToClipboard(text) {
  if (navigator.clipboard) {
    return navigator.clipboard.writeText(text)
  }
  const textarea = document.createElement('textarea')
  textarea.value = text
  document.body.appendChild(textarea)
  textarea.select()
  document.execCommand('copy')
  document.body.removeChild(textarea)
  return Promise.resolve()
}

export function getInvoiceSummary(data) {
  const items = data.items || []
  const subtotal = items.reduce((s, i) => s + (Number(i.quantity) || 0) * (Number(i.price) || 0), 0)
  const gstRate = items.length > 0 ? Math.max(...items.map(i => Number(i.gstRate) || 0)) : 0
  const gstAmount = subtotal * (gstRate / 100)
  return {
    invoiceNumber: data.invoiceNumber,
    clientName: data.client?.name || 'N/A',
    itemsCount: items.length,
    subtotal,
    gstAmount,
    grandTotal: subtotal + gstAmount,
  }
}
