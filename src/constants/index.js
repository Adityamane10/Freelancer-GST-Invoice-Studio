export const GST_RATES = [
  { value: 0, label: '0%' },
  { value: 5, label: '5%' },
  { value: 12, label: '12%' },
  { value: 18, label: '18%' },
  { value: 28, label: '28%' },
]

export const CURRENCIES = [
  { code: 'INR', symbol: '₹', label: 'Indian Rupee (₹)' },
  { code: 'USD', symbol: '$', label: 'US Dollar ($)' },
  { code: 'EUR', symbol: '€', label: 'Euro (€)' },
  { code: 'GBP', symbol: '£', label: 'Pound Sterling (£)' },
]

export const TEMPLATES = [
  { id: 'minimal', name: 'Minimal', description: 'Clean and simple layout' },
  { id: 'modern', name: 'Modern', description: 'Contemporary design with accent colors' },
  { id: 'professional', name: 'Professional', description: 'Formal layout for corporate use' },
]

export const DEFAULT_INVOICE_DATA = {
  invoiceNumber: `INV-${Date.now().toString(36).toUpperCase()}`,
  invoiceDate: new Date().toISOString().split('T')[0],
  dueDate: new Date(Date.now() + 15 * 86400000).toISOString().split('T')[0],
  currency: 'INR',
  notes: 'Thank you for your business!',
  terms: 'Payment is due within 15 days.',
  business: {
    name: '',
    email: '',
    phone: '',
    address: '',
    gstin: '',
    businessName: '',
  },
  client: {
    name: '',
    email: '',
    company: '',
    address: '',
    gstin: '',
  },
  items: [
    { id: '1', description: '', quantity: 1, price: 0, gstRate: 18 },
  ],
}

export const GST_EXPLANATION = {
  0: 'Exempted supplies',
  5: 'Essential goods',
  12: 'Standard rate goods',
  18: 'Standard rate services',
  28: 'Luxury goods',
}
