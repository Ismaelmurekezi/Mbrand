export interface User {
  _id?: string
  email: string
  password: string
  name: string
  role: "admin" | "user"
  bio?: string
  phone?: string
  socialLinks?: {
    github?: string
    dribbble?: string
    behance?: string
    linkedin?: string
  }
  education?: Array<{
    program: string
    organization: string
    startDate: string
    endDate: string
    description?: string
  }>
  certifications?: Array<{
    name: string
    organization: string
    date: string
    url?: string
  }>
  skills?: string[]
  createdAt: Date
  updatedAt: Date
}

export interface CreateUserData {
  email: string
  password: string
  name: string
  role?: "admin" | "user"
  bio?: string
  phone?: string
  socialLinks?: User["socialLinks"]
  education?: User["education"]
  certifications?: User["certifications"]
  skills?: string[]
}
