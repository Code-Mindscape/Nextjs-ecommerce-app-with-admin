"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Textarea } from "@/components/ui/textarea"

export function CheckoutForm() {
  return (
    <div className="space-y-4 sm:space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-lg sm:text-xl">Shipping Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 sm:space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <div className="space-y-2">
              <Label htmlFor="firstName" className="text-sm">First Name</Label>
              <Input id="firstName" placeholder="John" className="h-9 sm:h-10" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="lastName" className="text-sm">Last Name</Label>
              <Input id="lastName" placeholder="Doe" className="h-9 sm:h-10" />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="email" className="text-sm">Email</Label>
            <Input id="email" type="email" placeholder="john@example.com" className="h-9 sm:h-10" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="phone" className="text-sm">Phone</Label>
            <Input id="phone" type="tel" placeholder="+1 (555) 123-4567" className="h-9 sm:h-10" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="address" className="text-sm">Address</Label>
            <Input id="address" placeholder="123 Main St" className="h-9 sm:h-10" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <div className="space-y-2">
              <Label htmlFor="city" className="text-sm">City</Label>
              <Input id="city" placeholder="New York" className="h-9 sm:h-10" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="state" className="text-sm">State</Label>
              <Select>
                <SelectTrigger className="h-9 sm:h-10">
                  <SelectValue placeholder="Select state" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ny">New York</SelectItem>
                  <SelectItem value="ca">California</SelectItem>
                  <SelectItem value="tx">Texas</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <div className="space-y-2">
              <Label htmlFor="zip" className="text-sm">ZIP Code</Label>
              <Input id="zip" placeholder="10001" className="h-9 sm:h-10" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="country" className="text-sm">Country</Label>
              <Select>
                <SelectTrigger className="h-9 sm:h-10">
                  <SelectValue placeholder="Select country" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="us">United States</SelectItem>
                  <SelectItem value="ca">Canada</SelectItem>
                  <SelectItem value="uk">United Kingdom</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg sm:text-xl">Payment Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 sm:space-y-4">
          <div className="space-y-2">
            <Label htmlFor="cardNumber" className="text-sm">Card Number</Label>
            <Input id="cardNumber" placeholder="1234 5678 9012 3456" className="h-9 sm:h-10" />
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <div className="space-y-2">
              <Label htmlFor="expiry" className="text-sm">Expiry Date</Label>
              <Input id="expiry" placeholder="MM/YY" className="h-9 sm:h-10" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="cvv" className="text-sm">CVV</Label>
              <Input id="cvv" placeholder="123" className="h-9 sm:h-10" />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="cardName" className="text-sm">Name on Card</Label>
            <Input id="cardName" placeholder="John Doe" className="h-9 sm:h-10" />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg sm:text-xl">Order Notes</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Label htmlFor="notes" className="text-sm">Special Instructions</Label>
            <Textarea
              id="notes"
              placeholder="Any special delivery instructions..."
              rows={3}
              className="resize-none"
            />
          </div>
        </CardContent>
      </Card>

      <Button className="w-full h-11 sm:h-12 text-sm sm:text-base" size="lg">
        Place Order
      </Button>
    </div>
  )
}
