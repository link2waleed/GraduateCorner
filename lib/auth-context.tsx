"use client"

import { createContext, useContext, useState, useCallback, type ReactNode } from "react"
import type { User, UserType } from "@/lib/data/types"
import { users } from "@/lib/data/users"

interface AuthContextType {
  user: User | null
  isLoggedIn: boolean
  login: (email: string, password: string, type: UserType) => boolean
  adminLogin: (email: string, password: string) => boolean
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

const mockCredentials: Record<string, { email: string; userId: string }> = {
  student: { email: "sarah@student.edu", userId: "u1" },
  university: { email: "contact@tum.de", userId: "u2" },
  company: { email: "careers@siemens.com", userId: "u4" },
  admin: { email: "admin@graduatecorner.com", userId: "u7" },
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)

  const login = useCallback((email: string, _password: string, type: UserType): boolean => {
    const cred = mockCredentials[type]
    if (cred && email === cred.email) {
      const foundUser = users.find((u) => u.id === cred.userId)
      if (foundUser) {
        setUser(foundUser)
        return true
      }
    }
    // Allow any email for demo purposes
    const demoUser: User = {
      id: `demo-${type}`,
      name: type === "student" ? "Demo Student" : type === "university" ? "Demo University" : "Demo Company",
      email,
      type,
      organization: type !== "student" ? `Demo ${type.charAt(0).toUpperCase() + type.slice(1)}` : undefined,
      createdAt: new Date().toISOString(),
    }
    setUser(demoUser)
    return true
  }, [])

  const adminLogin = useCallback((email: string, _password: string): boolean => {
    if (email === mockCredentials.admin.email) {
      const adminUser = users.find((u) => u.id === mockCredentials.admin.userId)
      if (adminUser) {
        setUser(adminUser)
        return true
      }
    }
    return false
  }, [])

  const logout = useCallback(() => {
    setUser(null)
  }, [])

  return (
    <AuthContext.Provider value={{ user, isLoggedIn: !!user, login, adminLogin, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
