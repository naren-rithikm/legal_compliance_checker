"use client"

import type React from "react"

import { useState, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Progress } from "@/components/ui/progress"
import { Upload, X, FileImage, Loader2, CheckCircle, AlertCircle, ExternalLink } from "lucide-react"
import { auth } from "@/lib/auth"
import type { Product, ExtractedText } from "@/lib/types"
import { TextExtractionViewer } from "@/components/ocr/text-extraction-viewer"
import { ComplianceChecker } from "@/components/compliance/compliance-checker"

interface ProductUploadProps {
  onUploadComplete?: (product: Product) => void
}

export function ProductUpload({ onUploadComplete }: ProductUploadProps) {
  const [formData, setFormData] = useState({
    name: "",
    brand: "",
    category: "",
    marketplace: "",
    ecommerceUrl: "",
  })
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])
  const [isUploading, setIsUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState(false)
  const [showOcrResults, setShowOcrResults] = useState(false)
  const [ocrResults, setOcrResults] = useState<ExtractedText[]>([])
  const [showComplianceResults, setShowComplianceResults] = useState(false)
  const [complianceChecks, setComplianceChecks] = useState<any[]>([])

  const categories = [
    "Food & Beverages",
    "Textiles & Clothing",
    "Electronics",
    "Cosmetics & Personal Care",
    "Home & Kitchen",
    "Health & Wellness",
    "Automotive",
    "Sports & Fitness",
    "Books & Stationery",
    "Others",
  ]

  const marketplaces = [
    "Amazon India",
    "Flipkart",
    "Myntra",
    "Nykaa",
    "BigBasket",
    "Swiggy Instamart",
    "Zomato Market",
    "Paytm Mall",
    "Snapdeal",
    "Others",
  ]

  const handleFileSelect = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = Array.from(e.target.files || [])
      const imageFiles = files.filter((file) => file.type.startsWith("image/"))

      if (imageFiles.length !== files.length) {
        setError("Only image files are allowed")
        return
      }

      if (selectedFiles.length + imageFiles.length > 5) {
        setError("Maximum 5 images allowed")
        return
      }

      setSelectedFiles((prev) => [...prev, ...imageFiles])
      setError("")
    },
    [selectedFiles.length],
  )

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      const files = Array.from(e.dataTransfer.files)
      const imageFiles = files.filter((file) => file.type.startsWith("image/"))

      if (imageFiles.length !== files.length) {
        setError("Only image files are allowed")
        return
      }

      if (selectedFiles.length + imageFiles.length > 5) {
        setError("Maximum 5 images allowed")
        return
      }

      setSelectedFiles((prev) => [...prev, ...imageFiles])
      setError("")
    },
    [selectedFiles.length],
  )

  const removeFile = (index: number) => {
    setSelectedFiles((prev) => prev.filter((_, i) => i !== index))
  }

  const handleOcrComplete = (results: ExtractedText[]) => {
    setOcrResults(results)
    // Automatically proceed to compliance checking
    setTimeout(() => {
      setShowComplianceResults(true)
    }, 1000)
  }

  const handleComplianceComplete = (checks: any[]) => {
    setComplianceChecks(checks)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (selectedFiles.length === 0) {
      setError("Please select at least one product image")
      return
    }

    if (!formData.name || !formData.brand || !formData.category || !formData.marketplace) {
      setError("Please fill in all required fields")
      return
    }

    setIsUploading(true)
    setError("")
    setUploadProgress(0)

    try {
      // Simulate file upload progress
      const progressInterval = setInterval(() => {
        setUploadProgress((prev) => {
          if (prev >= 90) {
            clearInterval(progressInterval)
            return 90
          }
          return prev + 10
        })
      }, 200)

      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Create mock product
      const user = auth.getCurrentUser()
      const newProduct: Product = {
        id: `prod_${Date.now()}`,
        name: formData.name,
        brand: formData.brand,
        category: formData.category,
        marketplace: formData.marketplace,
        ecommerceUrl: formData.ecommerceUrl,
        imageUrl: URL.createObjectURL(selectedFiles[0]), // Mock image URL
        uploadedBy: user?.id || "unknown",
        uploadedAt: new Date(),
        status: "processing",
      }

      clearInterval(progressInterval)
      setUploadProgress(100)

      // Simulate processing delay
      await new Promise((resolve) => setTimeout(resolve, 500))

      setShowOcrResults(true)
      onUploadComplete?.(newProduct)
    } catch (err) {
      setError("Upload failed. Please try again.")
    } finally {
      setIsUploading(false)
    }
  }

  if (showOcrResults) {
    return (
      <div className="space-y-6">
        <Card className="max-w-2xl mx-auto">
          <CardContent className="pt-6">
            <div className="text-center space-y-4">
              <CheckCircle className="w-16 h-16 text-green-600 mx-auto" />
              <h3 className="text-xl font-semibold text-slate-800">Upload Successful!</h3>
              <p className="text-slate-600">Product images uploaded successfully. Processing complete.</p>
            </div>
          </CardContent>
        </Card>

        <TextExtractionViewer
          imageFiles={selectedFiles}
          productName={formData.name}
          onExtractionComplete={handleOcrComplete}
        />

        {showComplianceResults && (
          <ComplianceChecker
            extractedTexts={ocrResults}
            productCategory={formData.category}
            productName={formData.name}
            onCheckComplete={handleComplianceComplete}
          />
        )}

        <div className="text-center">
          <Button
            onClick={() => {
              setShowOcrResults(false)
              setShowComplianceResults(false)
              setFormData({
                name: "",
                brand: "",
                category: "",
                marketplace: "",
                ecommerceUrl: "",
              })
              setSelectedFiles([])
              setUploadProgress(0)
              setOcrResults([])
              setComplianceChecks([])
            }}
            className="bg-blue-600 hover:bg-blue-700"
          >
            Upload Another Product
          </Button>
        </div>
      </div>
    )
  }

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-slate-800">
          <Upload className="w-5 h-5" />
          Upload Product for Compliance Check
        </CardTitle>
        <CardDescription>Upload product images and details for Legal Metrology compliance verification</CardDescription>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* File Upload Area */}
          <div className="space-y-2">
            <Label className="text-slate-700 font-medium">Product Images *</Label>
            <div
              className="border-2 border-dashed border-slate-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors"
              onDrop={handleDrop}
              onDragOver={(e) => e.preventDefault()}
            >
              <FileImage className="w-12 h-12 text-slate-400 mx-auto mb-4" />
              <p className="text-slate-600 mb-2">
                Drag and drop images here, or{" "}
                <label className="text-blue-600 hover:text-blue-700 cursor-pointer underline">
                  browse files
                  <input type="file" multiple accept="image/*" onChange={handleFileSelect} className="hidden" />
                </label>
              </p>
              <p className="text-sm text-slate-500">Maximum 5 images, up to 10MB each. Supported: JPG, PNG, WebP</p>
            </div>

            {/* Selected Files */}
            {selectedFiles.length > 0 && (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-4">
                {selectedFiles.map((file, index) => (
                  <div key={index} className="relative group">
                    <div className="aspect-square bg-slate-100 rounded-lg overflow-hidden">
                      <img
                        src={URL.createObjectURL(file) || "/placeholder.svg"}
                        alt={`Preview ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFile(index)}
                      className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X className="w-4 h-4" />
                    </button>
                    <p className="text-xs text-slate-600 mt-1 truncate">{file.name}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Product Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-slate-700 font-medium">
                Product Name *
              </Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                placeholder="e.g., Organic Basmati Rice"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="brand" className="text-slate-700 font-medium">
                Brand *
              </Label>
              <Input
                id="brand"
                value={formData.brand}
                onChange={(e) => setFormData((prev) => ({ ...prev, brand: e.target.value }))}
                placeholder="e.g., India Gate"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="category" className="text-slate-700 font-medium">
                Category *
              </Label>
              <Select
                value={formData.category}
                onValueChange={(value) => setFormData((prev) => ({ ...prev, category: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="marketplace" className="text-slate-700 font-medium">
                Marketplace *
              </Label>
              <Select
                value={formData.marketplace}
                onValueChange={(value) => setFormData((prev) => ({ ...prev, marketplace: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select marketplace" />
                </SelectTrigger>
                <SelectContent>
                  {marketplaces.map((marketplace) => (
                    <SelectItem key={marketplace} value={marketplace}>
                      {marketplace}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="url" className="text-slate-700 font-medium">
              Product URL
              <span className="text-slate-500 font-normal ml-1">(optional)</span>
            </Label>
            <div className="relative">
              <Input
                id="url"
                type="url"
                value={formData.ecommerceUrl}
                onChange={(e) => setFormData((prev) => ({ ...prev, ecommerceUrl: e.target.value }))}
                placeholder="https://example.com/product-page"
                className="pr-10"
              />
              {formData.ecommerceUrl && (
                <ExternalLink className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
              )}
            </div>
          </div>

          {error && (
            <Alert variant="destructive" className="bg-red-50 border-red-200">
              <AlertCircle className="w-4 h-4" />
              <AlertDescription className="text-red-700">{error}</AlertDescription>
            </Alert>
          )}

          {isUploading && (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-600">Uploading and processing...</span>
                <span className="text-slate-600">{uploadProgress}%</span>
              </div>
              <Progress value={uploadProgress} className="h-2" />
            </div>
          )}

          <Button type="submit" disabled={isUploading} className="w-full bg-blue-600 hover:bg-blue-700 h-11">
            {isUploading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Processing Upload...
              </>
            ) : (
              <>
                <Upload className="w-4 h-4 mr-2" />
                Upload Product
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
