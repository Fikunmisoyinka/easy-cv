import type { CvData, Profession, ProcessedCv, WorkExperience } from '../types/cv'

const professionKeywords: Record<Profession, string[]> = {
  student: ['motivated', 'quick learner', 'academic excellence', 'research', 'team collaboration'],
  doctor: ['patient care', 'clinical diagnosis', 'medical research', 'healthcare compliance', 'EMR systems'],
  'software-engineer': ['full-stack development', 'system design', 'agile methodology', 'code quality', 'DevOps'],
  'business-analyst': ['data-driven insights', 'stakeholder management', 'process optimization', 'KPI tracking', 'requirements gathering'],
  marketing: ['brand strategy', 'digital campaigns', 'SEO/SEM', 'content marketing', 'ROI optimization'],
  finance: ['financial modeling', 'budget forecasting', 'regulatory compliance', 'risk assessment', 'audit preparation'],
  teacher: ['curriculum development', 'student engagement', 'classroom management', 'assessment design', 'differentiated instruction'],
  lawyer: ['legal research', 'case management', 'contract negotiation', 'regulatory compliance', 'litigation support'],
  designer: ['visual design', 'user experience', 'design systems', 'prototyping', 'brand identity'],
  other: ['professional excellence', 'cross-functional collaboration', 'problem solving', 'communication', 'leadership'],
}

const professionTitles: Record<Profession, string> = {
  student: 'Emerging Professional',
  doctor: 'Medical Professional',
  'software-engineer': 'Software Engineer',
  'business-analyst': 'Business Analyst',
  marketing: 'Marketing Professional',
  finance: 'Finance Professional',
  teacher: 'Educator',
  lawyer: 'Legal Professional',
  designer: 'Creative Designer',
  other: 'Professional',
}

function enhanceDescription(desc: string, profession: Profession): string {
  if (!desc.trim()) return ''
  const trimmed = desc.trim()
  if (trimmed.endsWith('.')) return trimmed
  const keywords = professionKeywords[profession]
  const hasActionVerb = /^(Led|Managed|Developed|Created|Implemented|Designed|Analyzed|Coordinated|Achieved|Delivered)/i.test(trimmed)
  if (hasActionVerb) return trimmed.endsWith('.') ? trimmed : `${trimmed}.`
  return `${trimmed}, demonstrating ${keywords[0]} and ${keywords[1]}.`
}

function generateAiSummary(data: CvData, profession: Profession): string {
  const title = professionTitles[profession]
  const keywords = professionKeywords[profession]
  const yearsExp = data.workExperience.filter((w) => w.company.trim()).length
  const topSkills = data.skills.slice(0, 4).join(', ') || keywords.slice(0, 3).join(', ')

  const parts = [
    `${title} with ${yearsExp > 0 ? `${yearsExp}+ years of` : 'strong'} experience in ${keywords.slice(0, 2).join(' and ')}.`,
    data.summary.trim()
      ? data.summary.trim()
      : `Proven track record in delivering results through ${keywords[2]} and ${keywords[3]}.`,
    `Core competencies include ${topSkills}.`,
    `Seeking opportunities to leverage expertise in the ${profession === 'student' ? 'business sector' : 'professional landscape'} and drive meaningful impact.`,
  ]

  return parts.join(' ')
}

function enhanceSkills(skills: string[], profession: Profession): string[] {
  const keywords = professionKeywords[profession]
  const existing = skills.map((s) => s.trim()).filter(Boolean)
  const suggested = keywords.filter((k) => !existing.some((e) => e.toLowerCase().includes(k.toLowerCase())))
  return [...existing, ...suggested.slice(0, Math.max(0, 5 - existing.length))]
}

function enhanceExperience(experiences: WorkExperience[], profession: Profession): WorkExperience[] {
  return experiences
    .filter((e) => e.company.trim() || e.position.trim())
    .map((exp) => ({
      ...exp,
      description: enhanceDescription(exp.description, profession),
    }))
}

export async function processCvWithAi(
  data: CvData,
  profession: Profession,
  templateId: ProcessedCv['templateId']
): Promise<ProcessedCv> {
  await new Promise((resolve) => setTimeout(resolve, 1800))

  return {
    ...data,
    profession,
    templateId,
    aiSummary: generateAiSummary(data, profession),
    aiEnhancedSkills: enhanceSkills(data.skills, profession),
    aiEnhancedExperience: enhanceExperience(data.workExperience, profession),
  }
}

export function getAiSuggestions(field: string, value: string, profession: Profession): string {
  const keywords = professionKeywords[profession]
  switch (field) {
    case 'summary':
      return `Results-driven ${professionTitles[profession].toLowerCase()} with expertise in ${keywords.slice(0, 2).join(' and ')}. Committed to delivering measurable outcomes and professional excellence.`
    case 'skills':
      return keywords.slice(0, 5).join(', ')
    default:
      return value
  }
}
