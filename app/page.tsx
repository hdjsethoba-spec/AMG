import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { ProductSection } from "@/components/product-section"
import { PromoSection } from "@/components/promo-section"
import { Newsletter } from "@/components/newsletter"
import { Footer } from "@/components/footer"

const newArrivalsProducts = [
  {
    id: 1,
    name: "Oversized Cotton Blend T-Shirt",
    price: 24.99,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&q=80",
    badge: "new" as const,
  },
  {
    id: 2,
    name: "High-Waisted Wide Leg Jeans",
    price: 49.99,
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&q=80",
    badge: "new" as const,
  },
  {
    id: 3,
    name: "Cropped Knit Cardigan",
    price: 39.99,
    image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400&q=80",
    badge: "new" as const,
  },
  {
    id: 4,
    name: "Pleated Midi Skirt",
    price: 34.99,
    image: "https://images.unsplash.com/photo-1583496661160-fb5886a0uj42?w=400&q=80",
    badge: "new" as const,
  },
  {
    id: 5,
    name: "Relaxed Fit Blazer",
    price: 69.99,
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&q=80",
    badge: "new" as const,
  },
  {
    id: 6,
    name: "Ribbed Bodycon Dress",
    price: 29.99,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&q=80",
    badge: "new" as const,
  },
  {
    id: 7,
    name: "Utility Cargo Pants",
    price: 44.99,
    image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=400&q=80",
    badge: "new" as const,
  },
  {
    id: 8,
    name: "Satin Slip Blouse",
    price: 32.99,
    image: "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=400&q=80",
    badge: "new" as const,
  },
]

const trendingProducts = [
  {
    id: 9,
    name: "Vintage Graphic Hoodie",
    price: 34.99,
    originalPrice: 59.99,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&q=80",
    badge: "sale" as const,
    discount: 40,
  },
  {
    id: 10,
    name: "Leather Mini Crossbody Bag",
    price: 29.99,
    originalPrice: 49.99,
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&q=80",
    badge: "sale" as const,
    discount: 40,
  },
  {
    id: 11,
    name: "Chunky Platform Sneakers",
    price: 59.99,
    originalPrice: 89.99,
    image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=400&q=80",
    badge: "sale" as const,
    discount: 33,
  },
  {
    id: 12,
    name: "Oversized Denim Jacket",
    price: 54.99,
    originalPrice: 79.99,
    image: "https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=400&q=80",
    badge: "sale" as const,
    discount: 30,
  },
  {
    id: 13,
    name: "Gold Chain Necklace Set",
    price: 19.99,
    originalPrice: 39.99,
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&q=80",
    badge: "sale" as const,
    discount: 50,
  },
  {
    id: 14,
    name: "Retro Sunglasses",
    price: 14.99,
    originalPrice: 24.99,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400&q=80",
    badge: "sale" as const,
    discount: 40,
  },
  {
    id: 15,
    name: "Corset Style Top",
    price: 27.99,
    originalPrice: 44.99,
    image: "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=400&q=80",
    badge: "sale" as const,
    discount: 38,
  },
  {
    id: 16,
    name: "Bucket Hat",
    price: 12.99,
    originalPrice: 19.99,
    image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=400&q=80",
    badge: "sale" as const,
    discount: 35,
  },
]

const streetwearProducts = [
  {
    id: 17,
    name: "Tech Fleece Joggers",
    price: 64.99,
    image: "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=400&q=80",
    badge: "trending" as const,
  },
  {
    id: 18,
    name: "Oversized Band Tee",
    price: 29.99,
    image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&q=80",
    badge: "trending" as const,
  },
  {
    id: 19,
    name: "Puffer Vest",
    price: 49.99,
    image: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=400&q=80",
    badge: "trending" as const,
  },
  {
    id: 20,
    name: "Cargo Shorts",
    price: 34.99,
    image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=400&q=80",
    badge: "trending" as const,
  },
]

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />

      <ProductSection
        title="New Arrivals"
        subtitle="Fresh drops just for you — shop the latest styles"
        products={newArrivalsProducts}
        viewAllHref="/new-arrivals"
      />

      <PromoSection />

      <ProductSection
        title="Trending Now"
        subtitle="Hot deals you don't want to miss"
        products={trendingProducts}
        viewAllHref="/trending"
      />

      <ProductSection
        title="Streetwear Essentials"
        subtitle="Level up your street style"
        products={streetwearProducts}
        viewAllHref="/streetwear"
      />

      <Newsletter />
      <Footer />
    </main>
  )
}
