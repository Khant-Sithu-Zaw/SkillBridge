
import type { ReactNode } from 'react'

interface AuthLayoutProps {
    children: ReactNode
    title: string
    subtitle: string
}

function AuthLayout({ children, title, subtitle }: AuthLayoutProps) {
    return (
        <main className="min-h-screen bg-[#0b1120] text-white md:grid md:grid-cols-2">

            {/* Branding */}
            <section className="hidden flex-col justify-between bg-[#111c32] p-12 md:flex">
                <div className="text-2xl font-bold text-blue-400">
                    SkillBridge
                </div>

                <div className="max-w-lg">
                    <h1 className="mb-6 text-5xl font-bold leading-tight">
                        Connect skills.
                        <br />
                        Create opportunities.
                    </h1>

                    <p className="text-lg leading-8 text-slate-400">
                        Share knowledge, solve problems, and connect with
                        people who can help you move forward.
                    </p>
                </div>

                <p className="text-sm text-slate-500">
                    © 2026 SkillBridge. All rights reserved.
                </p>
            </section>

            {/* Form */}
            <section className="flex min-h-screen items-center justify-center px-5 py-10 sm:px-8 md:px-10">
                <div className="w-full max-w-xl">

                    <div className="mb-8 md:hidden">
                        <div className="text-2xl font-bold text-blue-400">
                            SkillBridge
                        </div>
                    </div>

                    <h2 className="mb-2 text-3xl font-bold">
                        {title}
                    </h2>

                    <p className="mb-8 text-slate-400">
                        {subtitle}
                    </p>

                    {children}

                </div>
            </section>

        </main>
    )
}

export default AuthLayout
