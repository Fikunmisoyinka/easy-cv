import type { ProcessedCv } from '../types/cv'

interface TemplateProps {
  cv: ProcessedCv
  showWatermark?: boolean
}

function Watermark({ show }: { show?: boolean }) {
  if (!show) return null
  return (
    <div className="watermark-overlay">
      <span>EASY CV</span>
    </div>
  )
}

export function ClassicTemplate({ cv, showWatermark = true }: TemplateProps) {
  return (
    <div className="relative bg-white text-gray-900 p-10 min-h-[1100px] font-sans text-sm leading-relaxed">
      <Watermark show={showWatermark} />
      <header className="border-b-2 border-gray-800 pb-6 mb-6">
        <h1 className="text-3xl font-bold uppercase tracking-wide">{cv.fullName || 'Your Name'}</h1>
        <p className="text-gray-600 mt-2">
          {[cv.email, cv.phone, `${cv.city}${cv.city && cv.country ? ', ' : ''}${cv.country}`].filter(Boolean).join(' · ')}
        </p>
        {(cv.linkedIn || cv.website) && (
          <p className="text-indigo-600 mt-1 text-xs">{[cv.linkedIn, cv.website].filter(Boolean).join(' · ')}</p>
        )}
      </header>

      <section className="mb-6">
        <h2 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Professional Summary</h2>
        <p className="text-gray-700">{cv.aiSummary}</p>
      </section>

      {cv.aiEnhancedExperience.length > 0 && (
        <section className="mb-6">
          <h2 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-3">Work Experience</h2>
          {cv.aiEnhancedExperience.map((exp, i) => (
            <div key={i} className="mb-4">
              <div className="flex justify-between items-baseline">
                <h3 className="font-bold">{exp.position}</h3>
                <span className="text-xs text-gray-500">{exp.startDate} – {exp.endDate || 'Present'}</span>
              </div>
              <p className="text-indigo-700 font-medium text-xs">{exp.company}</p>
              {exp.description && <p className="text-gray-600 mt-1">{exp.description}</p>}
            </div>
          ))}
        </section>
      )}

      {cv.education.filter(e => e.institution).length > 0 && (
        <section className="mb-6">
          <h2 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-3">Education</h2>
          {cv.education.filter(e => e.institution).map((edu, i) => (
            <div key={i} className="mb-3">
              <div className="flex justify-between">
                <h3 className="font-bold">{edu.degree}{edu.field ? ` in ${edu.field}` : ''}</h3>
                <span className="text-xs text-gray-500">{edu.startDate} – {edu.endDate}</span>
              </div>
              <p className="text-indigo-700 text-xs">{edu.institution}</p>
            </div>
          ))}
        </section>
      )}

      <div className="grid grid-cols-2 gap-6">
        {cv.aiEnhancedSkills.length > 0 && (
          <section>
            <h2 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Skills</h2>
            <ul className="flex flex-wrap gap-1">
              {cv.aiEnhancedSkills.map((s, i) => (
                <li key={i} className="bg-gray-100 px-2 py-0.5 rounded text-xs">{s}</li>
              ))}
            </ul>
          </section>
        )}
        {cv.certifications.filter(c => c.name).length > 0 && (
          <section>
            <h2 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Certifications</h2>
            {cv.certifications.filter(c => c.name).map((c, i) => (
              <p key={i} className="text-xs text-gray-700">{c.name} — {c.issuer} ({c.date})</p>
            ))}
          </section>
        )}
      </div>
    </div>
  )
}

