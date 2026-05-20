"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Search,
  Download,
  Eye,
  Edit,
  Trash2,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Package,
  ExternalLink,
  MoreHorizontal,
} from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

export function ProductManagement() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [categoryFilter, setCategoryFilter] = useState("all")

  // Mock product data
  const products = [
    {
      id: "prod_001",
      name: "Organic Basmati Rice",
      brand: "India Gate",
      category: "Food & Beverages",
      marketplace: "Amazon India",
      status: "compliant",
      complianceRate: 95.2,
      violations: 1,
      uploadedAt: "2024-01-15",
      lastChecked: "2024-01-16",
      imageUrl: "/basmati-rice-package-with-weight-label.jpg",
      ecommerceUrl: "https://amazon.in/product/123",
    },
    {
      id: "prod_002",
      name: "Pure Honey",
      brand: "Dabur",
      category: "Food & Beverages",
      marketplace: "Flipkart",
      status: "non-compliant",
      complianceRate: 72.4,
      violations: 4,
      uploadedAt: "2024-01-14",
      lastChecked: "2024-01-16",
      imageUrl: "/honey-jar-with-net-weight-label.jpg",
      ecommerceUrl: "https://flipkart.com/product/456",
    },
    {
      id: "prod_003",
      name: "Cotton T-Shirt",
      brand: "Allen Solly",
      category: "Textiles & Clothing",
      marketplace: "Myntra",
      status: "requires-review",
      complianceRate: 88.1,
      violations: 2,
      uploadedAt: "2024-01-13",
      lastChecked: "2024-01-15",
      imageUrl: "/cotton-t-shirt-package-with-size-label.jpg",
      ecommerceUrl: "https://myntra.com/product/789",
    },
    {
      id: "prod_004",
      name: "Wireless Headphones",
      brand: "Sony",
      category: "Electronics",
      marketplace: "Amazon India",
      status: "processing",
      complianceRate: 0,
      violations: 0,
      uploadedAt: "2024-01-16",
      lastChecked: null,
      imageUrl: "/wireless-headphones-package.jpg",
      ecommerceUrl: "https://amazon.in/product/101",
    },
    {
      id: "prod_005",
      name: "Face Cream",
      brand: "Olay",
      category: "Cosmetics & Personal Care",
      marketplace: "Nykaa",
      status: "compliant",
      complianceRate: 92.8,
      violations: 0,
      uploadedAt: "2024-01-12",
      lastChecked: "2024-01-14",
      imageUrl: "/face-cream-jar-with-labels.jpg",
      ecommerceUrl: "https://nykaa.com/product/202",
    },
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "compliant":
        return <Badge className="bg-green-100 text-green-800 border-green-200">Compliant</Badge>
      case "non-compliant":
        return <Badge className="bg-red-100 text-red-800 border-red-200">Non-Compliant</Badge>
      case "requires-review":
        return <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200">Requires Review</Badge>
      case "processing":
        return <Badge className="bg-blue-100 text-blue-800 border-blue-200">Processing</Badge>
      default:
        return <Badge variant="secondary">Unknown</Badge>
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "compliant":
        return <CheckCircle className="w-4 h-4 text-green-600" />
      case "non-compliant":
        return <XCircle className="w-4 h-4 text-red-600" />
      case "requires-review":
        return <AlertTriangle className="w-4 h-4 text-yellow-600" />
      case "processing":
        return <div className="w-4 h-4 bg-blue-600 rounded-full animate-pulse" />
      default:
        return null
    }
  }

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.brand.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || product.status === statusFilter
    const matchesCategory = categoryFilter === "all" || product.category === categoryFilter

    return matchesSearch && matchesStatus && matchesCategory
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Product Management</h2>
          <p className="text-slate-600">Monitor and manage uploaded products and their compliance status</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700">
          <Package className="w-4 h-4 mr-2" />
          Upload Product
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input
                placeholder="Search products, brands..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="compliant">Compliant</SelectItem>
                <SelectItem value="non-compliant">Non-Compliant</SelectItem>
                <SelectItem value="requires-review">Requires Review</SelectItem>
                <SelectItem value="processing">Processing</SelectItem>
              </SelectContent>
            </Select>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="Food & Beverages">Food & Beverages</SelectItem>
                <SelectItem value="Textiles & Clothing">Textiles & Clothing</SelectItem>
                <SelectItem value="Electronics">Electronics</SelectItem>
                <SelectItem value="Cosmetics & Personal Care">Cosmetics</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Products Table */}
      <Card>
        <CardHeader>
          <CardTitle>Products ({filteredProducts.length})</CardTitle>
          <CardDescription>
            {filteredProducts.length} of {products.length} products shown
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="border border-slate-200 rounded-lg p-4 hover:bg-slate-50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  {/* Product Image */}
                  <div className="w-16 h-16 bg-slate-100 rounded-lg overflow-hidden flex-shrink-0">
                    <img
                      src={product.imageUrl || "/placeholder.svg"}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Product Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-medium text-slate-800 truncate">{product.name}</h3>
                      {getStatusIcon(product.status)}
                      {getStatusBadge(product.status)}
                    </div>
                    <div className="flex items-center gap-4 text-sm text-slate-600">
                      <span>{product.brand}</span>
                      <span>•</span>
                      <span>{product.category}</span>
                      <span>•</span>
                      <span>{product.marketplace}</span>
                      {product.ecommerceUrl && (
                        <>
                          <span>•</span>
                          <a
                            href={product.ecommerceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1 text-blue-600 hover:text-blue-700"
                          >
                            View Product <ExternalLink className="w-3 h-3" />
                          </a>
                        </>
                      )}
                    </div>
                    <div className="flex items-center gap-4 mt-2 text-xs text-slate-500">
                      <span>Uploaded: {new Date(product.uploadedAt).toLocaleDateString()}</span>
                      {product.lastChecked && (
                        <>
                          <span>•</span>
                          <span>Last checked: {new Date(product.lastChecked).toLocaleDateString()}</span>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Compliance Stats */}
                  <div className="text-center min-w-0 flex-shrink-0">
                    <div className="text-lg font-bold text-slate-800">
                      {product.status === "processing" ? "—" : `${product.complianceRate}%`}
                    </div>
                    <div className="text-xs text-slate-600">Compliance</div>
                    {product.violations > 0 && (
                      <div className="text-xs text-red-600 mt-1">
                        {product.violations} violation{product.violations > 1 ? "s" : ""}
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <Button variant="outline" size="sm">
                      <Eye className="w-4 h-4 mr-1" />
                      View
                    </Button>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <Edit className="w-4 h-4 mr-2" />
                          Edit Details
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Download className="w-4 h-4 mr-2" />
                          Download Report
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-red-600">
                          <Trash2 className="w-4 h-4 mr-2" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-12">
              <Package className="w-12 h-12 text-slate-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-slate-800 mb-2">No products found</h3>
              <p className="text-slate-600">Try adjusting your search or filter criteria</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
