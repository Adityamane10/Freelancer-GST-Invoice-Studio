export function calculateGST(subtotal, gstPercentage) {
  const gstAmount = subtotal * (gstPercentage / 100)
  const cgst = gstAmount / 2
  const sgst = gstAmount / 2
  const igst = gstAmount
  const grandTotal = subtotal + gstAmount
  return {
    subtotal: round(subtotal),
    gstAmount: round(gstAmount),
    gstPercentage,
    cgst: round(cgst),
    sgst: round(sgst),
    igst: round(igst),
    grandTotal: round(grandTotal),
  }
}

export function calculateItemTotal(quantity, price) {
  return round(quantity * price)
}

export function calculateInvoice(items, gstPercentage) {
  const subtotal = items.reduce((sum, item) => {
    const itemTotal = calculateItemTotal(Number(item.quantity) || 0, Number(item.price) || 0)
    return sum + itemTotal
  }, 0)
  return calculateGST(subtotal, gstPercentage)
}

export function calculateItemGST(quantity, price, gstRate) {
  const total = calculateItemTotal(Number(quantity) || 0, Number(price) || 0)
  const gstAmount = total * (Number(gstRate) / 100)
  return {
    total,
    gstAmount: round(gstAmount),
    gstRate: Number(gstRate),
    cgst: round(gstAmount / 2),
    sgst: round(gstAmount / 2),
  }
}

function round(num) {
  return Math.round(num * 100) / 100
}