export function ModernTemplate({ cv, showWatermark = true }: TemplateProps) {
  return (
    <div className="relative bg-white text-gray-900 min-h-[1100px] font-sans text-sm flex">
      <Watermark show={showWatermark} />
      <aside className="w-1/3 bg-indigo-700 text-white p-8">
        <h1 className="text-2xl font-bold mb-1">{cv.fullName || 'Your Name'}</h1>
        <p className="text-indigo-200 text-xs mb-6">{cv.profession.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}</p>

        <div className="space-y-4 text-xs">
          {cv.email && <p><span className="text-indigo-300 block mb-0.5">Email</span>{cv.email}</p>}
          {cv.phone && <p><span className="text-indigo-300 block mb-0.5">Phone</span>{cv.phone}</p>}
          {(cv.city || cv.country) && <p><span className="text-indigo-300 block mb-0.5">Location</span>{[cv.city, cv.country].filter(Boolean).join(', ')}</p>}
        </div>

        {cv.aiEnhancedSkills.length > 0 && (
          <div className="mt-8">
            <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-300 mb-3">Skills</h2>
            <ul className="space-y-1">
              {cv.aiEnhancedSkills.map((s, i) => (
                <li key={i} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-300" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        )}

        {cv.languages.length > 0 && (
          <div className="mt-6">
            <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-300 mb-2">Languages</h2>
            {cv.languages.map((l, i) => <p key={i}>{l}</p>)}
          </div>
        )}
      </aside>

      <main className="flex-1 p-8">
        <section className="mb-6">
          <h2 className="text-indigo-700 font-bold text-lg mb-2 border-b border-indigo-100 pb-1">About</h2>
          <p className="text-gray-700 leading-relaxed">{cv.aiSummary}</p>
        </section>

        {cv.aiEnhancedExperience.length > 0 && (
          <section className="mb-6">
            <h2 className="text-indigo-700 font-bold text-lg mb-3 border-b border-indigo-100 pb-1">Experience</h2>
            {cv.aiEnhancedExperience.map((exp, i) => (
              <div key={i} className="mb-4 pl-4 border-l-2 border-indigo-200">
                <h3 className="font-bold">{exp.position}</h3>
                <p className="text-indigo-600 text-xs">{exp.company} · {exp.startDate} – {exp.endDate || 'Present'}</p>
                {exp.description && <p className="text-gray-600 mt-1">{exp.description}</p>}
              </div>
            ))}
          </section>
        )}

        {cv.education.filter(e => e.institution).length > 0 && (
          <section>
            <h2 className="text-indigo-700 font-bold text-lg mb-3 border-b border-indigo-100 pb-1">Education</h2>
            {cv.education.filter(e => e.institution).map((edu, i) => (
              <div key={i} className="mb-3">
                <h3 className="font-bold">{edu.degree}</h3>
                <p className="text-gray-500 text-xs">{edu.institution} · {edu.startDate} – {edu.endDate}</p>
              </div>
            ))}
          </section>
        )}
      </main>
    </div>
  )
}

export function MinimalTemplate({ cv, showWatermark = true }: TemplateProps) {
  return (
    <div className="relative bg-white text-gray-900 p-12 min-h-[1100px] font-sans text-sm max-w-none">
      <Watermark show={showWatermark} />
      <header className="mb-10">
        <h1 className="text-4xl font-light tracking-tight">{cv.fullName || 'Your Name'}</h1>
        <p className="text-gray-400 mt-3 text-xs tracking-wide">
          {[cv.email, cv.phone, cv.city, cv.country].filter(Boolean).join('  /  ')}
        </p>
      </header>

      <section className="mb-8">
        <p className="text-gray-600 leading-loose">{cv.aiSummary}</p>
      </section>

      {cv.aiEnhancedExperience.length > 0 && (
        <section className="mb-8">
          <h2 className="text-[10px] uppercase tracking-[0.3em] text-gray-400 mb-4">Experience</h2>
          {cv.aiEnhancedExperience.map((exp, i) => (
            <div key={i} className="mb-5 grid grid-cols-[120px_1fr] gap-4">
              <span className="text-xs text-gray-400">{exp.startDate}–{exp.endDate || 'Now'}</span>
              <div>
                <h3 className="font-medium">{exp.position}</h3>
                <p className="text-gray-400 text-xs">{exp.company}</p>
                {exp.description && <p className="text-gray-600 mt-1">{exp.description}</p>}
              </div>
            </div>
          ))}
        </section>
      )}

      {cv.education.filter(e => e.institution).length > 0 && (
        <section className="mb-8">
          <h2 className="text-[10px] uppercase tracking-[0.3em] text-gray-400 mb-4">Education</h2>
          {cv.education.filter(e => e.institution).map((edu, i) => (
            <div key={i} className="mb-3 grid grid-cols-[120px_1fr] gap-4">
              <span className="text-xs text-gray-400">{edu.startDate}–{edu.endDate}</span>
              <div>
                <h3 className="font-medium">{edu.degree}</h3>
                <p className="text-gray-400 text-xs">{edu.institution}</p>
              </div>
            </div>
          ))}
        </section>
      )}

      {cv.aiEnhancedSkills.length > 0 && (
        <section>
          <h2 className="text-[10px] uppercase tracking-[0.3em] text-gray-400 mb-3">Skills</h2>
          <p className="text-gray-600">{cv.aiEnhancedSkills.join(' · ')}</p>
        </section>
      )}
    </div>
  )
}

export function ExecutiveTemplate({ cv, showWatermark = true }: TemplateProps) {
  return (
    <div className="relative bg-white text-gray-900 min-h-[1100px] font-sans text-sm">
      <Watermark show={showWatermark} />
      <header className="bg-gray-900 text-white p-10">
        <h1 className="text-3xl font-serif font-bold">{cv.fullName || 'Your Name'}</h1>
        <div className="flex flex-wrap gap-6 mt-4 text-xs text-gray-300">
          {cv.email && <span>{cv.email}</span>}
          {cv.phone && <span>{cv.phone}</span>}
          {(cv.city || cv.country) && <span>{[cv.city, cv.country].filter(Boolean).join(', ')}</span>}
        </div>
      </header>

      <div className="p-10">
        <section className="mb-8">
          <h2 className="text-xs font-bold uppercase tracking-widest text-amber-600 mb-3 flex items-center gap-2">
            <span className="w-8 h-px bg-amber-600" /> Executive Summary
          </h2>
          <p className="text-gray-700 leading-relaxed text-base">{cv.aiSummary}</p>
        </section>

        {cv.aiEnhancedExperience.length > 0 && (
          <section className="mb-8">
            <h2 className="text-xs font-bold uppercase tracking-widest text-amber-600 mb-4 flex items-center gap-2">
              <span className="w-8 h-px bg-amber-600" /> Professional Experience
            </h2>
            {cv.aiEnhancedExperience.map((exp, i) => (
              <div key={i} className="mb-5 pb-5 border-b border-gray-100 last:border-0">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-base">{exp.position}</h3>
                    <p className="text-amber-700 font-medium">{exp.company}</p>
                  </div>
                  <span className="text-xs text-gray-400 whitespace-nowrap">{exp.startDate} – {exp.endDate || 'Present'}</span>
                </div>
                {exp.description && <p className="text-gray-600 mt-2">{exp.description}</p>}
              </div>
            ))}
          </section>
        )}

        <div className="grid grid-cols-2 gap-8">
          {cv.education.filter(e => e.institution).length > 0 && (
            <section>
              <h2 className="text-xs font-bold uppercase tracking-widest text-amber-600 mb-3">Education</h2>
              {cv.education.filter(e => e.institution).map((edu, i) => (
                <div key={i} className="mb-3">
                  <h3 className="font-bold">{edu.degree}</h3>
                  <p className="text-gray-500 text-xs">{edu.institution}</p>
                </div>
              ))}
            </section>
          )}
          {cv.aiEnhancedSkills.length > 0 && (
            <section>
              <h2 className="text-xs font-bold uppercase tracking-widest text-amber-600 mb-3">Core Competencies</h2>
              <div className="grid grid-cols-2 gap-1">
                {cv.aiEnhancedSkills.map((s, i) => (
                  <p key={i} className="text-gray-700 text-xs">▸ {s}</p>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  )
}

export function CreativeTemplate({ cv, showWatermark = true }: TemplateProps) {
  return (
    <div className="relative bg-gradient-to-br from-violet-50 to-indigo-50 text-gray-900 min-h-[1100px] font-sans text-sm">
      <Watermark show={showWatermark} />
      <div className="p-10">
        <header className="mb-8">
          <div className="inline-block px-4 py-1 bg-violet-600 text-white text-xs font-bold uppercase tracking-widest rounded-full mb-4">
            CV / Resume
          </div>
          <h1 className="text-4xl font-black bg-gradient-to-r from-violet-700 to-indigo-600 bg-clip-text text-transparent">
            {cv.fullName || 'Your Name'}
          </h1>
          <p className="text-gray-500 mt-2">{[cv.email, cv.phone].filter(Boolean).join(' · ')}</p>
        </header>

        <div className="bg-white rounded-2xl p-6 shadow-sm mb-6">
          <h2 className="text-violet-600 font-bold mb-2">✦ About Me</h2>
          <p className="text-gray-700">{cv.aiSummary}</p>
        </div>

        {cv.aiEnhancedExperience.length > 0 && (
          <div className="bg-white rounded-2xl p-6 shadow-sm mb-6">
            <h2 className="text-violet-600 font-bold mb-4">✦ Experience</h2>
            {cv.aiEnhancedExperience.map((exp, i) => (
              <div key={i} className="mb-4 last:mb-0 flex gap-4">
                <div className="w-2 h-2 rounded-full bg-violet-400 mt-2 shrink-0" />
                <div>
                  <h3 className="font-bold">{exp.position} <span className="text-gray-400 font-normal">@ {exp.company}</span></h3>
                  <p className="text-xs text-violet-500">{exp.startDate} – {exp.endDate || 'Present'}</p>
                  {exp.description && <p className="text-gray-600 mt-1">{exp.description}</p>}
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="grid grid-cols-2 gap-4">
          {cv.aiEnhancedSkills.length > 0 && (
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h2 className="text-violet-600 font-bold mb-3">✦ Skills</h2>
              <div className="flex flex-wrap gap-2">
                {cv.aiEnhancedSkills.map((s, i) => (
                  <span key={i} className="px-3 py-1 bg-violet-100 text-violet-700 rounded-full text-xs font-medium">{s}</span>
                ))}
              </div>
            </div>
          )}
          {cv.education.filter(e => e.institution).length > 0 && (
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h2 className="text-violet-600 font-bold mb-3">✦ Education</h2>
              {cv.education.filter(e => e.institution).map((edu, i) => (
                <div key={i} className="mb-2">
                  <h3 className="font-bold text-sm">{edu.degree}</h3>
                  <p className="text-gray-500 text-xs">{edu.institution}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export function CvTemplateRenderer({ cv, showWatermark = true }: TemplateProps) {
  switch (cv.templateId) {
    case 'modern': return <ModernTemplate cv={cv} showWatermark={showWatermark} />
    case 'minimal': return <MinimalTemplate cv={cv} showWatermark={showWatermark} />
    case 'executive': return <ExecutiveTemplate cv={cv} showWatermark={showWatermark} />
    case 'creative': return <CreativeTemplate cv={cv} showWatermark={showWatermark} />
    default: return <ClassicTemplate cv={cv} showWatermark={showWatermark} />
  }
}
