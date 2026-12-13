
import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import useRegister  from '../hooks/useRegister'
import AuthLayout from '../components/AuthLayout'
import RegistrationProgress from '../components/RegistrationProgress'
import AccountDetailsForm from '../components/AccountDetailsForm'
import ProfessionalInfoForm from '../components/ProfessionalInfoForm'
import CertificateUploadForm from '../components/CertificateUploadForm'

import type {
    AccountDetails,
    ProfessionalInfo,
} from '../types/auth.types'
import { useWatch } from 'react-hook-form'

const initialAccount: AccountDetails = {
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    accountType: 'NORMAL USER',
}

const initialProfessional: ProfessionalInfo = {
    education: '',
    specializations: [],
    skills: '',
    bio: '',
    experience: [],
    portfolioUrl: '',
    githubUrl: '',
    linkedinUrl: '',
}
function RegisterPage() {
    const [step, setStep] = useState(1)
console.log("step", step)
    const [account, setAccount] =
        useState<AccountDetails>(initialAccount)

    const [professional, setProfessional] =
        useState<ProfessionalInfo>(initialProfessional)

    const [certificates, setCertificates] = useState<File[]>([])

    const [termsAccepted, setTermsAccepted] = useState(false)

    const [error, setError] = useState('')

    const [submitted, setSubmitted] = useState(false)
    const { control, errors } = useRegister()
    const accountType = useWatch({ control, name: 'accountType' })
    const isFreelancer = accountType === 'FREELANCER'
    const totalSteps = isFreelancer ? 3 : 1
    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        setError('')

        // STEP 1: Account details
        if (step === 1) {
            if (account.password !== account.confirmPassword) {
                setError('Your passwords do not match.')
                return
            }

            if (!termsAccepted) {
                setError('Please accept the Terms of Service and Privacy Policy.')
                return
            }

            if (accountType === 'NORMAL USER') {
                setSubmitted(true)
                return
            }

            setStep(2)
            return
        }

        // STEP 2: Professional information
        if (step === 2) {
            if (professional.specializations.length === 0) {
                setError('Please select at least one specialization.')
                return
            }

            setStep(3)
            return
        }

        // STEP 3: Certificate submission
        if (step === 3) {
            if (certificates.length === 0) {
                setError('Please upload at least one supporting document.')
                return
            }

            setSubmitted(true)
        }
    }

    const handleBack = () => {
        setError('')
        setStep((current) => Math.max(current - 1, 1))
    }

    // Registration confirmation
    if (submitted) {
        return (
            <AuthLayout
                title={isFreelancer ? 'Application submitted!' : 'Account created!'}
                subtitle={
                    isFreelancer
                        ? 'Your freelancer verification application has been submitted.'
                        : 'Your SkillBridge registration process is complete.'
                }
            >
                <div className="rounded-xl border border-slate-700 bg-[#111c32] p-6">

                    <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-blue-500/10 text-2xl text-blue-400">
                        ✓
                    </div>

                    {isFreelancer ? (
                        <>
                            <h3 className="text-lg font-semibold text-white">
                                Awaiting administrator review
                            </h3>

                            <p className="mt-3 text-sm leading-6 text-slate-400">
                                Thank you for applying to become a SkillBridge
                                freelancer. Our administration team will review
                                your professional information and supporting documents.
                            </p>

                            <div className="mt-5 rounded-lg border border-amber-500/20 bg-amber-500/5 p-4">
                                <p className="text-sm font-medium text-amber-400">
                                    Verification status: Pending
                                </p>

                                <p className="mt-2 text-xs leading-5 text-slate-400">
                                    Your freelancer privileges will become available
                                    only after your application is approved.
                                </p>
                            </div>
                        </>
                    ) : (
                        <>
                            <h3 className="text-lg font-semibold text-white">
                                Welcome to SkillBridge!
                            </h3>

                            <p className="mt-3 text-sm leading-6 text-slate-400">
                                Your registration information has passed the
                                frontend demo flow. You can proceed to the login page.
                            </p>
                        </>
                    )}

                    <Link
                        to="/login"
                        className="mt-6 block w-full rounded-lg bg-blue-600 py-3 text-center font-semibold text-white transition hover:bg-blue-500"
                    >
                        Go to Login
                    </Link>
                </div>
            </AuthLayout>
        )
    }

    return (
        <AuthLayout
            title="Create your account"
            subtitle="Join SkillBridge and connect with people."
        >
            <RegistrationProgress
                currentStep={step}
                totalSteps={totalSteps}
            />

            <form onSubmit={handleSubmit} className="space-y-6">

                {/* STEP 1 */}
                {step === 1 && (
                    <>
                        <AccountDetailsForm
                            data={account}
                            onChange={setAccount}
                            control={control}
                            errors={errors}
                        />

                        <label className="flex items-start gap-3 text-sm text-slate-400">
                            <input
                                type="checkbox"
                                checked={termsAccepted}
                                onChange={(e) => setTermsAccepted(e.target.checked)}
                                className="mt-1 accent-blue-500"
                            />

                            <span>
                                I agree to the{' '}
                                <a href="/terms" className="text-blue-400 hover:text-blue-300">
                                    Terms of Service
                                </a>{' '}
                                and{' '}
                                <a href="/privacy" className="text-blue-400 hover:text-blue-300">
                                    Privacy Policy
                                </a>.
                            </span>
                        </label>
                    </>
                )}

                {/* STEP 2 */}
                {step === 2 && (
                    <ProfessionalInfoForm
                        data={professional}
                        onChange={setProfessional}
                    />
                )}

                {/* STEP 3 */}
                {step === 3 && (
                    <>
                        <CertificateUploadForm
                            files={certificates}
                            onChange={setCertificates}
                        />

                        <div className="rounded-lg border border-slate-700 bg-[#111c32] p-4">
                            <h4 className="text-sm font-semibold text-white">
                                Application summary
                            </h4>

                            <div className="mt-3 space-y-2 text-sm text-slate-400">
                                <p>
                                    Name: <span className="text-white">{account.fullName}</span>
                                </p>

                                <p>
                                    Email: <span className="text-white">{account.email}</span>
                                </p>

                                <p>
                                    Specializations:{' '}
                                    <span className="text-white">
                                        {professional.specializations.join(', ')}
                                    </span>
                                </p>

                                <p>
                                    Documents: <span className="text-white">{certificates.length} uploaded</span>
                                </p>
                            </div>
                        </div>
                    </>
                )}

                {/* Error message */}
                {error && (
                    <div
                        role="alert"
                        className="rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400"
                    >
                        {error}
                    </div>
                )}

                {/* Navigation */}
                <div className="flex gap-3">

                    {step > 1 && (
                        <button
                            type="button"
                            onClick={handleBack}
                            className="flex-1 rounded-lg border border-slate-700 py-3 font-medium text-slate-300 transition hover:bg-slate-800"
                        >
                            Back
                        </button>
                    )}

                    <button
                        type="submit"
                        className="flex-1 rounded-lg bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-500"
                    >
                        {step === 3
                            ? 'Submit Application'
                            : step === 1 && !isFreelancer
                                ? 'Create Account'
                                : 'Continue'}
                    </button>

                </div>
            </form>

            {step === 1 && (
                <p className="mt-6 text-center text-sm text-slate-400">
                    Already have an account?{' '}
                    <Link
                        to="/login"
                        className="font-medium text-blue-400 hover:text-blue-300"
                    >
                        Sign in
                    </Link>
                </p>
            )}
        </AuthLayout>
    )
}

export default RegisterPage
