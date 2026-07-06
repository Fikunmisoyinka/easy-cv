import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Image, FileText, Loader2, Sparkles, Crown } from 'lucide-react'
import { useCv } from '../context/CvContext'
import StepIndicator from '../components/StepIndicator'
import PremiumModal from '../components/PremiumModal'
import { CvTemplateRenderer } from '../templates/CvTemplates'
import { processCvWithAi } from '../utils/aiProcessor'
import { exportAsImage, exportAsPdf } from '../utils/exportCv'

const STEPS = ['Details', 'Profession', 'Template', 'Preview']

export default function PreviewPage() {
  const { cvData, profession, templateId, processedCv, setProcessedCv, isPremium, setIsPremium } = useCv()
  const navigate = useNavigate()
  const cvRef = useRef<HTMLDivElement>(null)
  const [loading, setLoading] = useState(true)
  const [showPremiumModal, setShowPremiumModal] = useState(false)
  const [exportType, setExportType] = useState<'image' | 'pdf'>('image')
  const [exporting, setExporting] = useState(false)

  useEffect(() => {
    if (!profession || !templateId) {
      navigate('/create')
      return
    }

    const generate = async () => {
      setLoading(true)
      const result = await processCvWithAi(cvData, profession, templateId)
      setProcessedCv(result)
      setLoading(false)
    }

    generate()
  }, [cvData, profession, templateId, setProcessedCv, navigate])

  const handleExportClick = (type: 'image' | 'pdf') => {
    setExportType(type)
    if (isPremium) {
      doExport(type, false)
    } else {
      setShowPremiumModal(true)
    }
  }

  const doExport = async (type: 'image' | 'pdf', withWatermark: boolean) => {
    if (!cvRef.current || !processedCv) return
    setExporting(true)
    try {
      const filename = `${processedCv.fullName.replace(/\s+/g, '_') || 'CV'}_EasyCV`
      if (type === 'image') {
        await exportAsImage(cvRef.current, filename, withWatermark)
      } else {
        await exportAsPdf(cvRef.current, filename, withWatermark)
      }
    } finally {
      setExporting(false)
      setShowPremiumModal(false)
    }
  }

  const handleUpgrade = () => {
    setIsPremium(true)
    doExport(exportType, false)
  }

  const handleContinueFree = () => {
    doExport(exportType, true)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center gap-6">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
        >
          <Loader2 size={40} className="text-indigo-400" />
        </motion.div>
        <div className="text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Sparkles size={18} className="text-indigo-400" />
            <p className="text-lg font-semibold">AI is crafting your CV...</p>
          </div>
          <p className="text-neutral-500 text-sm">Enhancing content, formatting sections, and optimizing for your profession</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#050505] pt-24 pb-16 px-6">
      <PremiumModal
        isOpen={showPremiumModal}
        onClose={() => setShowPremiumModal(false)}
        onUpgrade={handleUpgrade}
        onContinueFree={handleContinueFree}
        exportType={exportType}
      />

      <div className="max-w-5xl mx-auto">
        <StepIndicator currentStep={4} steps={STEPS} />

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <h1 className="text-3xl font-bold mb-1">Your CV Preview</h1>
              <p className="text-neutral-400 text-sm">
                AI-enhanced and ready to download
                {!isPremium && <span className="text-amber-400/80"> · Free version includes watermark</span>}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 no-print">
              <button
                onClick={() => handleExportClick('image')}
                disabled={exporting}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm hover:bg-white/10 transition-all disabled:opacity-50"
              >
                {exporting && exportType === 'image' ? <Loader2 size={16} className="animate-spin" /> : <Image size={16} />}
                Save as Image
              </button>
              <button
                onClick={() => handleExportClick('pdf')}
                disabled={exporting}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm hover:bg-white/10 transition-all disabled:opacity-50"
              >
                {exporting && exportType === 'pdf' ? <Loader2 size={16} className="animate-spin" /> : <FileText size={16} />}
                Save as PDF
              </button>
              {!isPremium && (
                <button
                  onClick={() => { setExportType('image'); setShowPremiumModal(true) }}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500/20 to-orange-500/20 border border-amber-500/30 text-amber-300 text-sm hover:from-amber-500/30 transition-all"
                >
                  <Crown size={16} />
                  Go Premium
                </button>
              )}
            </div>
          </div>

          {/* CV Preview */}
          <div className="rounded-2xl overflow-hidden border border-white/10 shadow-2xl mb-8">
            <div ref={cvRef} className="cv-print-area">
              {processedCv && (
                <CvTemplateRenderer cv={processedCv} showWatermark={!isPremium} />
              )}
            </div>
          </div>

          <div className="flex justify-between no-print">
            <button
              onClick={() => navigate('/create/template')}
              className="flex items-center gap-2 px-6 py-3 rounded-full border border-white/10 text-neutral-400 hover:text-white hover:border-white/20 transition-all"
            >
              <ArrowLeft size={18} /> Change Template
            </button>
            <button
              onClick={() => navigate('/create')}
              className="flex items-center gap-2 px-6 py-3 rounded-full border border-white/10 text-neutral-400 hover:text-white hover:border-white/20 transition-all"
            >
              Edit Details
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
