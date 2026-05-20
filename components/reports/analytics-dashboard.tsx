"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { TrendingUp, TrendingDown, Shield, AlertTriangle, CheckCircle, Download, Eye, Package } from "lucide-react"
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Area,
  AreaChart,
} from "recharts"

export function AnalyticsDashboard() {
  const [timeRange, setTimeRange] = useState("30d")
  const [selectedCategory, setSelectedCategory] = useState("all")

  // Mock analytics data
  const complianceData = [
    { month: "Jan", compliant: 85, nonCompliant: 15, total: 100 },
    { month: "Feb", compliant: 88, nonCompliant: 12, total: 100 },
    { month: "Mar", compliant: 82, nonCompliant: 18, total: 100 },
    { month: "Apr", compliant: 90, nonCompliant: 10, total: 100 },
    { month: "May", compliant: 87, nonCompliant: 13, total: 100 },
    { month: "Jun", compliant: 92, nonCompliant: 8, total: 100 },
  ]

  const categoryData = [
    { name: "Food & Beverages", value: 35, color: "#3b82f6" },
    { name: "Textiles", value: 25, color: "#10b981" },
    { name: "Electronics", value: 20, color: "#f59e0b" },
    { name: "Cosmetics", value: 12, color: "#ef4444" },
    { name: "Others", value: 8, color: "#8b5cf6" },
  ]

  const violationTrends = [
    { week: "Week 1", violations: 45, resolved: 38 },
    { week: "Week 2", violations: 52, resolved: 41 },
    { week: "Week 3", violations: 38, resolved: 35 },
    { week: "Week 4", violations: 41, resolved: 39 },
  ]

  const topViolations = [
    { rule: "Net Weight Declaration", count: 156, severity: "Critical", trend: "up" },
    { rule: "MRP Display", count: 134, severity: "Critical", trend: "down" },
    { rule: "Manufacturer Info", count: 89, severity: "Major", trend: "up" },
    { rule: "Best Before Date", count: 67, severity: "Minor", trend: "down" },
    { rule: "FSSAI License", count: 45, severity: "Major", trend: "stable" },
  ]

  const marketplaceStats = [
    { name: "Amazon India", products: 1247, compliance: 87.3, violations: 158 },
    { name: "Flipkart", products: 1089, compliance: 89.1, violations: 119 },
    { name: "Myntra", products: 756, compliance: 91.2, violations: 67 },
    { name: "Nykaa", products: 543, compliance: 85.7, violations: 78 },
    { name: "BigBasket", products: 432, compliance: 93.4, violations: 29 },
  ]

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "Critical":
        return "text-red-600 bg-red-50 border-red-200"
      case "Major":
        return "text-orange-600 bg-orange-50 border-orange-200"
      case "Minor":
        return "text-yellow-600 bg-yellow-50 border-yellow-200"
      default:
        return "text-gray-600 bg-gray-50 border-gray-200"
    }
  }

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up":
        return <TrendingUp className="w-3 h-3 text-red-500" />
      case "down":
        return <TrendingDown className="w-3 h-3 text-green-500" />
      default:
        return <div className="w-3 h-3 bg-gray-400 rounded-full" />
    }
  }

  return (
    <div className="space-y-6">
      {/* Header Controls */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Analytics Dashboard</h2>
          <p className="text-slate-600">Compliance monitoring and violation trends</p>
        </div>
        <div className="flex items-center gap-3">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="90d">Last 90 days</SelectItem>
              <SelectItem value="1y">Last year</SelectItem>
            </SelectContent>
          </Select>
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="All Categories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="food">Food & Beverages</SelectItem>
              <SelectItem value="textiles">Textiles</SelectItem>
              <SelectItem value="electronics">Electronics</SelectItem>
              <SelectItem value="cosmetics">Cosmetics</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Overall Compliance</p>
                <p className="text-3xl font-bold text-slate-800">87.3%</p>
                <p className="text-sm text-green-600 flex items-center gap-1 mt-1">
                  <TrendingUp className="w-3 h-3" />
                  +2.1% from last month
                </p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <Shield className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Active Violations</p>
                <p className="text-3xl font-bold text-slate-800">158</p>
                <p className="text-sm text-red-600 flex items-center gap-1 mt-1">
                  <TrendingUp className="w-3 h-3" />
                  +12 from last week
                </p>
              </div>
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-red-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Products Checked</p>
                <p className="text-3xl font-bold text-slate-800">4,067</p>
                <p className="text-sm text-blue-600 flex items-center gap-1 mt-1">
                  <TrendingUp className="w-3 h-3" />
                  +247 this month
                </p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <Package className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Resolution Rate</p>
                <p className="text-3xl font-bold text-slate-800">94.2%</p>
                <p className="text-sm text-green-600 flex items-center gap-1 mt-1">
                  <TrendingUp className="w-3 h-3" />
                  +1.8% improvement
                </p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Compliance Trends */}
        <Card>
          <CardHeader>
            <CardTitle>Compliance Trends</CardTitle>
            <CardDescription>Monthly compliance rates over time</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={complianceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="compliant"
                  stackId="1"
                  stroke="#10b981"
                  fill="#10b981"
                  fillOpacity={0.6}
                />
                <Area
                  type="monotone"
                  dataKey="nonCompliant"
                  stackId="1"
                  stroke="#ef4444"
                  fill="#ef4444"
                  fillOpacity={0.6}
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Category Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Product Categories</CardTitle>
            <CardDescription>Distribution of checked products by category</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-2 gap-2 mt-4">
              {categoryData.map((item, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-sm text-slate-600">{item.name}</span>
                  <span className="text-sm font-medium text-slate-800">{item.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Violation Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Top Violations */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Top Violations</CardTitle>
            <CardDescription>Most common compliance violations</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topViolations.map((violation, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-medium text-slate-800">{violation.rule}</span>
                      <Badge className={getSeverityColor(violation.severity)}>{violation.severity}</Badge>
                      {getTrendIcon(violation.trend)}
                    </div>
                    <div className="flex items-center gap-4 mt-2">
                      <span className="text-2xl font-bold text-slate-800">{violation.count}</span>
                      <div className="flex-1">
                        <Progress value={(violation.count / 200) * 100} className="h-2" />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Violation Trends */}
        <Card>
          <CardHeader>
            <CardTitle>Weekly Trends</CardTitle>
            <CardDescription>Violations vs resolutions</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={violationTrends}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="week" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="violations" stroke="#ef4444" strokeWidth={2} dot={{ fill: "#ef4444" }} />
                <Line type="monotone" dataKey="resolved" stroke="#10b981" strokeWidth={2} dot={{ fill: "#10b981" }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Marketplace Performance */}
      <Card>
        <CardHeader>
          <CardTitle>Marketplace Performance</CardTitle>
          <CardDescription>Compliance rates across different e-commerce platforms</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {marketplaceStats.map((marketplace, index) => (
              <div key={index} className="flex items-center justify-between p-4 border border-slate-200 rounded-lg">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center">
                    <Package className="w-5 h-5 text-slate-600" />
                  </div>
                  <div>
                    <h4 className="font-medium text-slate-800">{marketplace.name}</h4>
                    <p className="text-sm text-slate-600">{marketplace.products} products checked</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-center">
                    <p className="text-sm text-slate-600">Compliance Rate</p>
                    <p className="text-lg font-bold text-slate-800">{marketplace.compliance}%</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-slate-600">Violations</p>
                    <p className="text-lg font-bold text-red-600">{marketplace.violations}</p>
                  </div>
                  <Button variant="outline" size="sm">
                    <Eye className="w-4 h-4 mr-1" />
                    View Details
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
