"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { auth } from "@/lib/auth"
import type { User } from "@/lib/types"
import { LoginForm } from "./login-form"
import { Loader2 } from "lucide-react"

interface AuthGuardProps {
  children: React.ReactNode
  requiredRole?: User["role"]
}

export function AuthGuard({ children, requiredRole }: AuthGuardProps) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check authentication status on mount
    const currentUser = auth.getCurrentUser()
    setUser(currentUser)
    setIsLoading(false)
  }, [])

  const handleLoginSuccess = () => {
    const currentUser = auth.getCurrentUser()
    setUser(currentUser)
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto text-blue-600" />
          <p className="mt-2 text-slate-600">Loading...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return <LoginForm onLoginSuccess={handleLoginSuccess} />
  }

  if (requiredRole && user.role !== requiredRole && user.role !== "admin") {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="text-center max-w-md">
          <h1 className="text-2xl font-bold text-slate-800 mb-2">Access Denied</h1>
          <p className="text-slate-600 mb-4">
            You don't have permission to access this resource. Required role: {requiredRole}
          </p>
          <button
            onClick={() => {
              auth.logout()
              setUser(null)
            }}
            className="text-blue-600 hover:text-blue-700 underline"
          >
            Sign in with different account
          </button>
        </div>
      </div>
    )
  }

  return <>{children}</>
}
