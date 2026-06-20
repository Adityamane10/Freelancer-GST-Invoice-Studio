import jsPDF from 'jspdf'
import { formatDate } from './invoiceHelpers'

function pdfCurrency(amount) {
  const val = Math.abs(amount).toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  return `${amount < 0 ? '-' : ''}Rs. ${val}`
}

export function generateInvoicePDF(data, template = 'modern') {
  const doc = new jsPDF({ unit: 'mm', format: 'a4', compress: true })
  const pageWidth = 210
  const pageHeight = 297
  const margin = 20
  const contentWidth = pageWidth - 2 * margin

  let y = margin

  const colors = {
    minimal: { primary: [51, 51, 51], accent: [100, 100, 100] },
    modern: { primary: [99, 102, 241], accent: [14, 165, 233] },
    professional: { primary: [30, 41, 59], accent: [37, 99, 235] },
  }

  const theme = colors[template] || colors.modern

  function addHeader() {
    if (template === 'modern') {
      doc.setFillColor(...theme.primary)
      doc.rect(0, 0, pageWidth, 45, 'F')
      doc.setTextColor(255, 255, 255)
      doc.setFontSize(24)
      doc.text('INVOICE', margin, 28)
      doc.setFontSize(10)
      doc.text(data.invoiceNumber || '', pageWidth - margin, 18, { align: 'right' })
      doc.text(`Date: ${formatDate(data.invoiceDate)}`, pageWidth - margin, 26, { align: 'right' })
      doc.text(`Due: ${formatDate(data.dueDate)}`, pageWidth - margin, 34, { align: 'right' })
      y = 55
    } else if (template === 'professional') {
      doc.setFillColor(...theme.primary)
      doc.rect(0, 0, pageWidth, 35, 'F')
      doc.setFillColor(...theme.accent)
      doc.rect(0, 35, pageWidth, 3, 'F')
      doc.setTextColor(255, 255, 255)
      doc.setFontSize(22)
      doc.text('INVOICE', margin, 24)
      y = 48
    } else {
      doc.setTextColor(...theme.primary)
      doc.setFontSize(26)
      doc.text('INVOICE', margin, 25)
      doc.setFontSize(10)
      doc.setTextColor(100, 100, 100)
      doc.text(`#${data.invoiceNumber || ''}`, pageWidth - margin, 20, { align: 'right' })
      doc.text(`Date: ${formatDate(data.invoiceDate)}`, pageWidth - margin, 28, { align: 'right' })
      doc.text(`Due: ${formatDate(data.dueDate)}`, pageWidth - margin, 36, { align: 'right' })
      y = 45
    }
  }

  function addSection(title, yPos) {
    doc.setFillColor(...theme.primary)
    doc.rect(margin, yPos, contentWidth, 0.5, 'F')
    doc.setTextColor(...theme.primary)
    doc.setFontSize(11)
    doc.text(title, margin, yPos + 6)
    return yPos + 12
  }

  function addBusinessDetails() {
    const b = data.business || {}
    y = addSection('From', y)
    doc.setFontSize(10)
    doc.setTextColor(51, 51, 51)
    if (b.businessName) doc.text(b.businessName, margin, y)
    if (b.name) doc.text(b.name, margin, y + 5)
    if (b.email) doc.text(`Email: ${b.email}`, margin, y + 10)
    if (b.phone) doc.text(`Phone: ${b.phone}`, margin, y + 15)
    if (b.address) doc.text(b.address, margin, y + 20)
    if (b.gstin) doc.text(`GSTIN: ${b.gstin}`, margin, y + 25)
    y += b.address ? 35 : b.gstin ? 35 : 30
  }

  function addClientDetails() {
    const c = data.client || {}
    y = addSection('Bill To', y)
    doc.setFontSize(10)
    doc.setTextColor(51, 51, 51)
    if (c.name) doc.text(c.name, margin, y)
    if (c.company) doc.text(c.company, margin, y + 5)
    if (c.email) doc.text(`Email: ${c.email}`, margin, y + 10)
    if (c.address) doc.text(c.address, margin, y + 15)
    if (c.gstin) doc.text(`GSTIN: ${c.gstin}`, margin, y + 20)
    y += c.address ? 30 : c.gstin ? 30 : 25
  }

  function addItemsTable() {
    const items = data.items || []
    y += 5
    doc.setFillColor(...theme.primary)
    doc.rect(margin, y, contentWidth, 7, 'F')
    doc.setTextColor(255, 255, 255)
    doc.setFontSize(9)

    const cols = [
      { x: margin + 3, w: 65, align: 'left' },
      { x: margin + 71, w: 20, align: 'center' },
      { x: margin + 94, w: 28, align: 'right' },
      { x: margin + 125, w: 20, align: 'center' },
      { x: margin + 148, w: 35, align: 'right' },
    ]

    const headers = ['Description', 'Qty', 'Unit Price', 'GST%', 'Total']
    headers.forEach((h, i) => {
      doc.text(h, cols[i].x, y + 5, { align: cols[i].align })
    })

    y += 10
    doc.setFontSize(9)
    doc.setTextColor(51, 51, 51)

    items.forEach((item, idx) => {
      if (y > pageHeight - 40) {
        doc.addPage()
        y = margin
      }
      if (idx % 2 === 0) {
        doc.setFillColor(248, 250, 252)
        doc.rect(margin, y - 2, contentWidth, 8, 'F')
      }

      const total = (Number(item.quantity) || 0) * (Number(item.price) || 0)
      doc.text(item.description || '-', cols[0].x, y + 3, { align: cols[0].align })
      doc.text(String(Number(item.quantity) || 0), cols[1].x, y + 3, { align: cols[1].align })
      doc.text(pdfCurrency(Number(item.price) || 0), cols[2].x, y + 3, { align: cols[2].align })
      doc.text(`${Number(item.gstRate) || 0}%`, cols[3].x, y + 3, { align: cols[3].align })
      doc.text(pdfCurrency(total), cols[4].x, y + 3, { align: cols[4].align })
      y += 10
    })

    y += 3

    const subtotal = items.reduce((s, i) => s + (Number(i.quantity) || 0) * (Number(i.price) || 0), 0)
    const gstRate = items.length > 0 ? Math.max(...items.map(i => Number(i.gstRate) || 0)) : 0
    const gstAmount = subtotal * (gstRate / 100)
    const grandTotal = subtotal + gstAmount
    const cgst = gstAmount / 2
    const sgst = gstAmount / 2

    doc.setDrawColor(...theme.primary)
    doc.line(margin, y, pageWidth - margin, y)

    const totalsX = pageWidth - margin - 65
    doc.setFontSize(10)
    doc.setTextColor(51, 51, 51)

    const lines = [
      ['Subtotal:', pdfCurrency(subtotal)],
      [`CGST @ ${gstRate / 2}%:`, pdfCurrency(cgst)],
      [`SGST @ ${gstRate / 2}%:`, pdfCurrency(sgst)],
    ]

    lines.forEach(([label, value]) => {
      y += 6
      doc.text(label, totalsX, y)
      doc.text(value, pageWidth - margin, y, { align: 'right' })
    })

    y += 4
    doc.setDrawColor(...theme.primary)
    doc.line(totalsX, y, pageWidth - margin, y)
    y += 2

    doc.setFontSize(12)
    doc.setFont('helvetica', 'bold')
    doc.setTextColor(...theme.primary)
    doc.text('Grand Total:', totalsX, y + 2)
    doc.text(pdfCurrency(grandTotal), pageWidth - margin, y + 2, { align: 'right' })
    y += 10
  }

  function addFooter() {
    if (data.notes) {
      doc.setFontSize(9)
      doc.setFont('helvetica', 'normal')
      doc.setTextColor(100, 100, 100)
      doc.text('Notes:', margin, y + 5)
      doc.text(data.notes, margin, y + 11)
      y += 16
    }
    if (data.terms) {
      doc.setFontSize(9)
      doc.setTextColor(100, 100, 100)
      doc.text('Terms & Conditions:', margin, y + 5)
      doc.text(data.terms, margin, y + 11)
      y += 16
    }

    if (y < pageHeight - 20) y = pageHeight - 20
    doc.setDrawColor(200, 200, 200)
    doc.line(margin, y, pageWidth - margin, y)
    doc.setFontSize(8)
    doc.setTextColor(150, 150, 150)
    doc.text('Freelancer GST & Invoice Studio | Built for Digital Heroes', margin, y + 5)
    doc.text('digitalheroesco.com', pageWidth - margin, y + 5, { align: 'right' })
  }

  addHeader()
  addBusinessDetails()
  addClientDetails()
  addItemsTable()
  addFooter()

  return doc
}

