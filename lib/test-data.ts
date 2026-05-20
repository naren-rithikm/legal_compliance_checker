// Comprehensive test data and scenarios for Legal Metrology Compliance Checker

import type { User, Product, ExtractedText, ComplianceCheck, ComplianceReport } from "./types"

// Extended test users with different roles and permissions
export const testUsers: User[] = [
  {
    id: "admin_001",
    email: "admin@metrology.gov.in",
    name: "Dr. Rajesh Kumar",
    role: "admin",
    department: "Legal Metrology Department",
    createdAt: new Date("2024-01-15"),
    lastLogin: new Date("2024-12-20"),
  },
  {
    id: "inspector_001",
    email: "inspector@metrology.gov.in",
    name: "Priya Sharma",
    role: "inspector",
    department: "Consumer Affairs",
    createdAt: new Date("2024-02-10"),
    lastLogin: new Date("2024-12-19"),
  },
  {
    id: "agent_001",
    email: "agent@metrology.gov.in",
    name: "Amit Singh",
    role: "agent",
    department: "E-commerce Compliance",
    createdAt: new Date("2024-03-05"),
    lastLogin: new Date("2024-12-18"),
  },
  {
    id: "inspector_002",
    email: "inspector2@metrology.gov.in",
    name: "Sunita Patel",
    role: "inspector",
    department: "Regional Office Mumbai",
    createdAt: new Date("2024-04-12"),
    lastLogin: new Date("2024-12-17"),
  },
]

// Comprehensive test products covering various scenarios
export const testProducts: Product[] = [
  // Compliant products
  {
    id: "prod_compliant_001",
    name: "Organic Basmati Rice",
    brand: "India Gate",
    category: "Food & Beverages",
    imageUrl: "/basmati-rice-package-with-weight-label.jpg",
    uploadedBy: "inspector_001",
    uploadedAt: new Date("2024-12-15"),
    status: "compliant",
    ecommerceUrl: "https://amazon.in/india-gate-basmati-rice",
    marketplace: "Amazon India",
  },
  {
    id: "prod_compliant_002",
    name: "Pure Honey",
    brand: "Dabur",
    category: "Food & Beverages",
    imageUrl: "/honey-jar-with-net-weight-label.jpg",
    uploadedBy: "inspector_001",
    uploadedAt: new Date("2024-12-14"),
    status: "compliant",
    ecommerceUrl: "https://flipkart.com/dabur-honey",
    marketplace: "Flipkart",
  },
  {
    id: "prod_compliant_003",
    name: "Face Cream",
    brand: "Olay",
    category: "Cosmetics & Personal Care",
    imageUrl: "/face-cream-jar-with-labels.jpg",
    uploadedBy: "agent_001",
    uploadedAt: new Date("2024-12-13"),
    status: "compliant",
    ecommerceUrl: "https://nykaa.com/olay-face-cream",
    marketplace: "Nykaa",
  },

  // Non-compliant products
  {
    id: "prod_noncompliant_001",
    name: "Premium Tea Leaves",
    brand: "Tata Tea",
    category: "Food & Beverages",
    imageUrl: "/tea-package-without-weight-label.jpg",
    uploadedBy: "inspector_002",
    uploadedAt: new Date("2024-12-12"),
    status: "non-compliant",
    ecommerceUrl: "https://amazon.in/tata-tea-premium",
    marketplace: "Amazon India",
  },
  {
    id: "prod_noncompliant_002",
    name: "Wireless Headphones",
    brand: "Sony",
    category: "Electronics",
    imageUrl: "/wireless-headphones-package.jpg",
    uploadedBy: "inspector_001",
    uploadedAt: new Date("2024-12-11"),
    status: "non-compliant",
    ecommerceUrl: "https://flipkart.com/sony-headphones",
    marketplace: "Flipkart",
  },

  // Products requiring review
  {
    id: "prod_review_001",
    name: "Cotton T-Shirt",
    brand: "Allen Solly",
    category: "Textiles & Clothing",
    imageUrl: "/cotton-t-shirt-package-with-size-label.jpg",
    uploadedBy: "agent_001",
    uploadedAt: new Date("2024-12-10"),
    status: "requires-review",
    ecommerceUrl: "https://myntra.com/allen-solly-tshirt",
    marketplace: "Myntra",
  },
  {
    id: "prod_review_002",
    name: "Protein Powder",
    brand: "Optimum Nutrition",
    category: "Health & Wellness",
    imageUrl: "/protein-powder-container-with-partial-labels.jpg",
    uploadedBy: "inspector_002",
    uploadedAt: new Date("2024-12-09"),
    status: "requires-review",
    ecommerceUrl: "https://amazon.in/optimum-nutrition-protein",
    marketplace: "Amazon India",
  },

  // Processing products
  {
    id: "prod_processing_001",
    name: "Smartphone Case",
    brand: "Samsung",
    category: "Electronics",
    imageUrl: "/smartphone-case-package.jpg",
    uploadedBy: "agent_001",
    uploadedAt: new Date("2024-12-20"),
    status: "processing",
    ecommerceUrl: "https://flipkart.com/samsung-case",
    marketplace: "Flipkart",
  },
]

