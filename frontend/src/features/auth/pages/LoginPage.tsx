
import { Link } from 'react-router-dom'
import { useState } from 'react'
import AuthLayout from '../components/AuthLayout'
import Button from '../../../components/ui/Button'
import Input from '../../../components/ui/Input'

function LoginPage() {
    const [showPassword, setShowPassword] = useState(false)

    return (
        <AuthLayout
            title="Welcome back"
            subtitle="Sign in to continue to your SkillBridge account."
        >
            <form className="space-y-5">

                <Input
                    label="Email address"
                    type="email"
                    placeholder="you@example.com"
                />

                <Input
                    label="Password"
                    type={showPassword ? 'text' : 'password'}
                    showPassword={showPassword}
                    setShowPassword={setShowPassword}
                />
                <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 text-sm text-slate-400">
                    <input type="checkbox" className="accent-blue-500" />
                    Remember me
                </label>
                <Link
                    to="/forgot-password"
                    className="text-sm text-blue-400 hover:text-blue-300"
                >
                    Forgot password?
                    </Link>
                    </div>
                <Button variant="primary">
                    Sign in
                </Button>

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
