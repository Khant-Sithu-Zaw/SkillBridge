
import { Link } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout'

function ForgotPasswordPage() {
    return (
        <AuthLayout
            title="Forgot password?"
            subtitle="Enter your email address and we'll help you reset your password."
        >
            <form className="space-y-5">
                <div>
                    <label className="mb-2 block text-sm font-medium text-slate-300">
                        Email address
                    </label>

                    <input
                        type="email"
                        placeholder="you@example.com"
                        className="w-full rounded-lg border border-slate-700 bg-[#111c32] px-4 py-3 text-white outline-none focus:border-blue-500"
                    />
                </div>

                <button
                    type="submit"
                    className="w-full rounded-lg bg-blue-600 py-3 font-semibold transition hover:bg-blue-500"
                >
                    Send reset link
                </button>
            </form>

            <p className="mt-8 text-center text-sm text-slate-400">
                Remember your password?{' '}
                <Link to="/login" className="text-blue-400 hover:text-blue-300">
                    Back to login
                </Link>
            </p>
        </AuthLayout>
    )
}

export default ForgotPasswordPage
