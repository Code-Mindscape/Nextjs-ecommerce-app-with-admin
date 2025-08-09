"use client"

import Link from "next/link"
import { Search, ShoppingCart, User, Menu, Sun, Moon, X } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet"
import { Badge } from "@/components/ui/badge"
import { useTheme } from "next-themes"
import { useState } from "react"

export function Navbar() {
  const { setTheme, theme } = useTheme()
  const [isSearchOpen, setIsSearchOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 sm:h-16 items-center px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2 mr-4 sm:mr-6">
          <div className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <span className="text-xs sm:text-sm font-bold">EB</span>
          </div>
          <span className="text-lg sm:text-xl font-bold hidden xs:block">E-Buy</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-4 xl:space-x-6">
          <Link href="/" className="text-sm font-medium hover:text-primary transition-colors">
            Home
          </Link>
          <Link href="/products" className="text-sm font-medium hover:text-primary transition-colors">
            Products
          </Link>
          <Link href="/categories" className="text-sm font-medium hover:text-primary transition-colors">
            Categories
          </Link>
          <Link href="/deals" className="text-sm font-medium hover:text-primary transition-colors">
            Deals
          </Link>
        </nav>

        {/* Search Bar - Desktop */}
        <div className="hidden md:flex flex-1 max-w-sm lg:max-w-md xl:max-w-lg mx-4 lg:mx-6">
          <div className="relative w-full">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search products..."
              className="pl-8 h-9"
            />
          </div>
        </div>

        {/* Mobile Search Toggle */}
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden mr-2"
          onClick={() => setIsSearchOpen(!isSearchOpen)}
        >
          <Search className="h-4 w-4" />
        </Button>

        {/* Right Side Actions */}
        <div className="flex items-center space-x-1 sm:space-x-2">
          {/* Theme Toggle */}
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 sm:h-9 sm:w-9"
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
          >
            <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            <span className="sr-only">Toggle theme</span>
          </Button>

          {/* Cart */}
          <Button variant="ghost" size="icon" className="h-8 w-8 sm:h-9 sm:w-9 relative" asChild>
            <Link href="/cart">
              <ShoppingCart className="h-4 w-4" />
              <Badge className="absolute -top-1 -right-1 h-4 w-4 sm:h-5 sm:w-5 flex items-center justify-center p-0 text-xs">
                3
              </Badge>
            </Link>
          </Button>

          {/* User Menu - Desktop */}
          <div className="hidden sm:block">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-9 w-9">
                  <User className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem asChild>
                  <Link href="/account">My Account</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/orders">Orders</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/wishlist">Wishlist</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/login">Login</Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Mobile Menu */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8 sm:h-9 sm:w-9 lg:hidden">
                <Menu className="h-4 w-4" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[280px] sm:w-[320px]">
              <div className="flex flex-col h-full">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
                      <span className="text-sm font-bold">EB</span>
                    </div>
                    <span className="text-xl font-bold">E-Buy</span>
                  </div>
                </div>

                {/* Mobile Navigation */}
                <nav className="flex flex-col space-y-4 mb-6">
                  <SheetClose asChild>
                    <Link href="/" className="text-lg font-medium hover:text-primary transition-colors">
                      Home
                    </Link>
                  </SheetClose>
                  <SheetClose asChild>
                    <Link href="/products" className="text-lg font-medium hover:text-primary transition-colors">
                      Products
                    </Link>
                  </SheetClose>
                  <SheetClose asChild>
                    <Link href="/categories" className="text-lg font-medium hover:text-primary transition-colors">
                      Categories
                    </Link>
                  </SheetClose>
                  <SheetClose asChild>
                    <Link href="/deals" className="text-lg font-medium hover:text-primary transition-colors">
                      Deals
                    </Link>
                  </SheetClose>
                </nav>

                {/* Mobile User Menu */}
                <div className="flex flex-col space-y-3 pt-4 border-t">
                  <SheetClose asChild>
                    <Link href="/account" className="text-base font-medium hover:text-primary transition-colors">
                      My Account
                    </Link>
                  </SheetClose>
                  <SheetClose asChild>
                    <Link href="/orders" className="text-base font-medium hover:text-primary transition-colors">
                      Orders
                    </Link>
                  </SheetClose>
                  <SheetClose asChild>
                    <Link href="/wishlist" className="text-base font-medium hover:text-primary transition-colors">
                      Wishlist
                    </Link>
                  </SheetClose>
                  <SheetClose asChild>
                    <Link href="/login" className="text-base font-medium hover:text-primary transition-colors">
                      Login
                    </Link>
                  </SheetClose>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      {/* Mobile Search Bar */}
      {isSearchOpen && (
        <div className="md:hidden border-t bg-background p-4">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search products..."
              className="pl-8"
              autoFocus
            />
          </div>
        </div>
      )}
    </header>
  )
}
