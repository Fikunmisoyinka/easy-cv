interface StepIndicatorProps {
  currentStep: number
  steps: string[]
}

export default function StepIndicator({ currentStep, steps }: StepIndicatorProps) {
  return (
    <div className="flex items-center justify-center gap-2 mb-10">
      {steps.map((step, i) => (
        <div key={step} className="flex items-center gap-2">
          <div
            className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
              i + 1 === currentStep
                ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                : i + 1 < currentStep
                  ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                  : 'bg-white/5 text-neutral-500 border border-white/5'
            }`}
          >
            <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
              i + 1 <= currentStep ? 'bg-indigo-500 text-white' : 'bg-neutral-700 text-neutral-400'
            }`}>
              {i + 1}
            </span>
            <span className="hidden sm:inline">{step}</span>
          </div>
          {i < steps.length - 1 && (
            <div className={`w-8 h-px ${i + 1 < currentStep ? 'bg-emerald-500/40' : 'bg-white/10'}`} />
          )}
        </div>
      ))}
    </div>
  )
}
