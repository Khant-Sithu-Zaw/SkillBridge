
import Input from '../../../components/ui/Input';
import type { AccountDetails,  AccountTypeOption } from '../types/auth.types'
import { Controller } from 'react-hook-form';
import ComboBox from '../../../components/ui/ComboBox';
import { useState } from 'react';
interface AccountDetailsFormProps {
    data: AccountDetails
    onChange: (data: AccountDetails) => void
    control: any,
    errors: any,
}

function AccountDetailsForm({
    data,
    onChange,
    control,
    errors,
}: AccountDetailsFormProps) {
    const updateField = <K extends keyof AccountDetails,>(
        field: K,
        value: AccountDetails[K],
    ) => {
        onChange({ ...data, [field]: value })
    }
    const accountTypes: AccountTypeOption[] = [
        { value: 'FREELANCER', label: 'Freelancer' },
        { value: 'NORMAL USER', label: 'Normal User' },
    ]
    const [showPassword, setShowPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)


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
            <Input
                label="Full name"
                placeholder="Enter your full name"
                autoComplete="name"
                required
                minLength={2}
            />
            {/* Email */}
            <Input
                label="Email address"
                placeholder="you@example.com"
                autoComplete="email"
                required
                type="email"
                
            />

            {/* Account type */}
            <Controller
                name="accountType"
                control={control}
                rules={{ required: "Account type is required." }}
                render={({ field }) => (
                    <ComboBox
                        label="Account Type"
                        options={accountTypes}
                        placeholder="Select account type"
                        value={field.value ?? ""}
                        onChange={field.onChange}

                        error={errors.accountType?.message}
                    />
                )}
            />
            <p className="text-xs text-slate-500">
                Freelancer accounts require professional verification.
            </p>
            {/* Password */}
            <Input
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                label="Password"
                required
                showPassword={showPassword}
                setShowPassword={setShowPassword}
            />

            {/* Confirm password */}
            <Input
                type={showConfirmPassword ? 'text' : 'password'}
                placeholder="Confirm your password"
                label="Confirm Password"
                required
                showPassword={showConfirmPassword}
                setShowPassword={setShowConfirmPassword}
            />
        </div>
    )
}

export default AccountDetailsForm
