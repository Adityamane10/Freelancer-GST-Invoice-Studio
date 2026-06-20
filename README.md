# Freelancer GST & Invoice Studio

Generate professional GST invoices in seconds.

A free, open-source tool for Indian freelancers and small businesses to calculate GST and generate professional invoices. Works entirely in the browser — no backend, no paid APIs, no subscriptions. **₹0 cost.**

## Features

- **GST Calculator** — Accurate GST calculations with CGST/SGST/IGST breakdown
- **Invoice Builder** — Multi-item invoices with real-time preview
- **3 Invoice Templates** — Minimal, Modern, Professional
- **PDF Export** — Download invoices and GST summaries as PDF
- **Print Support** — Print-ready formatting
- **Auto-save** — Form data saved in localStorage
- **Tax Breakdown** — View CGST, SGST, IGST, and Grand Total
- **Responsive** — Works on mobile, tablet, and desktop
- **Animated UI** — Smooth animations with Framer Motion

## Tech Stack

- **Frontend:** React 19 + Vite 8
- **Styling:** Tailwind CSS v4
- **Forms:** React Hook Form
- **Routing:** React Router
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **PDF:** jsPDF + html2canvas
- **Notifications:** react-hot-toast
- **Printing:** react-to-print
- **Date:** date-fns

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
git clone https://github.com/yourusername/freelancer-gst-invoice-studio.git
cd freelancer-gst-invoice-studio
npm install
npm run dev
```

### Build for production

```bash
npm run build
npm run preview
```

## Deployment

Deploy on Vercel (Hobby Plan — Free):

1. Push the repository to GitHub
2. Import the project in Vercel
3. Vercel auto-detects Vite configuration
4. Deploy

Or use the Vercel CLI:

```bash
npm i -g vercel
vercel
```

## Usage

1. Fill in your business details and client information
2. Add invoice items with quantities, prices, and GST rates
3. Select an invoice template (Minimal/Modern/Professional)
4. Preview the invoice in real-time
5. Download PDF, print, or copy summary
6. Download GST summary for your records

## Project Structure

```
src/
├── components/
│   ├── Header.jsx
│   ├── Footer.jsx
│   ├── GSTCalculator.jsx
│   ├── InvoiceForm.jsx
│   ├── InvoicePreview.jsx
│   ├── SummaryCards.jsx
│   ├── TemplateSelector.jsx
│   └── ActionButtons.jsx
├── pages/
│   └── Home.jsx
├── utils/
│   ├── calculateGST.js
│   ├── generatePDF.js
│   └── invoiceHelpers.js
├── constants/
│   └── index.js
├── App.jsx
├── main.jsx
└── index.css
```

## Screenshots

> Add screenshots here after deployment

## Live Demo

[https://freelancer-gst-invoice-studio.vercel.app](https://freelancer-gst-invoice-studio.vercel.app)

## GitHub Repository

[https://github.com/yourusername/freelancer-gst-invoice-studio](https://github.com/yourusername/freelancer-gst-invoice-studio)

## License

MIT

## Author

**Aditya Mane**

- Email: adityamane.dev@gmail.com
- Website: https://adityamane.vercel.app

---

Built for Digital Heroes — [https://digitalheroesco.com](https://digitalheroesco.com)
