"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { User, Package, Heart, MapPin, CreditCard, Bell, Shield, LogOut } from 'lucide-react'
import { cn } from "@/lib/utils"

const menuItems = [
  {
    title: "Profile Information",
    href: "/profile",
    icon: User
  },
  {
    title: "Order History",
    href: "/orders",
    icon: Package
  },
  {
    title: "Wishlist",
    href: "/wishlist",
    icon: Heart
  },
  {
    title: "Addresses",
    href: "/profile/addresses",
    icon: MapPin
  },
  {
    title: "Payment Methods",
    href: "/profile/payments",
    icon: CreditCard
  },
  {
    title: "Notifications",
    href: "/profile/notifications",
    icon: Bell
  },
  {
    title: "Security",
    href: "/profile/security",
    icon: Shield
  }
]

export function ProfileSidebar() {
  const pathname = usePathname()

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="p-6 text-center">
          <Avatar className="h-20 w-20 mx-auto mb-4">
            <AvatarImage src="/placeholder.svg?height=80&width=80&text=JD" />
            <AvatarFallback>JD</AvatarFallback>
          </Avatar>
          <h3 className="font-semibold">John Doe</h3>
          <p className="text-sm text-muted-foreground">john.doe@example.com</p>
          <p className="text-xs text-muted-foreground mt-1">Member since 2023</p>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-0">
          <nav className="space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href
              
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center px-4 py-3 text-sm font-medium rounded-none hover:bg-muted transition-colors",
                    isActive && "bg-primary/10 text-primary border-r-2 border-primary"
                  )}
                >
                  <Icon className="h-4 w-4 mr-3" />
                  {item.title}
                </Link>
              )
            })}
            <button className="flex items-center px-4 py-3 text-sm font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-950 w-full text-left transition-colors">
              <LogOut className="h-4 w-4 mr-3" />
              Sign Out
            </button>
          </nav>
        </CardContent>
      </Card>
    </div>
  )
}
