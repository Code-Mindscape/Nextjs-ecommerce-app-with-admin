"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, Edit, Trash2, Eye, EyeOff, Upload, ImageIcon } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

interface Banner {
  id: number
  title: string
  description: string
  image: string
  link: string
  position: 'header' | 'sidebar' | 'footer' | 'popup'
  isActive: boolean
  startDate: string
  endDate: string
}

export function BannersManagement() {
  const [banners, setBanners] = useState<Banner[]>([
    {
      id: 1,
      title: "Black Friday Sale",
      description: "Up to 70% off on all items",
      image: "/placeholder.svg?height=200&width=800&text=Black+Friday",
      link: "/deals",
      position: 'header',
      isActive: true,
      startDate: "2024-11-25",
      endDate: "2024-11-30"
    },
    {
      id: 2,
      title: "Free Shipping",
      description: "Free shipping on orders over $50",
      image: "/placeholder.svg?height=300&width=250&text=Free+Shipping",
      link: "/shipping-info",
      position: 'sidebar',
      isActive: true,
      startDate: "2024-01-01",
      endDate: "2024-12-31"
    }
  ])

  const [editingBanner, setEditingBanner] = useState<Banner | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const handleAddBanner = () => {
    const newBanner: Banner = {
      id: Date.now(),
      title: "",
      description: "",
      image: "",
      link: "",
      position: 'header',
      isActive: true,
      startDate: new Date().toISOString().split('T')[0],
      endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
    }
    setEditingBanner(newBanner)
    setIsDialogOpen(true)
  }

  const handleEditBanner = (banner: Banner) => {
    setEditingBanner(banner)
    setIsDialogOpen(true)
  }

  const handleSaveBanner = () => {
    if (!editingBanner) return

    if (banners.find(b => b.id === editingBanner.id)) {
      setBanners(banners.map(b => b.id === editingBanner.id ? editingBanner : b))
    } else {
      setBanners([...banners, editingBanner])
    }
    
    setIsDialogOpen(false)
    setEditingBanner(null)
  }

  const handleDeleteBanner = (id: number) => {
    setBanners(banners.filter(b => b.id !== id))
  }

  const toggleBannerStatus = (id: number) => {
    setBanners(banners.map(b => 
      b.id === id ? { ...b, isActive: !b.isActive } : b
    ))
  }

  const handleImageUpload = () => {
    const mockImageUrl = `/placeholder.svg?height=200&width=800&text=Banner+${Date.now()}`
    if (editingBanner) {
      setEditingBanner({ ...editingBanner, image: mockImageUrl })
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Promotional Banners</CardTitle>
          <Button onClick={handleAddBanner}>
            <Plus className="mr-2 h-4 w-4" />
            Add Banner
          </Button>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Image</TableHead>
                  <TableHead>Title</TableHead>
                  <TableHead>Position</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Duration</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {banners.map((banner) => (
                  <TableRow key={banner.id}>
                    <TableCell>
                      <div className="w-16 h-10 bg-gray-100 rounded flex items-center justify-center overflow-hidden">
                        {banner.image ? (
                          <img 
                            src={banner.image || "/placeholder.svg"} 
                            alt={banner.title}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <ImageIcon className="h-4 w-4 text-gray-400" />
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="font-medium">{banner.title || 'Untitled'}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="capitalize">
                        {banner.position}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={banner.isActive ? "default" : "secondary"}>
                        {banner.isActive ? "Active" : "Inactive"}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm">
                      {banner.startDate} to {banner.endDate}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => toggleBannerStatus(banner.id)}
                        >
                          {banner.isActive ? (
                            <EyeOff className="h-4 w-4" />
                          ) : (
                            <Eye className="h-4 w-4" />
                          )}
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleEditBanner(banner)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeleteBanner(banner.id)}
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
              {editingBanner?.id && banners.find(b => b.id === editingBanner.id) ? 'Edit Banner' : 'Add New Banner'}
            </DialogTitle>
          </DialogHeader>
          {editingBanner && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="bannerTitle">Banner Title *</Label>
                  <Input
                    id="bannerTitle"
                    value={editingBanner.title}
                    onChange={(e) => setEditingBanner({ ...editingBanner, title: e.target.value })}
                    placeholder="Enter banner title"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="position">Position</Label>
                  <Select
                    value={editingBanner.position}
                    onValueChange={(value: Banner['position']) => 
                      setEditingBanner({ ...editingBanner, position: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="header">Header</SelectItem>
                      <SelectItem value="sidebar">Sidebar</SelectItem>
                      <SelectItem value="footer">Footer</SelectItem>
                      <SelectItem value="popup">Popup</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="bannerDescription">Description</Label>
                <Textarea
                  id="bannerDescription"
                  value={editingBanner.description}
                  onChange={(e) => setEditingBanner({ ...editingBanner, description: e.target.value })}
                  placeholder="Enter banner description"
                  rows={2}
                />
              </div>

              <div className="space-y-2">
                <Label>Banner Image</Label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
                  {editingBanner.image ? (
                    <div className="text-center">
                      <img 
                        src={editingBanner.image || "/placeholder.svg"} 
                        alt="Banner preview"
                        className="mx-auto h-32 object-cover rounded"
                      />
                      <div className="mt-2 flex gap-2 justify-center">
                        <Button variant="outline" size="sm" onClick={handleImageUpload}>
                          Change Image
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={() => setEditingBanner({ ...editingBanner, image: "" })}
                        >
                          Remove
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center">
                      <Upload className="mx-auto h-8 w-8 text-gray-400" />
                      <p className="mt-2 text-sm text-gray-600">Upload banner image</p>
                      <Button variant="outline" size="sm" className="mt-2" onClick={handleImageUpload}>
                        Choose File
                      </Button>
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="bannerLink">Link URL</Label>
                <Input
                  id="bannerLink"
                  value={editingBanner.link}
                  onChange={(e) => setEditingBanner({ ...editingBanner, link: e.target.value })}
                  placeholder="/deals or https://example.com"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="startDate">Start Date</Label>
                  <Input
                    id="startDate"
                    type="date"
                    value={editingBanner.startDate}
                    onChange={(e) => setEditingBanner({ ...editingBanner, startDate: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="endDate">End Date</Label>
                  <Input
                    id="endDate"
                    type="date"
                    value={editingBanner.endDate}
                    onChange={(e) => setEditingBanner({ ...editingBanner, endDate: e.target.value })}
                  />
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Switch
                  checked={editingBanner.isActive}
                  onCheckedChange={(checked) => setEditingBanner({ ...editingBanner, isActive: checked })}
                />
                <Label>Active</Label>
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleSaveBanner}>
                  Save Banner
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
