import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Plus, Sparkles, ArrowRight } from 'lucide-react'
import { useCv } from '../context/CvContext'
import StepIndicator from '../components/StepIndicator'
import type { Education, WorkExperience, Certification } from '../types/cv'

const STEPS = ['Details', 'Profession', 'Template', 'Preview']

export default function CvFormPage() {
  const { cvData, setCvData } = useCv()
  const navigate = useNavigate()

  const addEducation = () => {
    setCvData({
      ...cvData,
      education: [...cvData.education, { institution: '', degree: '', field: '', startDate: '', endDate: '', description: '' }],
    })
  }

  const addExperience = () => {
    setCvData({
      ...cvData,
      workExperience: [...cvData.workExperience, { company: '', position: '', startDate: '', endDate: '', description: '' }],
    })
  }

  const addCertification = () => {
    setCvData({
      ...cvData,
      certifications: [...cvData.certifications, { name: '', issuer: '', date: '' }],
    })
  }

  const updateEducation = (index: number, field: keyof Education, value: string) => {
    const updated = [...cvData.education]
    updated[index] = { ...updated[index], [field]: value }
    setCvData({ ...cvData, education: updated })
  }

  const updateExperience = (index: number, field: keyof WorkExperience, value: string) => {
    const updated = [...cvData.workExperience]
    updated[index] = { ...updated[index], [field]: value }
    setCvData({ ...cvData, workExperience: updated })
  }

  const updateCertification = (index: number, field: keyof Certification, value: string) => {
    const updated = [...cvData.certifications]
    updated[index] = { ...updated[index], [field]: value }
    setCvData({ ...cvData, certifications: updated })
  }

  const handleSkillsChange = (value: string) => {
    setCvData({ ...cvData, skills: value.split(',').map((s) => s.trim()).filter(Boolean) })
  }

  const handleQualitiesChange = (value: string) => {
    setCvData({ ...cvData, qualities: value.split(',').map((s) => s.trim()).filter(Boolean) })
  }

  const handleLanguagesChange = (value: string) => {
    setCvData({ ...cvData, languages: value.split(',').map((s) => s.trim()).filter(Boolean) })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    navigate('/create/profession')
  }

  const inputClass = 'w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-neutral-600 text-sm'
  const labelClass = 'block text-xs font-medium text-neutral-400 mb-1.5 uppercase tracking-wider'

  return (
    <div className="min-h-screen bg-[#050505] pt-24 pb-16 px-6">
      <div className="max-w-3xl mx-auto">
        <StepIndicator currentStep={1} steps={STEPS} />

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center gap-3 mb-2">
            <Sparkles size={20} className="text-indigo-400" />
            <h1 className="text-3xl font-bold">Your CV Details</h1>
          </div>
          <p className="text-neutral-400 mb-8 text-sm">Fill in all your information. Our AI will format it professionally.</p>

          <form onSubmit={handleSubmit} className="space-y-10">
            {/* Personal Info */}
            <section className="glass rounded-2xl p-6">
              <h2 className="text-lg font-semibold mb-5 text-indigo-300">Personal Information</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className={labelClass}>Full Name *</label>
                  <input required className={inputClass} value={cvData.fullName} onChange={(e) => setCvData({ ...cvData, fullName: e.target.value })} placeholder="John Doe" />
                </div>
                <div>
                  <label className={labelClass}>Email *</label>
                  <input required type="email" className={inputClass} value={cvData.email} onChange={(e) => setCvData({ ...cvData, email: e.target.value })} placeholder="john@email.com" />
                </div>
                <div>
                  <label className={labelClass}>Phone</label>
                  <input className={inputClass} value={cvData.phone} onChange={(e) => setCvData({ ...cvData, phone: e.target.value })} placeholder="+1 234 567 8900" />
                </div>
                <div>
                  <label className={labelClass}>Address</label>
                  <input className={inputClass} value={cvData.address} onChange={(e) => setCvData({ ...cvData, address: e.target.value })} placeholder="123 Main Street" />
                </div>
                <div>
                  <label className={labelClass}>City</label>
                  <input className={inputClass} value={cvData.city} onChange={(e) => setCvData({ ...cvData, city: e.target.value })} placeholder="New York" />
                </div>
                <div>
                  <label className={labelClass}>Country</label>
                  <input className={inputClass} value={cvData.country} onChange={(e) => setCvData({ ...cvData, country: e.target.value })} placeholder="United States" />
                </div>
                <div>
                  <label className={labelClass}>Date of Birth</label>
                  <input type="date" className={inputClass} value={cvData.dateOfBirth} onChange={(e) => setCvData({ ...cvData, dateOfBirth: e.target.value })} />
                </div>
                <div>
                  <label className={labelClass}>Marital Status</label>
                  <select className={inputClass} value={cvData.maritalStatus} onChange={(e) => setCvData({ ...cvData, maritalStatus: e.target.value })}>
                    <option value="">Select...</option>
                    <option value="Single">Single</option>
                    <option value="Married">Married</option>
                    <option value="Divorced">Divorced</option>
                    <option value="Prefer not to say">Prefer not to say</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass}>LinkedIn</label>
                  <input className={inputClass} value={cvData.linkedIn} onChange={(e) => setCvData({ ...cvData, linkedIn: e.target.value })} placeholder="linkedin.com/in/johndoe" />
                </div>
                <div>
                  <label className={labelClass}>Website</label>
                  <input className={inputClass} value={cvData.website} onChange={(e) => setCvData({ ...cvData, website: e.target.value })} placeholder="johndoe.com" />
                </div>
              </div>
            </section>

            {/* Summary */}
            <section className="glass rounded-2xl p-6">
              <h2 className="text-lg font-semibold mb-5 text-indigo-300">Professional Summary</h2>
              <textarea
                className={`${inputClass} min-h-[100px] resize-y`}
                value={cvData.summary}
                onChange={(e) => setCvData({ ...cvData, summary: e.target.value })}
                placeholder="Brief overview of your professional background and career goals..."
              />
            </section>

            {/* Work Experience */}
            <section className="glass rounded-2xl p-6">
              <div className="flex justify-between items-center mb-5">
                <h2 className="text-lg font-semibold text-indigo-300">Work Experience</h2>
                <button type="button" onClick={addExperience} className="flex items-center gap-1 text-xs text-indigo-400 hover:text-indigo-300">
                  <Plus size={14} /> Add
                </button>
              </div>
              {cvData.workExperience.map((exp, i) => (
                <div key={i} className="mb-6 pb-6 border-b border-white/5 last:border-0 last:mb-0 last:pb-0">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className={labelClass}>Company</label>
                      <input className={inputClass} value={exp.company} onChange={(e) => updateExperience(i, 'company', e.target.value)} placeholder="Company Name" />
                    </div>
                    <div>
                      <label className={labelClass}>Position</label>
                      <input className={inputClass} value={exp.position} onChange={(e) => updateExperience(i, 'position', e.target.value)} placeholder="Job Title" />
                    </div>
                    <div>
                      <label className={labelClass}>Start Date</label>
                      <input className={inputClass} value={exp.startDate} onChange={(e) => updateExperience(i, 'startDate', e.target.value)} placeholder="Jan 2022" />
                    </div>
                    <div>
                      <label className={labelClass}>End Date</label>
                      <input className={inputClass} value={exp.endDate} onChange={(e) => updateExperience(i, 'endDate', e.target.value)} placeholder="Present" />
                    </div>
                    <div className="sm:col-span-2">
                      <label className={labelClass}>Description</label>
                      <textarea className={`${inputClass} min-h-[80px]`} value={exp.description} onChange={(e) => updateExperience(i, 'description', e.target.value)} placeholder="Describe your responsibilities and achievements..." />
                    </div>
                  </div>
                </div>
              ))}
            </section>

            {/* Education */}
            <section className="glass rounded-2xl p-6">
              <div className="flex justify-between items-center mb-5">
                <h2 className="text-lg font-semibold text-indigo-300">Education</h2>
                <button type="button" onClick={addEducation} className="flex items-center gap-1 text-xs text-indigo-400 hover:text-indigo-300">
                  <Plus size={14} /> Add
                </button>
              </div>
              {cvData.education.map((edu, i) => (
                <div key={i} className="mb-6 pb-6 border-b border-white/5 last:border-0 last:mb-0 last:pb-0">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className={labelClass}>Institution</label>
                      <input className={inputClass} value={edu.institution} onChange={(e) => updateEducation(i, 'institution', e.target.value)} placeholder="University Name" />
                    </div>
                    <div>
                      <label className={labelClass}>Degree</label>
                      <input className={inputClass} value={edu.degree} onChange={(e) => updateEducation(i, 'degree', e.target.value)} placeholder="Bachelor of Science" />
                    </div>
                    <div>
                      <label className={labelClass}>Field of Study</label>
                      <input className={inputClass} value={edu.field} onChange={(e) => updateEducation(i, 'field', e.target.value)} placeholder="Business Administration" />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className={labelClass}>Start</label>
                        <input className={inputClass} value={edu.startDate} onChange={(e) => updateEducation(i, 'startDate', e.target.value)} placeholder="2018" />
                      </div>
                      <div>
                        <label className={labelClass}>End</label>
                        <input className={inputClass} value={edu.endDate} onChange={(e) => updateEducation(i, 'endDate', e.target.value)} placeholder="2022" />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </section>

            {/* Skills & Qualities */}
            <section className="glass rounded-2xl p-6">
              <h2 className="text-lg font-semibold mb-5 text-indigo-300">Skills & Qualities</h2>
              <div className="space-y-4">
                <div>
                  <label className={labelClass}>Skills (comma separated)</label>
                  <input className={inputClass} value={cvData.skills.join(', ')} onChange={(e) => handleSkillsChange(e.target.value)} placeholder="Leadership, Excel, Project Management, Communication" />
                </div>
                <div>
                  <label className={labelClass}>Personal Qualities (comma separated)</label>
                  <input className={inputClass} value={cvData.qualities.join(', ')} onChange={(e) => handleQualitiesChange(e.target.value)} placeholder="Detail-oriented, Team player, Adaptable" />
                </div>
                <div>
                  <label className={labelClass}>Languages (comma separated)</label>
                  <input className={inputClass} value={cvData.languages.join(', ')} onChange={(e) => handleLanguagesChange(e.target.value)} placeholder="English, French, Spanish" />
                </div>
              </div>
            </section>

            {/* Certifications */}
            <section className="glass rounded-2xl p-6">
              <div className="flex justify-between items-center mb-5">
                <h2 className="text-lg font-semibold text-indigo-300">Certifications</h2>
                <button type="button" onClick={addCertification} className="flex items-center gap-1 text-xs text-indigo-400 hover:text-indigo-300">
                  <Plus size={14} /> Add
                </button>
              </div>
              {cvData.certifications.map((cert, i) => (
                <div key={i} className="grid sm:grid-cols-3 gap-4 mb-4">
                  <div>
                    <label className={labelClass}>Name</label>
                    <input className={inputClass} value={cert.name} onChange={(e) => updateCertification(i, 'name', e.target.value)} placeholder="PMP Certification" />
                  </div>
                  <div>
                    <label className={labelClass}>Issuer</label>
                    <input className={inputClass} value={cert.issuer} onChange={(e) => updateCertification(i, 'issuer', e.target.value)} placeholder="PMI" />
                  </div>
                  <div>
                    <label className={labelClass}>Date</label>
                    <input className={inputClass} value={cert.date} onChange={(e) => updateCertification(i, 'date', e.target.value)} placeholder="2023" />
                  </div>
                </div>
              ))}
            </section>

            {/* References */}
            <section className="glass rounded-2xl p-6">
              <h2 className="text-lg font-semibold mb-5 text-indigo-300">References</h2>
              <textarea
                className={`${inputClass} min-h-[80px]`}
                value={cvData.references}
                onChange={(e) => setCvData({ ...cvData, references: e.target.value })}
                placeholder="Available upon request, or list reference contacts..."
              />
            </section>

            <div className="flex justify-end">
              <button
                type="submit"
                className="group flex items-center gap-2 px-8 py-3 rounded-full bg-white text-black font-semibold hover:bg-neutral-200 transition-all"
              >
                Continue to Profession
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  )
}
