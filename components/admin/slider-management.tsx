"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { Plus, Edit, Trash2, Upload, Eye, EyeOff, GripVertical, ImageIcon } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

interface Slide {
  id: number
  title: string
  subtitle: string
  description: string
  image: string
  cta: string
  ctaLink: string
  isActive: boolean
  order: number
}

export function SliderManagement() {
  const [slides, setSlides] = useState<Slide[]>([
    {
      id: 1,
      title: "Summer Collection 2024",
      subtitle: "Up to 50% Off",
      description: "Discover the latest trends in fashion and lifestyle",
      image: "/placeholder.svg?height=600&width=1200&text=Summer+Collection",
      cta: "Shop Now",
      ctaLink: "/products",
      isActive: true,
      order: 1
    },
    {
      id: 2,
      title: "Electronics Sale",
      subtitle: "Latest Tech Gadgets",
      description: "Get the newest smartphones, laptops, and accessories",
      image: "/placeholder.svg?height=600&width=1200&text=Electronics+Sale",
      cta: "Explore",
      ctaLink: "/categories/electronics",
      isActive: true,
      order: 2
    },
    {
      id: 3,
      title: "Home & Living",
      subtitle: "Transform Your Space",
      description: "Beautiful furniture and decor for every room",
      image: "/placeholder.svg?height=600&width=1200&text=Home+Living",
      cta: "Discover",
      ctaLink: "/categories/home",
      isActive: false,
      order: 3
    }
  ])

  const [editingSlide, setEditingSlide] = useState<Slide | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const handleAddSlide = () => {
    const newSlide: Slide = {
      id: Date.now(),
      title: "",
      subtitle: "",
      description: "",
      image: "",
      cta: "Learn More",
      ctaLink: "",
      isActive: true,
      order: slides.length + 1
    }
    setEditingSlide(newSlide)
    setIsDialogOpen(true)
  }

  const handleEditSlide = (slide: Slide) => {
    setEditingSlide(slide)
    setIsDialogOpen(true)
  }

  const handleSaveSlide = () => {
    if (!editingSlide) return

    if (slides.find(s => s.id === editingSlide.id)) {
      setSlides(slides.map(s => s.id === editingSlide.id ? editingSlide : s))
    } else {
      setSlides([...slides, editingSlide])
    }
    
    setIsDialogOpen(false)
    setEditingSlide(null)
  }

  const handleDeleteSlide = (id: number) => {
    setSlides(slides.filter(s => s.id !== id))
  }

  const toggleSlideStatus = (id: number) => {
    setSlides(slides.map(s => 
      s.id === id ? { ...s, isActive: !s.isActive } : s
    ))
  }

  const handleImageUpload = () => {
    // Simulate image upload
    const mockImageUrl = `/placeholder.svg?height=600&width=1200&text=New+Slide+${Date.now()}`
    if (editingSlide) {
      setEditingSlide({ ...editingSlide, image: mockImageUrl })
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Homepage Slider</CardTitle>
          <Button onClick={handleAddSlide}>
            <Plus className="mr-2 h-4 w-4" />
            Add Slide
          </Button>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-12"></TableHead>
                  <TableHead>Image</TableHead>
                  <TableHead>Title</TableHead>
                  <TableHead>Subtitle</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Order</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {slides.map((slide) => (
                  <TableRow key={slide.id}>
                    <TableCell>
                      <GripVertical className="h-4 w-4 text-gray-400 cursor-move" />
                    </TableCell>
                    <TableCell>
                      <div className="w-16 h-10 bg-gray-100 rounded flex items-center justify-center overflow-hidden">
                        {slide.image ? (
                          <img 
                            src={slide.image || "/placeholder.svg"} 
                            alt={slide.title}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <ImageIcon className="h-4 w-4 text-gray-400" />
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="font-medium">{slide.title || 'Untitled'}</TableCell>
                    <TableCell>{slide.subtitle}</TableCell>
                    <TableCell>
                      <Badge variant={slide.isActive ? "default" : "secondary"}>
                        {slide.isActive ? "Active" : "Inactive"}
                      </Badge>
                    </TableCell>
                    <TableCell>{slide.order}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => toggleSlideStatus(slide.id)}
                        >
                          {slide.isActive ? (
                            <EyeOff className="h-4 w-4" />
                          ) : (
                            <Eye className="h-4 w-4" />
                          )}
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleEditSlide(slide)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeleteSlide(slide.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingSlide?.id && slides.find(s => s.id === editingSlide.id) ? 'Edit Slide' : 'Add New Slide'}
            </DialogTitle>
          </DialogHeader>
          {editingSlide && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Title *</Label>
                  <Input
                    id="title"
                    value={editingSlide.title}
                    onChange={(e) => setEditingSlide({ ...editingSlide, title: e.target.value })}
                    placeholder="Enter slide title"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="subtitle">Subtitle</Label>
                  <Input
                    id="subtitle"
                    value={editingSlide.subtitle}
                    onChange={(e) => setEditingSlide({ ...editingSlide, subtitle: e.target.value })}
                    placeholder="Enter subtitle"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={editingSlide.description}
                  onChange={(e) => setEditingSlide({ ...editingSlide, description: e.target.value })}
                  placeholder="Enter slide description"
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label>Slide Image</Label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
                  {editingSlide.image ? (
                    <div className="text-center">
                      <img 
                        src={editingSlide.image || "/placeholder.svg"} 
                        alt="Slide preview"
                        className="mx-auto h-32 object-cover rounded"
                      />
                      <div className="mt-2 flex gap-2 justify-center">
                        <Button variant="outline" size="sm" onClick={handleImageUpload}>
                          Change Image
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={() => setEditingSlide({ ...editingSlide, image: "" })}
                        >
                          Remove
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center">
                      <Upload className="mx-auto h-8 w-8 text-gray-400" />
                      <p className="mt-2 text-sm text-gray-600">Upload slide image (1200x600px recommended)</p>
                      <Button variant="outline" size="sm" className="mt-2" onClick={handleImageUpload}>
                        Choose File
                      </Button>
                    </div>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="cta">Call to Action Text</Label>
                  <Input
                    id="cta"
                    value={editingSlide.cta}
                    onChange={(e) => setEditingSlide({ ...editingSlide, cta: e.target.value })}
                    placeholder="e.g., Shop Now"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="ctaLink">CTA Link</Label>
                  <Input
                    id="ctaLink"
                    value={editingSlide.ctaLink}
                    onChange={(e) => setEditingSlide({ ...editingSlide, ctaLink: e.target.value })}
                    placeholder="/products or https://example.com"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Switch
                    checked={editingSlide.isActive}
                    onCheckedChange={(checked) => setEditingSlide({ ...editingSlide, isActive: checked })}
                  />
                  <Label>Active</Label>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="order">Display Order</Label>
                  <Input
                    id="order"
                    type="number"
                    value={editingSlide.order}
                    onChange={(e) => setEditingSlide({ ...editingSlide, order: parseInt(e.target.value) || 1 })}
                    className="w-20"
                    min="1"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleSaveSlide}>
                  Save Slide
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
