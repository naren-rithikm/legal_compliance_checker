// Database schema types for Legal Metrology Compliance Checker

export interface User {
  id: string
  email: string
  name: string
  role: "admin" | "agent" | "inspector"
  department: string
  createdAt: Date
  lastLogin?: Date
}

export interface Product {
  id: string
  name: string
  brand: string
  category: string
  imageUrl: string
  uploadedBy: string
  uploadedAt: Date
  status: "pending" | "processing" | "compliant" | "non-compliant" | "requires-review"
  ecommerceUrl?: string
  marketplace: string
}

export interface ExtractedText {
  id: string
  productId: string
  extractedContent: string
  confidence: number
  extractedAt: Date
  ocrEngine: string
}

export interface ComplianceRule {
  id: string
  name: string
  description: string
  category: "packaging" | "labeling" | "measurement" | "pricing"
  ruleType: "mandatory" | "conditional" | "recommended"
  pattern: string
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

export interface ComplianceCheck {
  id: string
  productId: string
  ruleId: string
  status: "pass" | "fail" | "warning"
  confidence: number
  details: string
  checkedAt: Date
  reviewedBy?: string
  reviewedAt?: Date
  notes?: string
}

export interface ComplianceReport {
  id: string
  productId: string
  overallStatus: "compliant" | "non-compliant" | "requires-review"
  totalChecks: number
  passedChecks: number
  failedChecks: number
  warningChecks: number
  generatedAt: Date
  generatedBy: string
}

export interface AuditLog {
  id: string
  userId: string
  action: string
  entityType: "product" | "rule" | "report"
  entityId: string
  details: Record<string, any>
  timestamp: Date
  ipAddress?: string
}
