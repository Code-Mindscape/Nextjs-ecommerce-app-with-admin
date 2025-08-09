import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { CreditCard, Smartphone, Banknote } from 'lucide-react'

export function PaymentSettings() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Payment Methods</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex items-center space-x-3">
                <CreditCard className="h-5 w-5" />
                <div>
                  <Label className="text-base">Credit/Debit Cards</Label>
                  <p className="text-sm text-muted-foreground">Accept Visa, Mastercard, American Express</p>
                </div>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex items-center space-x-3">
                <Smartphone className="h-5 w-5" />
                <div>
                  <Label className="text-base">Digital Wallets</Label>
                  <p className="text-sm text-muted-foreground">PayPal, Apple Pay, Google Pay</p>
                </div>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex items-center space-x-3">
                <Banknote className="h-5 w-5" />
                <div>
                  <Label className="text-base">Bank Transfer</Label>
                  <p className="text-sm text-muted-foreground">Direct bank transfers</p>
                </div>
              </div>
              <Switch />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Payment Configuration</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="stripeKey">Stripe Publishable Key</Label>
              <Input id="stripeKey" placeholder="pk_test_..." />
            </div>
            <div className="space-y-2">
              <Label htmlFor="stripeSecret">Stripe Secret Key</Label>
              <Input id="stripeSecret" type="password" placeholder="sk_test_..." />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="paypalClient">PayPal Client ID</Label>
              <Input id="paypalClient" placeholder="Client ID" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="paypalSecret">PayPal Secret</Label>
              <Input id="paypalSecret" type="password" placeholder="Secret" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
