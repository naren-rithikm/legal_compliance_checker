"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Progress } from "@/components/ui/progress"
import { FileText, Eye, Download, RefreshCw, CheckCircle, AlertTriangle, Loader2, Copy, Zap } from "lucide-react"
import { ocrService } from "@/lib/ocr-service"
import type { ExtractedText } from "@/lib/types"

interface TextExtractionViewerProps {
  imageFiles: File[]
  productName?: string
  onExtractionComplete?: (results: ExtractedText[]) => void
}

export function TextExtractionViewer({ imageFiles, productName, onExtractionComplete }: TextExtractionViewerProps) {
  const [extractionResults, setExtractionResults] = useState<ExtractedText[]>([])
  const [isProcessing, setIsProcessing] = useState(false)
  const [progress, setProgress] = useState(0)
  const [selectedResult, setSelectedResult] = useState<ExtractedText | null>(null)
  const [parsedInfo, setParsedInfo] = useState<any>(null)

  useEffect(() => {
    if (imageFiles.length > 0) {
      handleExtraction()
    }
  }, [imageFiles])

  const handleExtraction = async () => {
    setIsProcessing(true)
    setProgress(0)
    setExtractionResults([])

    try {
      const progressStep = 100 / imageFiles.length
      const results: ExtractedText[] = []

      for (let i = 0; i < imageFiles.length; i++) {
        const result = await ocrService.extractText(imageFiles[i], productName)
        results.push(result)
        setProgress((i + 1) * progressStep)
        setExtractionResults([...results])
      }

      onExtractionComplete?.(results)
    } catch (error) {
      console.error("OCR extraction failed:", error)
    } finally {
      setIsProcessing(false)
    }
  }

  const handleViewDetails = (result: ExtractedText) => {
    setSelectedResult(result)
    const parsed = ocrService.parseComplianceInfo(result.extractedContent)
    setParsedInfo(parsed)
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  if (isProcessing) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Loader2 className="w-5 h-5 animate-spin" />
            Extracting Text from Images
          </CardTitle>
          <CardDescription>
            Processing {imageFiles.length} image{imageFiles.length > 1 ? "s" : ""} using AI-powered OCR
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Progress value={progress} className="h-2" />
            <p className="text-sm text-slate-600 text-center">
              {Math.round(progress)}% complete - This may take a few moments
            </p>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (extractionResults.length === 0) {
    return (
      <Card>
        <CardContent className="pt-6">
          <div className="text-center py-8">
            <FileText className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <p className="text-slate-500">No text extraction results yet</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      {/* Results Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-blue-600" />
            Text Extraction Results
          </CardTitle>
          <CardDescription>
            Extracted text from {extractionResults.length} image{extractionResults.length > 1 ? "s" : ""}
            using AI-powered OCR technology
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4">
            {extractionResults.map((result, index) => {
              const confidenceInfo = ocrService.getConfidenceLevel(result.confidence)

              return (
                <div key={result.id} className="border border-slate-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-medium text-slate-700">Image {index + 1}</span>
                      <Badge variant="outline" className={confidenceInfo.color}>
                        {Math.round(result.confidence * 100)}% confidence
                      </Badge>
                      <Badge variant="secondary">{result.ocrEngine}</Badge>
                    </div>
                    <Button variant="outline" size="sm" onClick={() => handleViewDetails(result)}>
                      <Eye className="w-4 h-4 mr-1" />
                      View Details
                    </Button>
                  </div>

                  <div className="bg-slate-50 rounded-md p-3 text-sm text-slate-700 max-h-32 overflow-y-auto">
                    {result.extractedContent.substring(0, 200)}
                    {result.extractedContent.length > 200 && "..."}
                  </div>

                  <div className="flex items-center justify-between mt-3 text-xs text-slate-500">
                    <span>Extracted: {result.extractedAt.toLocaleString()}</span>
                    <span className={confidenceInfo.color}>{confidenceInfo.description}</span>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="flex gap-2 mt-4">
            <Button variant="outline" onClick={handleExtraction} disabled={isProcessing}>
              <RefreshCw className="w-4 h-4 mr-2" />
              Re-extract
            </Button>
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export Results
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Detailed View Modal */}
      {selectedResult && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span className="flex items-center gap-2">
                <FileText className="w-5 h-5" />
                Detailed Text Analysis
              </span>
              <Button variant="ghost" size="sm" onClick={() => setSelectedResult(null)}>
                ✕
              </Button>
            </CardTitle>
            <CardDescription>Complete extracted text and parsed compliance information</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Confidence Alert */}
            <Alert
              className={
                selectedResult.confidence >= 0.9
                  ? "border-green-200 bg-green-50"
                  : selectedResult.confidence >= 0.75
                    ? "border-yellow-200 bg-yellow-50"
                    : "border-red-200 bg-red-50"
              }
            >
              {selectedResult.confidence >= 0.9 ? (
                <CheckCircle className="w-4 h-4 text-green-600" />
              ) : (
                <AlertTriangle className="w-4 h-4 text-yellow-600" />
              )}
              <AlertDescription>
                <strong>Confidence: {Math.round(selectedResult.confidence * 100)}%</strong> -
                {ocrService.getConfidenceLevel(selectedResult.confidence).description}
              </AlertDescription>
            </Alert>

            {/* Parsed Information */}
            {parsedInfo && (
              <div>
                <h4 className="font-semibold text-slate-800 mb-3">Parsed Compliance Information</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {parsedInfo.netWeight && (
                    <div className="bg-slate-50 p-3 rounded-md">
                      <span className="text-sm font-medium text-slate-600">Net Weight</span>
                      <p className="text-slate-800">{parsedInfo.netWeight}</p>
                    </div>
                  )}
                  {parsedInfo.mrp && (
                    <div className="bg-slate-50 p-3 rounded-md">
                      <span className="text-sm font-medium text-slate-600">MRP</span>
                      <p className="text-slate-800">{parsedInfo.mrp}</p>
                    </div>
                  )}
                  {parsedInfo.brand && (
                    <div className="bg-slate-50 p-3 rounded-md">
                      <span className="text-sm font-medium text-slate-600">Brand</span>
                      <p className="text-slate-800">{parsedInfo.brand}</p>
                    </div>
                  )}
                  {parsedInfo.manufacturer && (
                    <div className="bg-slate-50 p-3 rounded-md">
                      <span className="text-sm font-medium text-slate-600">Manufacturer</span>
                      <p className="text-slate-800">{parsedInfo.manufacturer}</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            <Separator />

            {/* Full Extracted Text */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-semibold text-slate-800">Complete Extracted Text</h4>
                <Button variant="outline" size="sm" onClick={() => copyToClipboard(selectedResult.extractedContent)}>
                  <Copy className="w-4 h-4 mr-1" />
                  Copy
                </Button>
              </div>
              <div className="bg-slate-50 border rounded-md p-4 max-h-64 overflow-y-auto">
                <pre className="text-sm text-slate-700 whitespace-pre-wrap">{selectedResult.extractedContent}</pre>
              </div>
            </div>

            {/* Metadata */}
            <div className="text-xs text-slate-500 space-y-1">
              <p>OCR Engine: {selectedResult.ocrEngine}</p>
              <p>Extraction ID: {selectedResult.id}</p>
              <p>Processed: {selectedResult.extractedAt.toLocaleString()}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