// Test OCR extraction results
export const testExtractedTexts: ExtractedText[] = [
  {
    id: "ocr_001",
    productId: "prod_compliant_001",
    extractedContent: `PREMIUM BASMATI RICE
Brand: India Gate
Net Weight: 1 KG
MRP: ₹180.00
Best Before: 12 months from packing
Manufactured by: KRBL Limited
Address: 5190, Lahori Gate, Delhi - 110006
Customer Care: 1800-103-1003
FSSAI License: 10014021000340`,
    confidence: 0.94,
    extractedAt: new Date("2024-12-15"),
    ocrEngine: "Google Vision API",
  },
  {
    id: "ocr_002",
    productId: "prod_noncompliant_001",
    extractedContent: `PREMIUM TEA LEAVES
Brand: Tata Tea
Price: ₹250
Best Before: 24 months
Manufactured by: Tata Consumer Products
Address: Mumbai, Maharashtra`,
    confidence: 0.87,
    extractedAt: new Date("2024-12-12"),
    ocrEngine: "AWS Textract",
  },
  {
    id: "ocr_003",
    productId: "prod_review_001",
    extractedContent: `COTTON T-SHIRT
Brand: Allen Solly
Size: L (Large)
MRP: ₹1,299.00
Material: 100% Cotton
Care Instructions: Machine wash cold
Manufactured by: Madura Fashion & Lifestyle
Country of Origin: India`,
    confidence: 0.91,
    extractedAt: new Date("2024-12-10"),
    ocrEngine: "Tesseract OCR",
  },
]

// Test compliance check results
export const testComplianceChecks: ComplianceCheck[] = [
  // Compliant product checks
  {
    id: "check_001",
    productId: "prod_compliant_001",
    ruleId: "rule_net_weight_mandatory",
    status: "pass",
    confidence: 0.95,
    details: "Net weight clearly displayed: 1 KG",
    checkedAt: new Date("2024-12-15"),
  },
  {
    id: "check_002",
    productId: "prod_compliant_001",
    ruleId: "rule_mrp_mandatory",
    status: "pass",
    confidence: 0.92,
    details: "MRP clearly displayed: ₹180.00",
    checkedAt: new Date("2024-12-15"),
  },
  {
    id: "check_003",
    productId: "prod_compliant_001",
    ruleId: "rule_manufacturer_info",
    status: "pass",
    confidence: 0.89,
    details: "Manufacturer information found: KRBL Limited, Delhi",
    checkedAt: new Date("2024-12-15"),
  },

  // Non-compliant product checks
  {
    id: "check_004",
    productId: "prod_noncompliant_001",
    ruleId: "rule_net_weight_mandatory",
    status: "fail",
    confidence: 0.88,
    details: "Net weight not found in prescribed format",
    checkedAt: new Date("2024-12-12"),
  },
  {
    id: "check_005",
    productId: "prod_noncompliant_001",
    ruleId: "rule_fssai_license",
    status: "fail",
    confidence: 0.85,
    details: "FSSAI license number not found for food product",
    checkedAt: new Date("2024-12-12"),
  },

  // Review required checks
  {
    id: "check_006",
    productId: "prod_review_001",
    ruleId: "rule_country_origin",
    status: "warning",
    confidence: 0.75,
    details: "Country of origin mentioned but format unclear",
    checkedAt: new Date("2024-12-10"),
  },
]

// Test compliance reports
export const testComplianceReports: ComplianceReport[] = [
  {
    id: "report_001",
    productId: "prod_compliant_001",
    overallStatus: "compliant",
    totalChecks: 8,
    passedChecks: 8,
    failedChecks: 0,
    warningChecks: 0,
    generatedAt: new Date("2024-12-15"),
    generatedBy: "inspector_001",
  },
  {
    id: "report_002",
    productId: "prod_noncompliant_001",
    overallStatus: "non-compliant",
    totalChecks: 6,
    passedChecks: 3,
    failedChecks: 3,
    warningChecks: 0,
    generatedAt: new Date("2024-12-12"),
    generatedBy: "inspector_002",
  },
  {
    id: "report_003",
    productId: "prod_review_001",
    overallStatus: "requires-review",
    totalChecks: 7,
    passedChecks: 5,
    failedChecks: 0,
    warningChecks: 2,
    generatedAt: new Date("2024-12-10"),
    generatedBy: "agent_001",
  },
]

