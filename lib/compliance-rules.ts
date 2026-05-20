// Compliance rule engine for Legal Metrology regulations

import type { ComplianceRule, ComplianceCheck, ExtractedText } from "./types"

// Predefined compliance rules based on Legal Metrology Act
export const complianceRules: ComplianceRule[] = [
  // Packaging Rules
  {
    id: "rule_net_weight_mandatory",
    name: "Net Weight Declaration",
    description: "Product must display net weight/quantity in prescribed units",
    category: "packaging",
    ruleType: "mandatory",
    pattern: "(?:Net Weight|Weight|Wt\\.?|Quantity|Qty):?\\s*([0-9.,]+\\s*(?:kg|g|ml|l|gm|gram|kilogram|litre|liter))",
    isActive: true,
    createdAt: new Date("2024-01-01"),
    updatedAt: new Date("2024-01-01"),
  },
  {
    id: "rule_mrp_mandatory",
    name: "MRP Declaration",
    description: "Maximum Retail Price must be clearly displayed",
    category: "pricing",
    ruleType: "mandatory",
    pattern: "(?:MRP|Maximum Retail Price|Price):?\\s*₹?\\s*([0-9.,]+)",
    isActive: true,
    createdAt: new Date("2024-01-01"),
    updatedAt: new Date("2024-01-01"),
  },
  {
    id: "rule_manufacturer_info",
    name: "Manufacturer Information",
    description: "Manufacturer name and address must be provided",
    category: "labeling",
    ruleType: "mandatory",
    pattern: "(?:Manufactured by|Mfg by|Manufacturer):?\\s*([^\\n\\r]+)",
    isActive: true,
    createdAt: new Date("2024-01-01"),
    updatedAt: new Date("2024-01-01"),
  },
  {
    id: "rule_best_before_food",
    name: "Best Before Date (Food Items)",
    description: "Food products must display best before or expiry date",
    category: "labeling",
    ruleType: "conditional",
    pattern: "(?:Best Before|Expiry|Exp|Use by):?\\s*([^\\n\\r]+)",
    isActive: true,
    createdAt: new Date("2024-01-01"),
    updatedAt: new Date("2024-01-01"),
  },
  {
    id: "rule_fssai_license",
    name: "FSSAI License (Food Items)",
    description: "Food products must display FSSAI license number",
    category: "labeling",
    ruleType: "conditional",
    pattern: "(?:FSSAI|License|Lic\\.?):?\\s*(?:No\\.?:?)?\\s*([A-Z0-9]{14})",
    isActive: true,
    createdAt: new Date("2024-01-01"),
    updatedAt: new Date("2024-01-01"),
  },
  {
    id: "rule_country_origin",
    name: "Country of Origin",
    description: "Country of origin must be mentioned for imported goods",
    category: "labeling",
    ruleType: "conditional",
    pattern: "(?:Country of Origin|Made in|Origin):?\\s*([^\\n\\r]+)",
    isActive: true,
    createdAt: new Date("2024-01-01"),
    updatedAt: new Date("2024-01-01"),
  },
  {
    id: "rule_unit_price",
    name: "Unit Price Declaration",
    description: "Unit price per standard measure should be displayed",
    category: "pricing",
    ruleType: "recommended",
    pattern: "(?:Per|Price per)\\s*(?:kg|g|ml|l|gram|kilogram|litre|liter):?\\s*₹?\\s*([0-9.,]+)",
    isActive: true,
    createdAt: new Date("2024-01-01"),
    updatedAt: new Date("2024-01-01"),
  },
  {
    id: "rule_ingredients_list",
    name: "Ingredients List",
    description: "Packaged food must list ingredients in descending order",
    category: "labeling",
    ruleType: "conditional",
    pattern: "(?:Ingredients|Contains):?\\s*([^\\n\\r]+)",
    isActive: true,
    createdAt: new Date("2024-01-01"),
    updatedAt: new Date("2024-01-01"),
  },
]

