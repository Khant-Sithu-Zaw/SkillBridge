
import type { AccountDetails, AccountType } from '../types/auth.types'
import { ChevronDown } from 'lucide-react';
interface AccountDetailsFormProps {
    data: AccountDetails
    onChange: (data: AccountDetails) => void
}

function AccountDetailsForm({
    data,
    onChange,
}: AccountDetailsFormProps) {
    const updateField = <K extends keyof AccountDetails,>(
        field: K,
        value: AccountDetails[K],
    ) => {
        onChange({ ...data, [field]: value })
    }

    return (
        <div className="space-y-5">
            <div>
                <h3 className="text-lg font-semibold text-white">
                    Create your account
                </h3>

                <p className="mt-1 text-sm text-slate-400">
                    Enter your basic account information.
                </p>
            </div>

            {/* Full name */}
            <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                    Full name
                </label>

                <input
                    type="text"
                    value={data.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    placeholder="Enter your full name"
                    autoComplete="name"
                    required
                    minLength={2}
                    className="w-full rounded-lg border border-slate-700 bg-[#111c32] px-4 py-3 text-white outline-none focus:border-blue-500"
                />
            </div>

            {/* Email */}
            <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                    Email address
                </label>

                <input
                    type="email"
                    value={data.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                    className="w-full rounded-lg border border-slate-700 bg-[#111c32] px-4 py-3 text-white outline-none focus:border-blue-500"
                />
            </div>

            {/* Account type */}
            <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                    Account type
                </label>
                <div className="relative">
                    <select
                        value={data.accountType}
                        onChange={(e) =>
                            updateField('accountType', e.target.value as AccountType)
                        }
                        className="w-full rounded-lg border appearance-none border-slate-700 bg-[#111c32] px-4 py-3 text-white outline-none focus:border-blue-500"
                    >
                        <option value="USER">Normal User</option>
                        <option value="FREELANCER">Freelancer</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                </div>
                <p className="mt-2 text-xs text-slate-500">
                    Freelancer accounts require professional verification.
                </p>
            </div>

            {/* Password */}
            <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                    Password
                </label>

                <input
                    type="password"
                    value={data.password}
                    onChange={(e) => updateField('password', e.target.value)}
                    placeholder="Create a password"
                    autoComplete="new-password"
                    required
                    minLength={8}
                    className="w-full rounded-lg border border-slate-700 bg-[#111c32] px-4 py-3 text-white outline-none focus:border-blue-500"
                />

                <p className="mt-1 text-xs text-slate-500">
                    Use at least 8 characters.
                </p>
            </div>

            {/* Confirm password */}
            <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                    Confirm password
                </label>

                <input
                    type="password"
                    value={data.confirmPassword}
                    onChange={(e) =>
                        updateField('confirmPassword', e.target.value)
                    }
                    placeholder="Confirm your password"
                    autoComplete="new-password"
                    required
                    minLength={8}
                    className="w-full rounded-lg border border-slate-700 bg-[#111c32] px-4 py-3 text-white outline-none focus:border-blue-500"
                />

                {data.confirmPassword &&
                    data.password !== data.confirmPassword && (
                        <p className="mt-2 text-xs text-red-400">
                            Passwords do not match.
                        </p>
                    )}
            </div>
        </div>
    )
}

export default AccountDetailsForm
