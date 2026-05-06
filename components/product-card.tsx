"use client"

import { useState } from "react"
import Image from "next/image"
import { Heart, ShoppingCart, Eye } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface ProductCardProps {
  id: number
  name: string
  price: number
  originalPrice?: number
  image: string
  badge?: "new" | "sale" | "trending"
  discount?: number
}

export function ProductCard({
  name,
  price,
  originalPrice,
  image,
  badge,
  discount,
}: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [isWishlisted, setIsWishlisted] = useState(false)

  return (
    <div
      className="group relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image container */}
      <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-secondary">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Badge */}
        {badge && (
          <span
            className={cn(
              "absolute top-3 left-3 px-2 py-1 text-xs font-semibold uppercase rounded",
              badge === "sale" && "bg-sale text-sale-foreground",
              badge === "new" && "bg-new text-new-foreground",
              badge === "trending" && "bg-accent text-accent-foreground"
            )}
          >
            {badge === "sale" && discount ? `-${discount}%` : badge}
          </span>
        )}

        {/* Wishlist button */}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsWishlisted(!isWishlisted)}
          className={cn(
            "absolute top-3 right-3 h-9 w-9 rounded-full bg-background/80 backdrop-blur-sm text-foreground hover:bg-background transition-all",
            isWishlisted && "text-sale"
          )}
        >
          <Heart className={cn("h-5 w-5", isWishlisted && "fill-current")} />
        </Button>

        {/* Quick actions */}
        <div
          className={cn(
            "absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent transition-all duration-300",
            isHovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          )}
        >
          <div className="flex gap-2">
            <Button
              className="flex-1 bg-background text-foreground hover:bg-background/90"
              size="sm"
            >
              <ShoppingCart className="h-4 w-4 mr-2" />
              Add to Cart
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="bg-background/80 border-background text-foreground hover:bg-background"
            >
              <Eye className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Product info */}
      <div className="mt-4 space-y-1">
        <h3 className="text-sm font-medium text-foreground line-clamp-2 group-hover:text-foreground/70 transition-colors">
          {name}
        </h3>
        <div className="flex items-center gap-2">
          <span className="text-base font-bold text-foreground">
            R{price.toFixed(2)}
          </span>
          {originalPrice && (
            <span className="text-sm text-muted-foreground line-through">
              R{originalPrice.toFixed(2)}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}
