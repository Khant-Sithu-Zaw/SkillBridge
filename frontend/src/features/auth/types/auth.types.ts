
export type AccountType = 'USER' | 'FREELANCER'

export interface AccountDetails {
  fullName: string
  email: string
  password: string
  confirmPassword: string
  accountType: AccountType
}

export interface ProfessionalInfo {
  specializations: string[]
  skills: string
  bio: string
  experience: string
  portfolioUrl: string
}

export interface RegistrationData {
  account: AccountDetails
  professional?: ProfessionalInfo
  certificates?: File[]
}
