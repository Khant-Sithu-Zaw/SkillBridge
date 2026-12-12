
interface RegistrationProgressProps {
    currentStep: number
    totalSteps: number
}

const steps = [
    'Account Details',
    'Professional Info',
    'Verification',
]

function RegistrationProgress({
    currentStep,
    totalSteps,
}: RegistrationProgressProps) {
    const visibleSteps = steps.slice(0, totalSteps)

    return (
        <div className="mb-8">
            <div className="mb-4 flex items-center justify-between">
                <span className="text-sm font-medium text-blue-400">
                    Step {currentStep} of {totalSteps}
                </span>

                <span className="text-sm text-slate-400">
                    {visibleSteps[currentStep - 1]}
                </span>
            </div>

            <div className="flex gap-2">
                {visibleSteps.map((step, index) => {
                    const stepNumber = index + 1
                    const isCompleted = stepNumber < currentStep
                    const isCurrent = stepNumber === currentStep

                    return (
                        <div key={step} className="flex-1">
                            <div
                                className={`h-1.5 rounded-full transition-colors ${isCompleted || isCurrent
                                    ? 'bg-blue-500'
                                    : 'bg-slate-700'
                                    }`}
                            />

                            <p
                                className={`mt-2 hidden text-xs sm:block ${isCurrent ? 'text-blue-400' : 'text-slate-500'
                                    }`}
                            >
                                {step}
                            </p>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default RegistrationProgress