export const complianceEngine = {
  // Check a single rule against extracted text
  checkRule(rule: ComplianceRule, extractedText: string, productCategory?: string): ComplianceCheck {
    const regex = new RegExp(rule.pattern, "gi")
    const matches = extractedText.match(regex)

    let status: "pass" | "fail" | "warning" = "fail"
    let confidence = 0.8
    let details = ""

    if (matches && matches.length > 0) {
      status = "pass"
      confidence = 0.9
      details = `Found: ${matches[0].trim()}`
    } else {
      // Special handling for conditional rules
      if (rule.ruleType === "conditional") {
        // Check if rule applies to this product category
        if (rule.id === "rule_best_before_food" || rule.id === "rule_fssai_license") {
          if (
            !productCategory?.toLowerCase().includes("food") &&
            !productCategory?.toLowerCase().includes("beverage")
          ) {
            status = "pass"
            confidence = 1.0
            details = "Rule not applicable for this product category"
          } else {
            details = "Required information not found for food product"
          }
        } else if (rule.id === "rule_country_origin") {
          // Assume domestic product if no origin mentioned
          status = "warning"
          confidence = 0.6
          details = "Country of origin not explicitly mentioned - assumed domestic"
        } else {
          details = "Conditional requirement not met"
        }
      } else if (rule.ruleType === "recommended") {
        status = "warning"
        confidence = 0.7
        details = "Recommended information not found"
      } else {
        details = "Mandatory information missing"
      }
    }

    return {
      id: `check_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      productId: "", // Will be set by caller
      ruleId: rule.id,
      status,
      confidence,
      details,
      checkedAt: new Date(),
    }
  },

  // Run all applicable rules against extracted text
  runComplianceCheck(extractedTexts: ExtractedText[], productCategory?: string): ComplianceCheck[] {
    const allChecks: ComplianceCheck[] = []

    // Combine all extracted text
    const combinedText = extractedTexts.map((et) => et.extractedContent).join("\n")

    // Run each active rule
    for (const rule of complianceRules.filter((r) => r.isActive)) {
      const check = this.checkRule(rule, combinedText, productCategory)
      allChecks.push(check)
    }

    return allChecks
  },

  // Generate compliance summary
  generateComplianceSummary(checks: ComplianceCheck[]) {
    const totalChecks = checks.length
    const passedChecks = checks.filter((c) => c.status === "pass").length
    const failedChecks = checks.filter((c) => c.status === "fail").length
    const warningChecks = checks.filter((c) => c.status === "warning").length

    const complianceRate = totalChecks > 0 ? (passedChecks / totalChecks) * 100 : 0

    let overallStatus: "compliant" | "non-compliant" | "requires-review"

    if (failedChecks === 0) {
      overallStatus = warningChecks > 0 ? "requires-review" : "compliant"
    } else {
      overallStatus = "non-compliant"
    }

    return {
      overallStatus,
      complianceRate: Math.round(complianceRate * 100) / 100,
      totalChecks,
      passedChecks,
      failedChecks,
      warningChecks,
      criticalIssues: checks.filter(
        (c) => c.status === "fail" && complianceRules.find((r) => r.id === c.ruleId)?.ruleType === "mandatory",
      ),
      recommendations: checks.filter((c) => c.status === "warning"),
    }
  },

  // Get rule by ID
  getRuleById(ruleId: string): ComplianceRule | undefined {
    return complianceRules.find((r) => r.id === ruleId)
  },

  // Get rules by category
  getRulesByCategory(category: string): ComplianceRule[] {
    return complianceRules.filter((r) => r.category === category && r.isActive)
  },

  // Get severity level for a check
  getSeverityLevel(check: ComplianceCheck): { level: string; color: string; icon: string } {
    const rule = this.getRuleById(check.ruleId)

    if (check.status === "pass") {
      return { level: "Pass", color: "text-green-600", icon: "CheckCircle" }
    } else if (check.status === "fail") {
      if (rule?.ruleType === "mandatory") {
        return { level: "Critical", color: "text-red-600", icon: "XCircle" }
      } else {
        return { level: "Minor", color: "text-orange-600", icon: "AlertCircle" }
      }
    } else {
      return { level: "Warning", color: "text-yellow-600", icon: "AlertTriangle" }
    }
  },
}
