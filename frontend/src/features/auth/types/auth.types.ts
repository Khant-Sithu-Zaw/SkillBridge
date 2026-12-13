
export type AccountType = 'NORMAL USER' | 'FREELANCER'

export type AccountTypeOption = { value: AccountType; label: string }
export interface AccountDetails {
  fullName: string
  email: string
  password: string
  confirmPassword: string
  accountType: AccountType
}
export interface Experience{
    id: string
  company: string
  position: string
  startDate: string
  endDate: string
}

export interface ProfessionalInfo {
  education: string
  specializations: string[]
  skills: string
  bio: string
  experience: Experience[]
  portfolioUrl: string
  githubUrl: string
  linkedinUrl: string
}
export interface RegistrationData {
  account: AccountDetails
  professional?: ProfessionalInfo
  certificates?: File[]
}

