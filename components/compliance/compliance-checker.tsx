"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Shield, CheckCircle, XCircle, AlertTriangle, AlertCircle, Loader2, Eye, Download } from "lucide-react"
import { complianceEngine } from "@/lib/compliance-rules"
import type { ExtractedText, ComplianceCheck } from "@/lib/types"

interface ComplianceCheckerProps {
  extractedTexts: ExtractedText[]
  productCategory?: string
  productName?: string
  onCheckComplete?: (checks: ComplianceCheck[]) => void
}

export function ComplianceChecker({
  extractedTexts,
  productCategory,
  productName,
  onCheckComplete,
}: ComplianceCheckerProps) {
  const [checks, setChecks] = useState<ComplianceCheck[]>([])
  const [isProcessing, setIsProcessing] = useState(false)
  const [progress, setProgress] = useState(0)
  const [summary, setSummary] = useState<any>(null)

  useEffect(() => {
    if (extractedTexts.length > 0) {
      runComplianceCheck()
    }
  }, [extractedTexts])

  const runComplianceCheck = async () => {
    setIsProcessing(true)
    setProgress(0)
    setChecks([])

    try {
      // Simulate processing delay with progress
      const progressInterval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 90) {
            clearInterval(progressInterval)
            return 90
          }
          return prev + 15
        })
      }, 300)

      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Run compliance checks
      const complianceChecks = complianceEngine.runComplianceCheck(extractedTexts, productCategory)
      const complianceSummary = complianceEngine.generateComplianceSummary(complianceChecks)

      clearInterval(progressInterval)
      setProgress(100)

      setChecks(complianceChecks)
      setSummary(complianceSummary)
      onCheckComplete?.(complianceChecks)
    } catch (error) {
      console.error("Compliance check failed:", error)
    } finally {
      setIsProcessing(false)
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pass":
        return <CheckCircle className="w-4 h-4 text-green-600" />
      case "fail":
        return <XCircle className="w-4 h-4 text-red-600" />
      case "warning":
        return <AlertTriangle className="w-4 h-4 text-yellow-600" />
      default:
        return <AlertCircle className="w-4 h-4 text-gray-600" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pass":
        return "bg-green-50 border-green-200 text-green-800"
      case "fail":
        return "bg-red-50 border-red-200 text-red-800"
      case "warning":
        return "bg-yellow-50 border-yellow-200 text-yellow-800"
      default:
        return "bg-gray-50 border-gray-200 text-gray-800"
    }
  }

  if (isProcessing) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Loader2 className="w-5 h-5 animate-spin" />
            Running Compliance Checks
          </CardTitle>
          <CardDescription>Analyzing extracted text against Legal Metrology regulations</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Progress value={progress} className="h-2" />
            <p className="text-sm text-slate-600 text-center">
              {Math.round(progress)}% complete - Checking compliance rules
            </p>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (checks.length === 0) {
    return (
      <Card>
        <CardContent className="pt-6">
          <div className="text-center py-8">
            <Shield className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <p className="text-slate-500">No compliance checks run yet</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      {/* Compliance Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-blue-600" />
            Compliance Summary
          </CardTitle>
          <CardDescription>Overall compliance status for {productName || "uploaded product"}</CardDescription>
        </CardHeader>
        <CardContent>
          {summary && (
            <div className="space-y-6">
              {/* Overall Status */}
              <div className="text-center">
                <div
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium ${
                    summary.overallStatus === "compliant"
                      ? "bg-green-100 text-green-800"
                      : summary.overallStatus === "non-compliant"
                        ? "bg-red-100 text-red-800"
                        : "bg-yellow-100 text-yellow-800"
                  }`}
                >
                  {summary.overallStatus === "compliant" && <CheckCircle className="w-4 h-4" />}
                  {summary.overallStatus === "non-compliant" && <XCircle className="w-4 h-4" />}
                  {summary.overallStatus === "requires-review" && <AlertTriangle className="w-4 h-4" />}
                  {summary.overallStatus.replace("-", " ").toUpperCase()}
                </div>
                <p className="text-2xl font-bold text-slate-800 mt-2">{summary.complianceRate}% Compliant</p>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-3 bg-slate-50 rounded-lg">
                  <p className="text-2xl font-bold text-slate-800">{summary.totalChecks}</p>
                  <p className="text-sm text-slate-600">Total Checks</p>
                </div>
                <div className="text-center p-3 bg-green-50 rounded-lg">
                  <p className="text-2xl font-bold text-green-600">{summary.passedChecks}</p>
                  <p className="text-sm text-slate-600">Passed</p>
                </div>
                <div className="text-center p-3 bg-red-50 rounded-lg">
                  <p className="text-2xl font-bold text-red-600">{summary.failedChecks}</p>
                  <p className="text-sm text-slate-600">Failed</p>
                </div>
                <div className="text-center p-3 bg-yellow-50 rounded-lg">
                  <p className="text-2xl font-bold text-yellow-600">{summary.warningChecks}</p>
                  <p className="text-sm text-slate-600">Warnings</p>
                </div>
              </div>

              {/* Critical Issues Alert */}
              {summary.criticalIssues.length > 0 && (
                <Alert variant="destructive" className="bg-red-50 border-red-200">
                  <XCircle className="w-4 h-4" />
                  <AlertDescription>
                    <strong>{summary.criticalIssues.length} critical issue(s) found:</strong> These are mandatory
                    requirements that must be addressed.
                  </AlertDescription>
                </Alert>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Detailed Results */}
      <Card>
        <CardHeader>
          <CardTitle>Detailed Compliance Results</CardTitle>
          <CardDescription>Individual rule checks and recommendations</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="all" className="space-y-4">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="all">All ({checks.length})</TabsTrigger>
              <TabsTrigger value="failed">Failed ({checks.filter((c) => c.status === "fail").length})</TabsTrigger>
              <TabsTrigger value="warnings">
                Warnings ({checks.filter((c) => c.status === "warning").length})
              </TabsTrigger>
              <TabsTrigger value="passed">Passed ({checks.filter((c) => c.status === "pass").length})</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="space-y-3">
              {checks.map((check) => {
                const rule = complianceEngine.getRuleById(check.ruleId)
                const severity = complianceEngine.getSeverityLevel(check)

                return (
                  <div key={check.id} className={`border rounded-lg p-4 ${getStatusColor(check.status)}`}>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          {getStatusIcon(check.status)}
                          <h4 className="font-medium">{rule?.name}</h4>
                          <Badge variant="outline" className="text-xs">
                            {rule?.ruleType}
                          </Badge>
                          <Badge variant="outline" className={severity.color}>
                            {severity.level}
                          </Badge>
                        </div>
                        <p className="text-sm text-slate-600 mb-2">{rule?.description}</p>
                        <p className="text-sm font-medium">{check.details}</p>
                        <p className="text-xs text-slate-500 mt-1">
                          Confidence: {Math.round(check.confidence * 100)}% • Category: {rule?.category} • Checked:{" "}
                          {check.checkedAt.toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </div>
                )
              })}
            </TabsContent>

            <TabsContent value="failed" className="space-y-3">
              {checks
                .filter((c) => c.status === "fail")
                .map((check) => {
                  const rule = complianceEngine.getRuleById(check.ruleId)
                  const severity = complianceEngine.getSeverityLevel(check)

                  return (
                    <div key={check.id} className="border border-red-200 bg-red-50 rounded-lg p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <XCircle className="w-4 h-4 text-red-600" />
                            <h4 className="font-medium text-red-800">{rule?.name}</h4>
                            <Badge variant="outline" className="text-xs">
                              {rule?.ruleType}
                            </Badge>
                            <Badge variant="outline" className={severity.color}>
                              {severity.level}
                            </Badge>
                          </div>
                          <p className="text-sm text-red-700 mb-2">{rule?.description}</p>
                          <p className="text-sm font-medium text-red-800">{check.details}</p>
                        </div>
                      </div>
                    </div>
                  )
                })}
            </TabsContent>

            <TabsContent value="warnings" className="space-y-3">
              {checks
                .filter((c) => c.status === "warning")
                .map((check) => {
                  const rule = complianceEngine.getRuleById(check.ruleId)

                  return (
                    <div key={check.id} className="border border-yellow-200 bg-yellow-50 rounded-lg p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <AlertTriangle className="w-4 h-4 text-yellow-600" />
                            <h4 className="font-medium text-yellow-800">{rule?.name}</h4>
                            <Badge variant="outline" className="text-xs">
                              {rule?.ruleType}
                            </Badge>
                          </div>
                          <p className="text-sm text-yellow-700 mb-2">{rule?.description}</p>
                          <p className="text-sm font-medium text-yellow-800">{check.details}</p>
                        </div>
                      </div>
                    </div>
                  )
                })}
            </TabsContent>

            <TabsContent value="passed" className="space-y-3">
              {checks
                .filter((c) => c.status === "pass")
                .map((check) => {
                  const rule = complianceEngine.getRuleById(check.ruleId)

                  return (
                    <div key={check.id} className="border border-green-200 bg-green-50 rounded-lg p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <CheckCircle className="w-4 h-4 text-green-600" />
                            <h4 className="font-medium text-green-800">{rule?.name}</h4>
                            <Badge variant="outline" className="text-xs">
                              {rule?.ruleType}
                            </Badge>
                          </div>
                          <p className="text-sm text-green-700 mb-2">{rule?.description}</p>
                          <p className="text-sm font-medium text-green-800">{check.details}</p>
                        </div>
                      </div>
                    </div>
                  )
                })}
            </TabsContent>
          </Tabs>

          <div className="flex gap-2 mt-6 pt-4 border-t">
            <Button variant="outline" onClick={runComplianceCheck}>
              <Shield className="w-4 h-4 mr-2" />
              Re-run Checks
            </Button>
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export Report
            </Button>
            <Button variant="outline">
              <Eye className="w-4 h-4 mr-2" />
              View Rules
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
