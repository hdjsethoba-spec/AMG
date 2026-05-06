"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative">
      {/* Main Hero */}
      <div className="relative h-[70vh] min-h-[500px] max-h-[800px] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1920&q=80"
          alt="Fashion Hero"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />

        <div className="absolute inset-0 flex items-center">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
            <div className="max-w-xl">
              <span className="inline-block px-3 py-1 text-sm font-medium bg-accent text-accent-foreground rounded-full mb-4">
                New Season Collection
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight text-balance">
                Define Your Style
              </h1>
              <p className="mt-4 text-lg text-white/90 max-w-md">
                Discover the latest trends and express yourself with our exclusive fashion collection.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Button
                  asChild
                  size="lg"
                  className="bg-background text-foreground hover:bg-background/90 font-semibold"
                >
                  <Link href="/shop">
                    Shop Now
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="border-white text-white hover:bg-white hover:text-black bg-transparent"
                >
                  <Link href="/collections">View Collections</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Category Cards */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 -mt-20 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { name: "Women", image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&q=80", href: "/women" },
            { name: "Men", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80", href: "/men" },
            { name: "Streetwear", image: "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=400&q=80", href: "/streetwear" },
            { name: "Accessories", image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=400&q=80", href: "/accessories" },
          ].map((category) => (
            <Link
              key={category.name}
              href={category.href}
              className="group relative h-48 sm:h-64 rounded-lg overflow-hidden"
            >
              <Image
                src={category.image}
                alt={category.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-xl sm:text-2xl font-bold text-white">
                  {category.name}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
