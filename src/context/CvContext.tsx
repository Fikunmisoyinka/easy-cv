import { createContext, useContext, useState, type ReactNode } from 'react'
import {
  defaultCvData,
  type CvData,
  type Profession,
  type ProcessedCv,
  type TemplateId,
} from '../types/cv'

interface CvContextType {
  cvData: CvData
  setCvData: (data: CvData) => void
  updateCvField: <K extends keyof CvData>(field: K, value: CvData[K]) => void
  profession: Profession | null
  setProfession: (p: Profession) => void
  templateId: TemplateId | null
  setTemplateId: (t: TemplateId) => void
  processedCv: ProcessedCv | null
  setProcessedCv: (cv: ProcessedCv | null) => void
  isPremium: boolean
  setIsPremium: (v: boolean) => void
  userEmail: string
  setUserEmail: (email: string) => void
}

const CvContext = createContext<CvContextType | null>(null)

export function CvProvider({ children }: { children: ReactNode }) {
  const [cvData, setCvData] = useState<CvData>(defaultCvData)
  const [profession, setProfession] = useState<Profession | null>(null)
  const [templateId, setTemplateId] = useState<TemplateId | null>(null)
  const [processedCv, setProcessedCv] = useState<ProcessedCv | null>(null)
  const [isPremium, setIsPremium] = useState(false)
  const [userEmail, setUserEmail] = useState('')

  const updateCvField = <K extends keyof CvData>(field: K, value: CvData[K]) => {
    setCvData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <CvContext.Provider
      value={{
        cvData,
        setCvData,
        updateCvField,
        profession,
        setProfession,
        templateId,
        setTemplateId,
        processedCv,
        setProcessedCv,
        isPremium,
        setIsPremium,
        userEmail,
        setUserEmail,
      }}
    >
      {children}
    </CvContext.Provider>
  )
}

export function useCv() {
  const ctx = useContext(CvContext)
  if (!ctx) throw new Error('useCv must be used within CvProvider')
  return ctx
}