// Test scenarios for different user workflows
export const testScenarios = {
  // Admin workflow
  adminDashboard: {
    user: testUsers[0], // Admin
    products: testProducts,
    canViewAll: true,
    canManageUsers: true,
    canConfigureRules: true,
  },

  // Inspector workflow
  inspectorWorkflow: {
    user: testUsers[1], // Inspector
    products: testProducts.filter((p) => p.uploadedBy === "inspector_001"),
    canUpload: true,
    canReview: true,
    canGenerateReports: true,
  },

  // Agent workflow
  agentWorkflow: {
    user: testUsers[2], // Agent
    products: testProducts.filter((p) => p.uploadedBy === "agent_001"),
    canUpload: true,
    canReview: false,
    canGenerateReports: false,
  },

  // Compliance scenarios
  complianceScenarios: {
    highCompliance: testProducts.filter((p) => p.status === "compliant"),
    violations: testProducts.filter((p) => p.status === "non-compliant"),
    pendingReview: testProducts.filter((p) => p.status === "requires-review"),
    processing: testProducts.filter((p) => p.status === "processing"),
  },

  // Category-specific tests
  categoryTests: {
    foodBeverages: testProducts.filter((p) => p.category === "Food & Beverages"),
    textiles: testProducts.filter((p) => p.category === "Textiles & Clothing"),
    electronics: testProducts.filter((p) => p.category === "Electronics"),
    cosmetics: testProducts.filter((p) => p.category === "Cosmetics & Personal Care"),
  },

  // Marketplace analysis
  marketplaceData: {
    amazon: testProducts.filter((p) => p.marketplace === "Amazon India"),
    flipkart: testProducts.filter((p) => p.marketplace === "Flipkart"),
    myntra: testProducts.filter((p) => p.marketplace === "Myntra"),
    nykaa: testProducts.filter((p) => p.marketplace === "Nykaa"),
  },
}

// Performance test data
export const performanceTestData = {
  // Large dataset simulation
  generateLargeProductSet: (count: number) => {
    const products: Product[] = []
    const categories = ["Food & Beverages", "Textiles & Clothing", "Electronics", "Cosmetics & Personal Care"]
    const marketplaces = ["Amazon India", "Flipkart", "Myntra", "Nykaa", "BigBasket"]
    const statuses = ["compliant", "non-compliant", "requires-review", "processing"]

    for (let i = 0; i < count; i++) {
      products.push({
        id: `perf_prod_${i.toString().padStart(6, "0")}`,
        name: `Test Product ${i + 1}`,
        brand: `Brand ${Math.floor(i / 10) + 1}`,
        category: categories[i % categories.length],
        marketplace: marketplaces[i % marketplaces.length],
        status: statuses[i % statuses.length] as any,
        imageUrl: `/placeholder.svg?height=200&width=200&query=test product ${i + 1}`,
        uploadedBy: testUsers[i % testUsers.length].id,
        uploadedAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000), // Random date within last 30 days
        ecommerceUrl: `https://example.com/product/${i + 1}`,
      })
    }
    return products
  },

  // Stress test scenarios
  stressTestScenarios: {
    highVolumeUploads: 1000,
    concurrentUsers: 50,
    complexOcrTexts: 100,
    massComplianceChecks: 5000,
  },
}

// Validation test cases
export const validationTests = {
  // Authentication tests
  authTests: {
    validCredentials: [
      { email: "admin@metrology.gov.in", password: "demo123", expectedRole: "admin" },
      { email: "inspector@metrology.gov.in", password: "demo123", expectedRole: "inspector" },
      { email: "agent@metrology.gov.in", password: "demo123", expectedRole: "agent" },
    ],
    invalidCredentials: [
      { email: "invalid@example.com", password: "wrong", expectedError: "Invalid email or password" },
      { email: "admin@metrology.gov.in", password: "wrong", expectedError: "Invalid email or password" },
    ],
  },

  // OCR accuracy tests
  ocrTests: {
    highConfidence: testExtractedTexts.filter((t) => t.confidence >= 0.9),
    mediumConfidence: testExtractedTexts.filter((t) => t.confidence >= 0.7 && t.confidence < 0.9),
    lowConfidence: testExtractedTexts.filter((t) => t.confidence < 0.7),
  },

  // Compliance rule tests
  ruleTests: {
    mandatoryRules: ["rule_net_weight_mandatory", "rule_mrp_mandatory", "rule_manufacturer_info"],
    conditionalRules: ["rule_best_before_food", "rule_fssai_license", "rule_country_origin"],
    recommendedRules: ["rule_unit_price", "rule_ingredients_list"],
  },

  // Edge cases
  edgeCases: {
    emptyOcrText: "",
    specialCharacters: "₹@#$%^&*()[]{}|\\:;\"'<>,.?/~`",
    multiLanguageText: "Premium Rice प्रीमियम चावल ప్రీమియం బియ్యం",
    longProductName: "Very Long Product Name That Exceeds Normal Length Limits And Tests UI Handling",
    missingMandatoryFields: {
      noNetWeight: "Brand: Test Brand\nMRP: ₹100\nManufactured by: Test Company",
      noMRP: "Net Weight: 1kg\nBrand: Test Brand\nManufactured by: Test Company",
      noManufacturer: "Net Weight: 1kg\nMRP: ₹100\nBrand: Test Brand",
    },
  },
}

// Export all test data
export const allTestData = {
  users: testUsers,
  products: testProducts,
  extractedTexts: testExtractedTexts,
  complianceChecks: testComplianceChecks,
  complianceReports: testComplianceReports,
  scenarios: testScenarios,
  performance: performanceTestData,
  validation: validationTests,
}
