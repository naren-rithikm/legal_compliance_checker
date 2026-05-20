"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Progress } from "@/components/ui/progress"
import {
  Database,
  Play,
  CheckCircle,
  Users,
  Package,
  FileText,
  BarChart3,
  Loader2,
  Download,
  RefreshCw,
} from "lucide-react"
import { allTestData } from "@/lib/test-data"

export function DemoDataLoader() {
  const [isLoading, setIsLoading] = useState(false)
  const [loadedData, setLoadedData] = useState<string[]>([])
  const [progress, setProgress] = useState(0)

  const dataCategories = [
    {
      id: "users",
      name: "Test Users",
      description: "Admin, Inspector, and Agent accounts",
      count: allTestData.users.length,
      icon: Users,
      color: "text-blue-600",
    },
    {
      id: "products",
      name: "Sample Products",
      description: "Products with various compliance statuses",
      count: allTestData.products.length,
      icon: Package,
      color: "text-green-600",
    },
    {
      id: "ocr",
      name: "OCR Results",
      description: "Extracted text from product images",
      count: allTestData.extractedTexts.length,
      icon: FileText,
      color: "text-purple-600",
    },
    {
      id: "compliance",
      name: "Compliance Checks",
      description: "Rule validation results",
      count: allTestData.complianceChecks.length,
      icon: BarChart3,
      color: "text-orange-600",
    },
  ]

  const loadDemoData = async () => {
    setIsLoading(true)
    setProgress(0)
    setLoadedData([])

    try {
      for (let i = 0; i < dataCategories.length; i++) {
        const category = dataCategories[i]

        // Simulate loading delay
        await new Promise((resolve) => setTimeout(resolve, 1000))

        setLoadedData((prev) => [...prev, category.id])
        setProgress(((i + 1) / dataCategories.length) * 100)
      }

      // Store demo data in localStorage for persistence
      localStorage.setItem(
        "lmc_demo_data",
        JSON.stringify({
          users: allTestData.users,
          products: allTestData.products,
          extractedTexts: allTestData.extractedTexts,
          complianceChecks: allTestData.complianceChecks,
          loadedAt: new Date().toISOString(),
        }),
      )
    } catch (error) {
      console.error("Failed to load demo data:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const clearDemoData = () => {
    localStorage.removeItem("lmc_demo_data")
    setLoadedData([])
    setProgress(0)
  }

  const exportTestData = () => {
    const dataStr = JSON.stringify(allTestData, null, 2)
    const dataBlob = new Blob([dataStr], { type: "application/json" })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement("a")
    link.href = url
    link.download = "lmc-test-data.json"
    link.click()
    URL.revokeObjectURL(url)
  }

  const isDataLoaded = loadedData.length === dataCategories.length

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Database className="w-5 h-5 text-blue-600" />
            Demo Data Management
          </CardTitle>
          <CardDescription>
            Load sample data to test and demonstrate the Legal Metrology Compliance Checker
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Data Categories */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {dataCategories.map((category) => {
              const isLoaded = loadedData.includes(category.id)
              const isCurrentlyLoading = isLoading && loadedData.length === dataCategories.indexOf(category)

              return (
                <div
                  key={category.id}
                  className={`border rounded-lg p-4 ${
                    isLoaded ? "bg-green-50 border-green-200" : "bg-slate-50 border-slate-200"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <category.icon className={`w-6 h-6 ${category.color}`} />
                    {isLoaded && <CheckCircle className="w-5 h-5 text-green-600" />}
                    {isCurrentlyLoading && <Loader2 className="w-5 h-5 animate-spin text-blue-600" />}
                  </div>
                  <h3 className="font-medium text-slate-800">{category.name}</h3>
                  <p className="text-sm text-slate-600 mb-2">{category.description}</p>
                  <Badge variant="outline" className="text-xs">
                    {category.count} items
                  </Badge>
                </div>
              )
            })}
          </div>

          {/* Loading Progress */}
          {isLoading && (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-600">Loading demo data...</span>
                <span className="text-slate-600">{Math.round(progress)}%</span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>
          )}

          {/* Status Alert */}
          {isDataLoaded && (
            <Alert className="bg-green-50 border-green-200">
              <CheckCircle className="w-4 h-4 text-green-600" />
              <AlertDescription className="text-green-700">
                Demo data loaded successfully! You can now test all features of the application.
              </AlertDescription>
            </Alert>
          )}

          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            <Button onClick={loadDemoData} disabled={isLoading} className="bg-blue-600 hover:bg-blue-700">
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Loading Data...
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 mr-2" />
                  Load Demo Data
                </>
              )}
            </Button>

            {isDataLoaded && (
              <Button variant="outline" onClick={clearDemoData}>
                <RefreshCw className="w-4 h-4 mr-2" />
                Clear Data
              </Button>
            )}

            <Button variant="outline" onClick={exportTestData}>
              <Download className="w-4 h-4 mr-2" />
              Export Test Data
            </Button>
          </div>

          {/* Test Scenarios */}
          <div className="border-t pt-6">
            <h4 className="font-medium text-slate-800 mb-3">Available Test Scenarios</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <h5 className="text-sm font-medium text-slate-700">User Workflows</h5>
                <ul className="text-sm text-slate-600 space-y-1">
                  <li>• Admin Dashboard Management</li>
                  <li>• Inspector Product Review</li>
                  <li>• Agent Upload & Monitoring</li>
                </ul>
              </div>
              <div className="space-y-2">
                <h5 className="text-sm font-medium text-slate-700">Compliance Scenarios</h5>
                <ul className="text-sm text-slate-600 space-y-1">
                  <li>• Fully Compliant Products</li>
                  <li>• Non-Compliant Violations</li>
                  <li>• Products Requiring Review</li>
                </ul>
              </div>
              <div className="space-y-2">
                <h5 className="text-sm font-medium text-slate-700">Category Testing</h5>
                <ul className="text-sm text-slate-600 space-y-1">
                  <li>• Food & Beverages</li>
                  <li>• Textiles & Clothing</li>
                  <li>• Electronics & Cosmetics</li>
                </ul>
              </div>
              <div className="space-y-2">
                <h5 className="text-sm font-medium text-slate-700">Performance Tests</h5>
                <ul className="text-sm text-slate-600 space-y-1">
                  <li>• Large Dataset Handling</li>
                  <li>• OCR Accuracy Testing</li>
                  <li>• Compliance Rule Validation</li>
                </ul>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Test Actions */}
      {isDataLoaded && (
        <Card>
          <CardHeader>
            <CardTitle>Quick Test Actions</CardTitle>
            <CardDescription>Perform common testing scenarios with the loaded demo data</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Button variant="outline" className="h-auto p-4 flex flex-col items-start bg-transparent">
                <Users className="w-5 h-5 mb-2 text-blue-600" />
                <span className="font-medium">Test User Roles</span>
                <span className="text-sm text-slate-600">Switch between different user permissions</span>
              </Button>

              <Button variant="outline" className="h-auto p-4 flex flex-col items-start bg-transparent">
                <Package className="w-5 h-5 mb-2 text-green-600" />
                <span className="font-medium">Upload Test Product</span>
                <span className="text-sm text-slate-600">Test the complete upload workflow</span>
              </Button>

              <Button variant="outline" className="h-auto p-4 flex flex-col items-start bg-transparent">
                <BarChart3 className="w-5 h-5 mb-2 text-purple-600" />
                <span className="font-medium">View Analytics</span>
                <span className="text-sm text-slate-600">Explore dashboard and reports</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
