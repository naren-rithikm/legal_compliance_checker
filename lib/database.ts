// Mock database operations for development
import {
  type User,
  type Product,
  type ComplianceRule,
  type ComplianceCheck,
  type ComplianceReport,
  mockUsers,
  mockProducts,
  mockComplianceRules,
  mockComplianceChecks,
  mockComplianceReports,
} from "./types"

// In-memory storage for development
const users = [...mockUsers]
const products = [...mockProducts]
const complianceRules = [...mockComplianceRules]
const complianceChecks = [...mockComplianceChecks]
const complianceReports = [...mockComplianceReports]

export const db = {
  // User operations
  users: {
    findById: async (id: string): Promise<User | null> => {
      return users.find((u) => u.id === id) || null
    },
    findByEmail: async (email: string): Promise<User | null> => {
      return users.find((u) => u.email === email) || null
    },
    create: async (user: Omit<User, "id">): Promise<User> => {
      const newUser = { ...user, id: Date.now().toString() }
      users.push(newUser)
      return newUser
    },
  },

  // Product operations
  products: {
    findAll: async (): Promise<Product[]> => {
      return [...products]
    },
    findById: async (id: string): Promise<Product | null> => {
      return products.find((p) => p.id === id) || null
    },
    create: async (product: Omit<Product, "id">): Promise<Product> => {
      const newProduct = { ...product, id: Date.now().toString() }
      products.push(newProduct)
      return newProduct
    },
    updateStatus: async (id: string, status: Product["status"]): Promise<Product | null> => {
      const product = products.find((p) => p.id === id)
      if (product) {
        product.status = status
        return product
      }
      return null
    },
  },

  // Compliance rules operations
  complianceRules: {
    findAll: async (): Promise<ComplianceRule[]> => {
      return complianceRules.filter((r) => r.isActive)
    },
    findById: async (id: string): Promise<ComplianceRule | null> => {
      return complianceRules.find((r) => r.id === id) || null
    },
  },

  // Compliance checks operations
  complianceChecks: {
    findByProductId: async (productId: string): Promise<ComplianceCheck[]> => {
      return complianceChecks.filter((c) => c.productId === productId)
    },
    create: async (check: Omit<ComplianceCheck, "id">): Promise<ComplianceCheck> => {
      const newCheck = { ...check, id: Date.now().toString() }
      complianceChecks.push(newCheck)
      return newCheck
    },
  },

  // Compliance reports operations
  complianceReports: {
    findByProductId: async (productId: string): Promise<ComplianceReport | null> => {
      return complianceReports.find((r) => r.productId === productId) || null
    },
    create: async (report: Omit<ComplianceReport, "id">): Promise<ComplianceReport> => {
      const newReport = { ...report, id: Date.now().toString() }
      complianceReports.push(newReport)
      return newReport
    },
  },
}
