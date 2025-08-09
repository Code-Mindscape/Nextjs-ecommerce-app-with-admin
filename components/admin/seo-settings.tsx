"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Search, Globe, TrendingUp } from 'lucide-react'

export function SeoSettings() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="h-5 w-5" />
            Meta Tags & SEO
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="metaTitle">Meta Title</Label>
            <Input 
              id="metaTitle" 
              defaultValue="E-Buy - Your Trusted Online Shopping Destination"
              placeholder="Enter meta title (50-60 characters)"
            />
            <p className="text-xs text-muted-foreground">
              Current length: 45 characters <Badge variant="secondary">Good</Badge>
            </p>
          </div>
          <div className="space-y-2">
            <Label htmlFor="metaDescription">Meta Description</Label>
            <Textarea
              id="metaDescription"
              defaultValue="Shop the latest products with fast shipping, great prices, and excellent customer service. Discover electronics, fashion, home goods and more."
              placeholder="Enter meta description (150-160 characters)"
              rows={3}
            />
            <p className="text-xs text-muted-foreground">
              Current length: 142 characters <Badge variant="secondary">Good</Badge>
            </p>
          </div>
          <div className="space-y-2">
            <Label htmlFor="keywords">Meta Keywords</Label>
            <Input 
              id="keywords" 
              placeholder="online shopping, ecommerce, electronics, fashion"
            />
            <p className="text-xs text-muted-foreground">
              Separate keywords with commas
            </p>
          </div>
          <div className="space-y-2">
            <Label htmlFor="ogTitle">Open Graph Title</Label>
            <Input 
              id="ogTitle" 
              placeholder="Title for social media sharing"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="ogDescription">Open Graph Description</Label>
            <Textarea
              id="ogDescription"
              placeholder="Description for social media sharing"
              rows={2}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="h-5 w-5" />
            Search Engine Settings
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Enable Search Engine Indexing</Label>
              <p className="text-sm text-muted-foreground">
                Allow search engines to index your site
              </p>
            </div>
            <Switch defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Generate XML Sitemap</Label>
              <p className="text-sm text-muted-foreground">
                Automatically generate and update sitemap.xml
              </p>
            </div>
            <Switch defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Enable Robots.txt</Label>
              <p className="text-sm text-muted-foreground">
                Generate robots.txt file for search engines
              </p>
            </div>
            <Switch defaultChecked />
          </div>
          <div className="space-y-2">
            <Label htmlFor="googleAnalytics">Google Analytics ID</Label>
            <Input 
              id="googleAnalytics" 
              placeholder="G-XXXXXXXXXX or UA-XXXXXXXXX-X"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="googleSearchConsole">Google Search Console</Label>
            <Input 
              id="googleSearchConsole" 
              placeholder="Verification meta tag content"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="facebookPixel">Facebook Pixel ID</Label>
            <Input 
              id="facebookPixel" 
              placeholder="Facebook Pixel ID for tracking"
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Performance & Schema
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Enable Schema Markup</Label>
              <p className="text-sm text-muted-foreground">
                Add structured data for better search results
              </p>
            </div>
            <Switch defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Enable Breadcrumbs</Label>
              <p className="text-sm text-muted-foreground">
                Show breadcrumb navigation on pages
              </p>
            </div>
            <Switch defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Optimize Images</Label>
              <p className="text-sm text-muted-foreground">
                Automatically optimize images for better performance
              </p>
            </div>
            <Switch defaultChecked />
          </div>
          <div className="space-y-2">
            <Label htmlFor="canonicalUrl">Canonical URL</Label>
            <Input 
              id="canonicalUrl" 
              placeholder="https://yourstore.com"
            />
          </div>
          <div className="pt-4">
            <Button variant="outline" className="w-full">
              Generate SEO Report
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
