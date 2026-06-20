import { motion } from 'framer-motion'
import { TEMPLATES } from '../constants'

export default function TemplateSelector({ selected, onSelect }) {
  return (
    <div className="glass-card p-6">
      <h3 className="text-sm font-semibold text-text mb-4">Invoice Template</h3>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {TEMPLATES.map((template, index) => (
          <motion.button
            key={template.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            onClick={() => onSelect(template.id)}
            className={`relative p-4 rounded-xl border-2 text-left transition-all duration-200 ${
              selected === template.id
                ? 'border-primary bg-primary/5 shadow-md shadow-primary/10'
                : 'border-gray-100 hover:border-gray-200 hover:shadow-sm bg-white'
            }`}
          >
            <div className={`w-full h-2 rounded-full mb-3 ${
              template.id === 'minimal' ? 'bg-gray-400' :
              template.id === 'modern' ? 'gradient-primary' :
              'bg-slate-700'
            }`} />
            <h4 className="text-sm font-bold text-text">{template.name}</h4>
            <p className="text-xs text-text-secondary mt-1">{template.description}</p>
            {selected === template.id && (
              <motion.div
                layoutId="template-check"
                className="absolute top-2 right-2 w-5 h-5 gradient-primary rounded-full flex items-center justify-center"
              >
                <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </motion.div>
            )}
          </motion.button>
        ))}
      </div>
    </div>
  )
}
