import { Heart, ExternalLink } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 py-8 mt-12 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-bold text-text mb-3">Freelancer GST & Invoice Studio</h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              A free, open-source tool for Indian freelancers and small businesses
              to calculate GST and generate professional invoices.
            </p>
          </div>
          <div>
            <h3 className="font-bold text-text mb-3">Developer</h3>
            <p className="text-sm text-text-secondary">Aditya Mane</p>
            <a
              href="mailto:adityamane.dev@gmail.com"
              className="text-sm text-primary hover:text-primary-dark transition-colors"
            >
              adityamane4650@gmail.com
            </a>
          </div>
          <div className="flex flex-col items-start md:items-end">
            <a
              href="https://digitalheroesco.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-text-secondary hover:text-primary transition-colors mb-2"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Built for Digital Heroes
            </a>
            <p className="flex items-center gap-1 text-xs text-text-secondary mt-2">
              Made with <Heart className="w-3 h-3 text-red-400 fill-red-400" /> in India
            </p>
            <p className="text-xs text-text-secondary mt-1">
              &copy; {new Date().getFullYear()} Aditya Mane. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
