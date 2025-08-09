"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { Upload, X, Plus } from 'lucide-react'

export function AddProductForm() {
  const [images, setImages] = useState<string[]>([])
  const [variants, setVariants] = useState([{ name: "", values: [""] }])

  const addVariant = () => {
    setVariants([...variants, { name: "", values: [""] }])
  }

  const addVariantValue = (variantIndex: number) => {
    const newVariants = [...variants]
    newVariants[variantIndex].values.push("")
    setVariants(newVariants)
  }

  return (
    <div className="grid gap-6 md:grid-cols-3">
      <div className="md:col-span-2 space-y-6">
        {/* Basic Information */}
        <Card>
          <CardHeader>
            <CardTitle>Basic Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="productName">Product Name</Label>
              <Input id="productName" placeholder="Enter product name" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                placeholder="Enter product description"
                rows={4}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="sku">SKU</Label>
                <Input id="sku" placeholder="Product SKU" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="barcode">Barcode</Label>
                <Input id="barcode" placeholder="Product barcode" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Product Images */}
        <Card>
          <CardHeader>
            <CardTitle>Product Images</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-4 gap-4">
              {images.map((image, index) => (
                <div key={index} className="relative aspect-square border-2 border-dashed border-gray-300 rounded-lg overflow-hidden">
                  <img src={image || "/placeholder.svg"} alt={`Product ${index + 1}`} className="w-full h-full object-cover" />
                  <Button
                    size="icon"
                    variant="destructive"
                    className="absolute top-1 right-1 h-6 w-6"
                    onClick={() => setImages(images.filter((_, i) => i !== index))}
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </div>
              ))}
              <div className="aspect-square border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center cursor-pointer hover:border-gray-400">
                <div className="text-center">
                  <Upload className="h-8 w-8 mx-auto mb-2 text-gray-400" />
                  <p className="text-sm text-gray-500">Upload Image</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Variants */}
        <Card>
          <CardHeader>
            <CardTitle>Product Variants</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {variants.map((variant, variantIndex) => (
              <div key={variantIndex} className="space-y-3 p-4 border rounded-lg">
                <div className="flex items-center justify-between">
                  <Input
                    placeholder="Variant name (e.g., Size, Color)"
                    value={variant.name}
                    onChange={(e) => {
                      const newVariants = [...variants]
                      newVariants[variantIndex].name = e.target.value
                      setVariants(newVariants)
                    }}
                  />
                  {variants.length > 1 && (
                    <Button
                      size="icon"
                      variant="outline"
                      onClick={() => setVariants(variants.filter((_, i) => i !== variantIndex))}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  )}
                </div>
                <div className="space-y-2">
                  <Label>Values</Label>
                  <div className="flex flex-wrap gap-2">
                    {variant.values.map((value, valueIndex) => (
                      <div key={valueIndex} className="flex items-center gap-1">
                        <Input
                          className="w-24"
                          placeholder="Value"
                          value={value}
                          onChange={(e) => {
                            const newVariants = [...variants]
                            newVariants[variantIndex].values[valueIndex] = e.target.value
                            setVariants(newVariants)
                          }}
                        />
                        {variant.values.length > 1 && (
                          <Button
                            size="icon"
                            variant="outline"
                            className="h-8 w-8"
                            onClick={() => {
                              const newVariants = [...variants]
                              newVariants[variantIndex].values = newVariants[variantIndex].values.filter((_, i) => i !== valueIndex)
                              setVariants(newVariants)
                            }}
                          >
                            <X className="h-3 w-3" />
                          </Button>
                        )}
                      </div>
                    ))}
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => addVariantValue(variantIndex)}
                    >
                      <Plus className="h-3 w-3 mr-1" />
                      Add Value
                    </Button>
                  </div>
                </div>
              </div>
            ))}
            <Button variant="outline" onClick={addVariant}>
              <Plus className="h-4 w-4 mr-2" />
              Add Variant
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-6">
        {/* Pricing */}
        <Card>
          <CardHeader>
            <CardTitle>Pricing</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="price">Price</Label>
              <Input id="price" type="number" placeholder="0.00" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="comparePrice">Compare at Price</Label>
              <Input id="comparePrice" type="number" placeholder="0.00" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="cost">Cost per item</Label>
              <Input id="cost" type="number" placeholder="0.00" />
            </div>
          </CardContent>
        </Card>

        {/* Inventory */}
        <Card>
          <CardHeader>
            <CardTitle>Inventory</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="quantity">Quantity</Label>
              <Input id="quantity" type="number" placeholder="0" />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Track quantity</Label>
                <p className="text-sm text-muted-foreground">
                  Track this product's inventory
                </p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Continue selling when out of stock</Label>
                <p className="text-sm text-muted-foreground">
                  Allow backorders
                </p>
              </div>
              <Switch />
            </div>
          </CardContent>
        </Card>

        {/* Organization */}
        <Card>
          <CardHeader>
            <CardTitle>Organization</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="electronics">Electronics</SelectItem>
                  <SelectItem value="fashion">Fashion</SelectItem>
                  <SelectItem value="home">Home & Garden</SelectItem>
                  <SelectItem value="sports">Sports</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="tags">Tags</Label>
              <Input id="tags" placeholder="Enter tags separated by commas" />
            </div>
          </CardContent>
        </Card>

        {/* Status */}
        <Card>
          <CardHeader>
            <CardTitle>Product Status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="status">Status</Label>
              <Select defaultValue="draft">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="archived">Archived</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Featured Product</Label>
                <p className="text-sm text-muted-foreground">
                  Show on homepage
                </p>
              </div>
              <Switch />
            </div>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex gap-2">
          <Button className="flex-1">Save Product</Button>
          <Button variant="outline" className="flex-1">Save as Draft</Button>
        </div>
      </div>
    </div>
  )
}