export function downloadPDF(data, template = 'modern') {
  const doc = generateInvoicePDF(data, template)
  const filename = `Invoice-${data.invoiceNumber || 'draft'}.pdf`
  doc.save(filename)
}

export function downloadGSTSummary(data) {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' })
  const items = data.items || []
  const subtotal = items.reduce((s, i) => s + (Number(i.quantity) || 0) * (Number(i.price) || 0), 0)
  const gstRate = items.length > 0 ? Math.max(...items.map(i => Number(i.gstRate) || 0)) : 0
  const gstAmount = subtotal * (gstRate / 100)

  doc.setFontSize(18)
  doc.text('GST Summary', 20, 30)
  doc.setFontSize(11)
  doc.text(`Invoice: ${data.invoiceNumber || 'N/A'}`, 20, 45)
  doc.text(`Client: ${data.client?.name || 'N/A'}`, 20, 55)
  doc.text(`Subtotal: ${pdfCurrency(subtotal)}`, 20, 70)
  doc.text(`GST Rate: ${gstRate}%`, 20, 80)
  doc.text(`Total GST: ${pdfCurrency(gstAmount)}`, 20, 90)
  doc.text(`CGST (50%): ${pdfCurrency(gstAmount / 2)}`, 20, 100)
  doc.text(`SGST (50%): ${pdfCurrency(gstAmount / 2)}`, 20, 110)
  doc.setFontSize(14)
  doc.text(`Grand Total: ${pdfCurrency(subtotal + gstAmount)}`, 20, 130)
  doc.save(`GST-Summary-${data.invoiceNumber || 'draft'}.pdf`)
}
