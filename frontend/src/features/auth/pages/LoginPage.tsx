
import { Link } from 'react-router-dom'
import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import AuthLayout from '../components/AuthLayout'

function LoginPage() {
    const [showPassword, setShowPassword] = useState(false)

    return (
        <AuthLayout
            title="Welcome back"
            subtitle="Sign in to continue to your SkillBridge account."
        >
            <form className="space-y-5">

                <div>
                    <label className="mb-2 block text-sm font-medium text-slate-300">
                        Email address
                    </label>
                    <input
                        type="email"
                        placeholder="you@example.com"
                        className="w-full rounded-lg border border-slate-700 bg-[#111c32] px-4 py-3 text-white outline-none transition focus:border-blue-500"
                    />
                </div>

                <div>
                    <div className="mb-2 flex items-center justify-between">
                        <label className="text-sm font-medium text-slate-300">
                            Password
                        </label>

                        <Link
                            to="/forgot-password"
                            className="text-sm text-blue-400 hover:text-blue-300"
                        >
                            Forgot password?
                        </Link>
                    </div>

                    <div className="relative">
                        <input
                            type={showPassword ? 'text' : 'password'}
                            placeholder="Enter your password"
                            className="w-full rounded-lg border border-slate-700 bg-[#111c32] px-4 py-3 pr-12 text-white outline-none focus:border-blue-500"
                        />

                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
                        >
                            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                        </button>
                    </div>
                </div>

                <label className="flex items-center gap-2 text-sm text-slate-400">
                    <input type="checkbox" className="accent-blue-500" />
                    Remember me
                </label>

                <button
                    type="submit"
                    className="w-full rounded-lg bg-blue-600 py-3 font-semibold transition hover:bg-blue-500"
                >
                    Sign in
                </button>

            </form>

            <p className="mt-8 text-center text-sm text-slate-400">
                Don't have an account?{' '}
                <Link to="/register" className="font-medium text-blue-400 hover:text-blue-300">
                    Create account
                </Link>
            </p>
        </AuthLayout>
    )
}

export default LoginPage
