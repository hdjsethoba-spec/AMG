import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Clock, Flame } from "lucide-react"

export function PromoSection() {
  return (
    <section className="py-12 sm:py-16 bg-secondary">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-6">
          {/* Sale Banner */}
          <div className="relative h-80 sm:h-96 rounded-xl overflow-hidden group">
            <Image
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80"
              alt="Sale Banner"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

            <div className="absolute inset-0 p-8 flex flex-col justify-end">
              <div className="flex items-center gap-2 mb-3">
                <Flame className="h-5 w-5 text-accent" />
                <span className="text-sm font-medium text-accent uppercase tracking-wider">
                  Limited Time
                </span>
              </div>
              <h3 className="text-3xl sm:text-4xl font-bold text-white mb-2">
                Up to 50% Off
              </h3>
              <p className="text-white/80 mb-6 max-w-xs">
                Grab your favorites before they&apos;re gone. Sale ends soon!
              </p>
              <Button
                asChild
                className="w-fit bg-accent text-accent-foreground hover:bg-accent/90"
              >
                <Link href="/sale">
                  Shop Sale
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>

            {/* Countdown badge */}
            <div className="absolute top-4 right-4 bg-background/90 backdrop-blur-sm rounded-lg px-4 py-2">
              <div className="flex items-center gap-2 text-foreground">
                <Clock className="h-4 w-4" />
                <span className="text-sm font-medium">Ends in 2d 14h</span>
              </div>
            </div>
          </div>

          {/* New Collection Banner */}
          <div className="relative h-80 sm:h-96 rounded-xl overflow-hidden group">
            <Image
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80"
              alt="New Collection"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

            <div className="absolute inset-0 p-8 flex flex-col justify-end">
              <span className="inline-block w-fit px-3 py-1 text-xs font-medium bg-new text-new-foreground rounded-full mb-3">
                Just Dropped
              </span>
              <h3 className="text-3xl sm:text-4xl font-bold text-white mb-2">
                Spring Collection
              </h3>
              <p className="text-white/80 mb-6 max-w-xs">
                Fresh styles for the new season. Discover what&apos;s trending now.
              </p>
              <Button
                asChild
                className="w-fit bg-background text-foreground hover:bg-background/90"
              >
                <Link href="/collections/spring">
                  Explore Now
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Features row */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { icon: "🚚", title: "Free Shipping", desc: "On orders over $49" },
            { icon: "↩️", title: "Easy Returns", desc: "30-day return policy" },
            { icon: "🔒", title: "Secure Checkout", desc: "100% protected" },
            { icon: "💬", title: "24/7 Support", desc: "Always here to help" },
          ].map((feature) => (
            <div
              key={feature.title}
              className="text-center p-6 rounded-xl bg-background border border-border"
            >
              <span className="text-3xl mb-3 block">{feature.icon}</span>
              <h4 className="font-semibold text-foreground">{feature.title}</h4>
              <p className="text-sm text-muted-foreground mt-1">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
