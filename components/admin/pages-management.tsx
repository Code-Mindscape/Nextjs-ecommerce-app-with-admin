"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { Plus, Edit, Trash2, Eye, EyeOff, FileText } from 'lucide-react'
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

interface Page {
  id: number
  title: string
  slug: string
  content: string
  isPublished: boolean
  createdAt: string
  updatedAt: string
}

export function PagesManagement() {
  const [pages, setPages] = useState<Page[]>([
    {
      id: 1,
      title: "About Us",
      slug: "about-us",
      content: "Learn more about our company and mission...",
      isPublished: true,
      createdAt: "2024-01-15",
      updatedAt: "2024-01-20"
    },
    {
      id: 2,
      title: "Privacy Policy",
      slug: "privacy-policy",
      content: "Our privacy policy and data handling practices...",
      isPublished: true,
      createdAt: "2024-01-10",
      updatedAt: "2024-01-18"
    },
    {
      id: 3,
      title: "Terms of Service",
      slug: "terms-of-service",
      content: "Terms and conditions for using our service...",
      isPublished: true,
      createdAt: "2024-01-10",
      updatedAt: "2024-01-15"
    }
  ])

  const [editingPage, setEditingPage] = useState<Page | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const handleAddPage = () => {
    const newPage: Page = {
      id: Date.now(),
      title: "",
      slug: "",
      content: "",
      isPublished: false,
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0]
    }
    setEditingPage(newPage)
    setIsDialogOpen(true)
  }

  const handleEditPage = (page: Page) => {
    setEditingPage(page)
    setIsDialogOpen(true)
  }

  const handleSavePage = () => {
    if (!editingPage) return

    const updatedPage = {
      ...editingPage,
      updatedAt: new Date().toISOString().split('T')[0]
    }

    if (pages.find(p => p.id === editingPage.id)) {
      setPages(pages.map(p => p.id === editingPage.id ? updatedPage : p))
    } else {
      setPages([...pages, updatedPage])
    }
    
    setIsDialogOpen(false)
    setEditingPage(null)
  }

  const handleDeletePage = (id: number) => {
    setPages(pages.filter(p => p.id !== id))
  }

  const togglePageStatus = (id: number) => {
    setPages(pages.map(p => 
      p.id === id ? { ...p, isPublished: !p.isPublished } : p
    ))
  }

  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Static Pages</CardTitle>
          <Button onClick={handleAddPage}>
            <Plus className="mr-2 h-4 w-4" />
            Add Page
          </Button>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Title</TableHead>
                  <TableHead>Slug</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Last Updated</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pages.map((page) => (
                  <TableRow key={page.id}>
                    <TableCell className="font-medium flex items-center gap-2">
                      <FileText className="h-4 w-4" />
                      {page.title || 'Untitled'}
                    </TableCell>
                    <TableCell className="font-mono text-sm">/{page.slug}</TableCell>
                    <TableCell>
                      <Badge variant={page.isPublished ? "default" : "secondary"}>
                        {page.isPublished ? "Published" : "Draft"}
                      </Badge>
                    </TableCell>
                    <TableCell>{page.updatedAt}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => togglePageStatus(page.id)}
                        >
                          {page.isPublished ? (
                            <EyeOff className="h-4 w-4" />
                          ) : (
                            <Eye className="h-4 w-4" />
                          )}
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleEditPage(page)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeletePage(page.id)}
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
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingPage?.id && pages.find(p => p.id === editingPage.id) ? 'Edit Page' : 'Add New Page'}
            </DialogTitle>
          </DialogHeader>
          {editingPage && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="pageTitle">Page Title *</Label>
                  <Input
                    id="pageTitle"
                    value={editingPage.title}
                    onChange={(e) => {
                      const title = e.target.value
                      setEditingPage({ 
                        ...editingPage, 
                        title,
                        slug: editingPage.slug || generateSlug(title)
                      })
                    }}
                    placeholder="Enter page title"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="pageSlug">URL Slug *</Label>
                  <Input
                    id="pageSlug"
                    value={editingPage.slug}
                    onChange={(e) => setEditingPage({ ...editingPage, slug: e.target.value })}
                    placeholder="page-url-slug"
                  />
                  <p className="text-xs text-muted-foreground">
                    Page will be available at: /{editingPage.slug}
                  </p>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="pageContent">Page Content</Label>
                <Textarea
                  id="pageContent"
                  value={editingPage.content}
                  onChange={(e) => setEditingPage({ ...editingPage, content: e.target.value })}
                  placeholder="Enter page content (HTML supported)"
                  rows={12}
                  className="font-mono text-sm"
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Switch
                    checked={editingPage.isPublished}
                    onCheckedChange={(checked) => setEditingPage({ ...editingPage, isPublished: checked })}
                  />
                  <Label>Published</Label>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleSavePage}>
                  Save Page
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
