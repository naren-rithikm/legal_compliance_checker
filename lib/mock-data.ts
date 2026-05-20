// Mock data for development and testing
import type { User, Product, ComplianceRule, ComplianceCheck, ComplianceReport } from "./types"

export const mockUsers: User[] = [
  {
    id: "1",
    email: "admin@metrology.gov.in",
    name: "Rajesh Kumar",
    role: "admin",
    department: "Legal Metrology Department",
    createdAt: new Date("2024-01-15"),
    lastLogin: new Date("2024-12-20"),
  },
  {
    id: "2",
    email: "inspector@metrology.gov.in",
    name: "Priya Sharma",
    role: "inspector",
    department: "Consumer Affairs",
    createdAt: new Date("2024-02-10"),
    lastLogin: new Date("2024-12-19"),
  },
]

export const mockProducts: Product[] = [
  {
    id: "1",
    name: "Premium Basmati Rice",
    brand: "India Gate",
    category: "Food & Beverages",
    imageUrl: "/basmati-rice-package-with-weight-label.jpg",
    uploadedBy: "2",
    uploadedAt: new Date("2024-12-18"),
    status: "non-compliant",
    ecommerceUrl: "https://example-marketplace.com/product/123",
    marketplace: "Amazon India",
  },
  {
    id: "2",
    name: "Organic Honey",
    brand: "Dabur",
    category: "Food & Beverages",
    imageUrl: "/honey-jar-with-net-weight-label.jpg",
    uploadedBy: "2",
    uploadedAt: new Date("2024-12-17"),
    status: "compliant",
    ecommerceUrl: "https://example-marketplace.com/product/456",
    marketplace: "Flipkart",
  },
  {
    id: "3",
    name: "Cotton T-Shirt",
    brand: "Allen Solly",
    category: "Textiles",
    imageUrl: "/cotton-t-shirt-package-with-size-label.jpg",
    uploadedBy: "1",
    uploadedAt: new Date("2024-12-16"),
    status: "requires-review",
    ecommerceUrl: "https://example-marketplace.com/product/789",
    marketplace: "Myntra",
  },
]

export const mockComplianceRules: ComplianceRule[] = [
  {
    id: "1",
    name: "Net Weight Declaration",
    description: "Product must display net weight in metric units",
    category: "packaging",
    ruleType: "mandatory",
    pattern: "(net\\s+weight|नेट\\s+वेट).*\\d+\\s*(kg|g|किग्रा|ग्राम)",
    isActive: true,
    createdAt: new Date("2024-01-01"),
    updatedAt: new Date("2024-01-01"),
  },
  {
    id: "2",
    name: "MRP Declaration",
    description: "Maximum Retail Price must be clearly displayed",
    category: "pricing",
    ruleType: "mandatory",
    pattern: "(mrp|maximum\\s+retail\\s+price|अधिकतम\\s+खुदरा\\s+मूल्य).*₹\\s*\\d+",
    isActive: true,
    createdAt: new Date("2024-01-01"),
    updatedAt: new Date("2024-01-01"),
  },
  {
    id: "3",
    name: "Manufacturer Details",
    description: "Manufacturer name and address must be provided",
    category: "labeling",
    ruleType: "mandatory",
    pattern: "(manufactured\\s+by|निर्माता|mfg\\s+by)",
    isActive: true,
    createdAt: new Date("2024-01-01"),
    updatedAt: new Date("2024-01-01"),
  },
]

export const mockComplianceChecks: ComplianceCheck[] = [
  {
    id: "1",
    productId: "1",
    ruleId: "1",
    status: "fail",
    confidence: 0.85,
    details: "Net weight not found in metric units",
    checkedAt: new Date("2024-12-18"),
  },
  {
    id: "2",
    productId: "1",
    ruleId: "2",
    status: "pass",
    confidence: 0.92,
    details: "MRP clearly displayed as ₹299",
    checkedAt: new Date("2024-12-18"),
  },
  {
    id: "3",
    productId: "2",
    ruleId: "1",
    status: "pass",
    confidence: 0.95,
    details: "Net weight: 500g clearly displayed",
    checkedAt: new Date("2024-12-17"),
  },
]

export const mockComplianceReports: ComplianceReport[] = [
  {
    id: "1",
    productId: "1",
    overallStatus: "non-compliant",
    totalChecks: 3,
    passedChecks: 2,
    failedChecks: 1,
    warningChecks: 0,
    generatedAt: new Date("2024-12-18"),
    generatedBy: "2",
  },
  {
    id: "2",
    productId: "2",
    overallStatus: "compliant",
    totalChecks: 3,
    passedChecks: 3,
    failedChecks: 0,
    warningChecks: 0,
    generatedAt: new Date("2024-12-17"),
    generatedBy: "2",
  },
]
