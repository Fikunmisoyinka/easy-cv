export interface Education {
  institution: string
  degree: string
  field: string
  startDate: string
  endDate: string
  description: string
}

export interface WorkExperience {
  company: string
  position: string
  startDate: string
  endDate: string
  description: string
}

export interface Certification {
  name: string
  issuer: string
  date: string
}

export interface CvData {
  fullName: string
  email: string
  phone: string
  address: string
  city: string
  country: string
  dateOfBirth: string
  maritalStatus: string
  linkedIn: string
  website: string
  summary: string
  education: Education[]
  workExperience: WorkExperience[]
  skills: string[]
  qualities: string[]
  certifications: Certification[]
  languages: string[]
  references: string
}

export type Profession =
  | 'student'
  | 'doctor'
  | 'software-engineer'
  | 'business-analyst'
  | 'marketing'
  | 'finance'
  | 'teacher'
  | 'lawyer'
  | 'designer'
  | 'other'

export type TemplateId = 'classic' | 'modern' | 'minimal' | 'executive' | 'creative'

export interface ProcessedCv extends CvData {
  profession: Profession
  templateId: TemplateId
  aiSummary: string
  aiEnhancedSkills: string[]
  aiEnhancedExperience: WorkExperience[]
}

export const defaultCvData: CvData = {
  fullName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  country: '',
  dateOfBirth: '',
  maritalStatus: '',
  linkedIn: '',
  website: '',
  summary: '',
  education: [{ institution: '', degree: '', field: '', startDate: '', endDate: '', description: '' }],
  workExperience: [{ company: '', position: '', startDate: '', endDate: '', description: '' }],
  skills: [],
  qualities: [],
  certifications: [{ name: '', issuer: '', date: '' }],
  languages: [],
  references: '',
}

export const professions: { id: Profession; label: string; icon: string; description: string }[] = [
  { id: 'student', label: 'Student', icon: '🎓', description: 'Entry-level CV for internships and graduate roles' },
  { id: 'doctor', label: 'Doctor / Medical', icon: '⚕️', description: 'Clinical experience, certifications, and specializations' },
  { id: 'software-engineer', label: 'Software Engineer', icon: '💻', description: 'Technical skills, projects, and engineering experience' },
  { id: 'business-analyst', label: 'Business Analyst', icon: '📊', description: 'Analytics, strategy, and business impact' },
  { id: 'marketing', label: 'Marketing', icon: '📣', description: 'Campaigns, brand growth, and digital marketing' },
  { id: 'finance', label: 'Finance / Accounting', icon: '💰', description: 'Financial analysis, compliance, and reporting' },
  { id: 'teacher', label: 'Teacher / Educator', icon: '📚', description: 'Curriculum, classroom management, and education' },
  { id: 'lawyer', label: 'Lawyer / Legal', icon: '⚖️', description: 'Case work, legal research, and compliance' },
  { id: 'designer', label: 'Designer', icon: '🎨', description: 'Portfolio, creative work, and design systems' },
  { id: 'other', label: 'Other Profession', icon: '✨', description: 'Flexible format for any industry' },
]

export const templates: { id: TemplateId; name: string; description: string; preview: string }[] = [
  { id: 'classic', name: 'Classic Professional', description: 'Timeless two-column layout trusted by recruiters', preview: 'classic' },
  { id: 'modern', name: 'Modern Edge', description: 'Bold headers with clean typography and accent colors', preview: 'modern' },
  { id: 'minimal', name: 'Minimal Clean', description: 'Whitespace-focused design for maximum clarity', preview: 'minimal' },
  { id: 'executive', name: 'Executive', description: 'Premium layout for senior leadership roles', preview: 'executive' },
  { id: 'creative', name: 'Creative Bold', description: 'Stand-out design for creative industries', preview: 'creative' },
]
