"use client"

import { useState } from "react"
import Link from "next/link"
import { Search, ShoppingBag, User, Heart, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet"

const categories = [
  { name: "Women", href: "/women" },
  { name: "Men", href: "/men" },
  { name: "Streetwear", href: "/streetwear" },
  { name: "Accessories", href: "/accessories" },
  { name: "Sale", href: "/sale", highlight: true },
]

export function Navbar() {
  const [isSearchOpen, setIsSearchOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full bg-primary text-primary-foreground">
      {/* Top banner */}
      <div className="bg-accent text-accent-foreground text-center py-2 text-sm font-medium">
        FREE SHIPPING ON ORDERS OVER $49 | USE CODE: AMG20 FOR 20% OFF
      </div>

      <nav className="border-b border-primary-foreground/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Mobile menu */}
            <Sheet>
              <SheetTrigger asChild className="lg:hidden">
                <Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-primary-foreground/10">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[300px] bg-primary text-primary-foreground">
                <div className="flex flex-col gap-6 mt-8">
                  {categories.map((category) => (
                    <Link
                      key={category.name}
                      href={category.href}
                      className={`text-lg font-medium transition-colors hover:text-primary-foreground/70 ${
                        category.highlight ? "text-accent" : ""
                      }`}
                    >
                      {category.name}
                    </Link>
                  ))}
                </div>
              </SheetContent>
            </Sheet>

            {/* Logo */}
            <Link href="/" className="flex items-center">
              <span className="text-2xl font-bold tracking-tight">AMG</span>
            </Link>

            {/* Desktop navigation */}
            <div className="hidden lg:flex lg:items-center lg:gap-8">
              {categories.map((category) => (
                <Link
                  key={category.name}
                  href={category.href}
                  className={`text-sm font-medium transition-colors hover:text-primary-foreground/70 ${
                    category.highlight ? "text-accent font-semibold" : ""
                  }`}
                >
                  {category.name}
                </Link>
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              {/* Search - Desktop */}
              <div className="hidden md:flex items-center">
                {isSearchOpen ? (
                  <div className="flex items-center gap-2">
                    <Input
                      type="search"
                      placeholder="Search..."
                      className="w-48 bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50"
                    />
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setIsSearchOpen(false)}
                      className="text-primary-foreground hover:bg-primary-foreground/10"
                    >
                      <X className="h-5 w-5" />
                    </Button>
                  </div>
                ) : (
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setIsSearchOpen(true)}
                    className="text-primary-foreground hover:bg-primary-foreground/10"
                  >
                    <Search className="h-5 w-5" />
                    <span className="sr-only">Search</span>
                  </Button>
                )}
              </div>

              {/* Mobile Search */}
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden text-primary-foreground hover:bg-primary-foreground/10"
              >
                <Search className="h-5 w-5" />
                <span className="sr-only">Search</span>
              </Button>

              <Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-primary-foreground/10">
                <User className="h-5 w-5" />
                <span className="sr-only">Account</span>
              </Button>

              <Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-primary-foreground/10">
                <Heart className="h-5 w-5" />
                <span className="sr-only">Wishlist</span>
              </Button>

              <Button variant="ghost" size="icon" className="relative text-primary-foreground hover:bg-primary-foreground/10">
                <ShoppingBag className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-accent text-accent-foreground text-xs flex items-center justify-center font-medium">
                  3
                </span>
                <span className="sr-only">Cart</span>
              </Button>
            </div>
          </div>
        </div>
      </nav>
    </header>
  )
}
