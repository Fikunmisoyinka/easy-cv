import { motion, AnimatePresence } from 'framer-motion'
import { X, Crown, Check } from 'lucide-react'

interface PremiumModalProps {
  isOpen: boolean
  onClose: () => void
  onUpgrade: () => void
  onContinueFree: () => void
  exportType: 'image' | 'pdf'
}

export default function PremiumModal({ isOpen, onClose, onUpgrade, onContinueFree, exportType }: PremiumModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl gradient-border bg-neutral-950 p-8 glow"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-neutral-500 hover:text-white transition-colors"
            >
              <X size={20} />
            </button>

            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
                <Crown size={24} className="text-white" />
              </div>
              <div>
                <h2 className="text-xl font-bold">Upgrade to Premium</h2>
                <p className="text-neutral-400 text-sm">Remove watermark & unlock full export</p>
              </div>
            </div>

            <p className="text-neutral-300 text-sm mb-6 leading-relaxed">
              Your CV is ready! To save your {exportType === 'image' ? 'image' : 'PDF'} without the
              Easy CV watermark, upgrade to Premium for just <span className="text-white font-semibold">$9.99/month</span>.
            </p>

            <ul className="space-y-3 mb-8">
              {['No watermark on exports', 'Unlimited CV downloads', 'All 5 premium templates', 'Priority AI enhancements'].map((feature) => (
                <li key={feature} className="flex items-center gap-2 text-sm text-neutral-300">
                  <Check size={16} className="text-emerald-400 shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>

            <div className="flex flex-col gap-3">
              <button
                onClick={onUpgrade}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 text-white font-semibold hover:opacity-90 transition-opacity"
              >
                Upgrade to Premium — $9.99/mo
              </button>
              <button
                onClick={onContinueFree}
                className="w-full py-3 rounded-xl border border-white/10 text-neutral-400 text-sm hover:text-white hover:border-white/20 transition-all"
              >
                Continue with watermark (Free)
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
