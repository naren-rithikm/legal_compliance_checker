// Mock OCR and text extraction service for Legal Metrology Compliance Checker

import type { ExtractedText } from "./types"

// Mock OCR results for different product types
const mockOcrResults = {
  "basmati-rice": {
    text: `PREMIUM BASMATI RICE
Brand: India Gate
Net Weight: 1 KG
MRP: ₹180.00
Best Before: 12 months from packing
Manufactured by: KRBL Limited
Address: 5190, Lahori Gate, Delhi - 110006
Customer Care: 1800-103-1003
Nutritional Information per 100g:
Energy: 345 kcal
Protein: 7.1g
Carbohydrates: 78g
Fat: 0.7g`,
    confidence: 0.94,
  },
  "honey-jar": {
    text: `PURE HONEY
Brand: Dabur
Net Weight: 500g
MRP: ₹285.00
Best Before: 24 months from manufacturing
Manufactured by: Dabur India Ltd
Address: 8/3, Asaf Ali Road, New Delhi - 110002
License No: 10014021000340
100% Pure & Natural
No Added Sugar`,
    confidence: 0.91,
  },
  "cotton-tshirt": {
    text: `PREMIUM COTTON T-SHIRT
Brand: Allen Solly
Size: L (Large)
MRP: ₹1,299.00
Material: 100% Cotton
Care Instructions: Machine wash cold
Manufactured by: Madura Fashion & Lifestyle
Country of Origin: India
Style Code: AMTS318G04244`,
    confidence: 0.88,
  },
}

// Simulate different OCR engines
const ocrEngines = ["Tesseract", "Google Vision", "AWS Textract", "Azure OCR"]

export const ocrService = {
  // Mock text extraction from image
  async extractText(imageFile: File, productName?: string): Promise<ExtractedText> {
    // Simulate processing delay
    await new Promise((resolve) => setTimeout(resolve, 2000 + Math.random() * 3000))

    // Determine mock result based on product name or use random
    let mockResult = mockOcrResults["basmati-rice"] // default

    if (productName?.toLowerCase().includes("rice")) {
      mockResult = mockOcrResults["basmati-rice"]
    } else if (productName?.toLowerCase().includes("honey")) {
      mockResult = mockOcrResults["honey-jar"]
    } else if (productName?.toLowerCase().includes("shirt") || productName?.toLowerCase().includes("cotton")) {
      mockResult = mockOcrResults["cotton-tshirt"]
    } else {
      // Random selection for other products
      const results = Object.values(mockOcrResults)
      mockResult = results[Math.floor(Math.random() * results.length)]
    }

    // Add some randomness to confidence
    const confidence = Math.max(0.75, mockResult.confidence + (Math.random() - 0.5) * 0.1)
    const randomEngine = ocrEngines[Math.floor(Math.random() * ocrEngines.length)]

    return {
      id: `ocr_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      productId: `prod_${Date.now()}`, // This would be passed from the upload
      extractedContent: mockResult.text,
      confidence: Math.round(confidence * 100) / 100,
      extractedAt: new Date(),
      ocrEngine: randomEngine,
    }
  },

  // Mock batch processing for multiple images
  async extractTextBatch(imageFiles: File[], productName?: string): Promise<ExtractedText[]> {
    const results: ExtractedText[] = []

    for (let i = 0; i < imageFiles.length; i++) {
      // Simulate staggered processing
      await new Promise((resolve) => setTimeout(resolve, 1000))
      const result = await this.extractText(imageFiles[i], productName)
      results.push(result)
    }

    return results
  },

  // Parse extracted text for specific compliance information
  parseComplianceInfo(extractedText: string) {
    const info = {
      netWeight: null as string | null,
      mrp: null as string | null,
      brand: null as string | null,
      manufacturer: null as string | null,
      bestBefore: null as string | null,
      licenseNumber: null as string | null,
      ingredients: [] as string[],
      nutritionalInfo: {} as Record<string, string>,
    }

    // Extract net weight
    const weightMatch = extractedText.match(
      /(?:Net Weight|Weight|Wt\.?):?\s*([0-9.,]+\s*(?:kg|g|ml|l|gm|gram|kilogram|litre|liter))/i,
    )
    if (weightMatch) {
      info.netWeight = weightMatch[1].trim()
    }

    // Extract MRP
    const mrpMatch = extractedText.match(/(?:MRP|Price|₹):?\s*₹?\s*([0-9.,]+)/i)
    if (mrpMatch) {
      info.mrp = `₹${mrpMatch[1]}`
    }

    // Extract brand
    const brandMatch = extractedText.match(/(?:Brand|Mfg by|Manufactured by):?\s*([^\n\r]+)/i)
    if (brandMatch) {
      info.brand = brandMatch[1].trim()
    }

    // Extract manufacturer
    const mfgMatch = extractedText.match(/(?:Manufactured by|Mfg by|Mfr):?\s*([^\n\r]+)/i)
    if (mfgMatch) {
      info.manufacturer = mfgMatch[1].trim()
    }

    // Extract best before
    const bestBeforeMatch = extractedText.match(/(?:Best Before|Expiry|Exp):?\s*([^\n\r]+)/i)
    if (bestBeforeMatch) {
      info.bestBefore = bestBeforeMatch[1].trim()
    }

    // Extract license number
    const licenseMatch = extractedText.match(/(?:License|Lic\.?|FSSAI):?\s*(?:No\.?:?)?\s*([A-Z0-9]+)/i)
    if (licenseMatch) {
      info.licenseNumber = licenseMatch[1].trim()
    }

    return info
  },

  // Get confidence level description
  getConfidenceLevel(confidence: number): { level: string; color: string; description: string } {
    if (confidence >= 0.9) {
      return {
        level: "High",
        color: "text-green-600",
        description: "Text extraction is highly accurate",
      }
    } else if (confidence >= 0.75) {
      return {
        level: "Medium",
        color: "text-yellow-600",
        description: "Text extraction is moderately accurate",
      }
    } else {
      return {
        level: "Low",
        color: "text-red-600",
        description: "Text extraction may contain errors",
      }
    }
  },
}
