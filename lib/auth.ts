// Client-side authentication simulation for Legal Metrology Compliance Checker

import type { User } from "./types"

// Mock authentication state
let currentUser: User | null = null

// Mock users for demonstration
const mockUsers: User[] = [
  {
    id: "1",
    email: "admin@metrology.gov.in",
    name: "Dr. Rajesh Kumar",
    role: "admin",
    department: "Legal Metrology Department",
    createdAt: new Date("2024-01-15"),
    lastLogin: new Date(),
  },
  {
    id: "2",
    email: "inspector@metrology.gov.in",
    name: "Priya Sharma",
    role: "inspector",
    department: "Consumer Affairs",
    createdAt: new Date("2024-02-10"),
    lastLogin: new Date(),
  },
  {
    id: "3",
    email: "agent@metrology.gov.in",
    name: "Amit Singh",
    role: "agent",
    department: "E-commerce Compliance",
    createdAt: new Date("2024-03-05"),
    lastLogin: new Date(),
  },
]

// Simulated authentication functions
export const auth = {
  // Mock login function
  async login(email: string, password: string): Promise<{ user: User | null; error?: string }> {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const user = mockUsers.find((u) => u.email === email)

    if (!user) {
      return { user: null, error: "Invalid email or password" }
    }

    // Mock password validation (in real app, this would be secure)
    if (password !== "demo123") {
      return { user: null, error: "Invalid email or password" }
    }

    currentUser = { ...user, lastLogin: new Date() }

    // Store in localStorage for persistence
    localStorage.setItem("lmc_user", JSON.stringify(currentUser))

    return { user: currentUser }
  },

  // Get current user
  getCurrentUser(): User | null {
    if (currentUser) return currentUser

    // Try to restore from localStorage
    const stored = localStorage.getItem("lmc_user")
    if (stored) {
      currentUser = JSON.parse(stored)
      return currentUser
    }

    return null
  },

  // Mock logout function
  async logout(): Promise<void> {
    currentUser = null
    localStorage.removeItem("lmc_user")
  },

  // Check if user is authenticated
  isAuthenticated(): boolean {
    return this.getCurrentUser() !== null
  },

  // Check user role
  hasRole(role: User["role"]): boolean {
    const user = this.getCurrentUser()
    return user?.role === role
  },

  // Check if user has admin privileges
  isAdmin(): boolean {
    return this.hasRole("admin")
  },
}
