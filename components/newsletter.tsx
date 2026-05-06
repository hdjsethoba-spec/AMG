"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Mail, CheckCircle } from "lucide-react"

export function Newsletter() {
  const [email, setEmail] = useState("")
  const [isSubscribed, setIsSubscribed] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setIsSubscribed(true)
      setEmail("")
    }
  }

  return (
    <section className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="text-center max-w-2xl mx-auto">
          <div className="flex justify-center mb-6">
            <div className="p-3 rounded-full bg-primary-foreground/10">
              <Mail className="h-8 w-8" />
            </div>
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Join the AMG Family
          </h2>
          <p className="mt-4 text-primary-foreground/80">
            Subscribe to our newsletter and get 15% off your first order. Plus,
            be the first to know about exclusive deals and new arrivals.
          </p>

          {isSubscribed ? (
            <div className="mt-8 flex items-center justify-center gap-2 text-lg">
              <CheckCircle className="h-6 w-6" />
              <span>Thanks for subscribing!</span>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            >
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1 bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50 focus:ring-primary-foreground"
              />
              <Button
                type="submit"
                className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 font-semibold whitespace-nowrap"
              >
                Subscribe
              </Button>
            </form>
          )}

          <p className="mt-4 text-sm text-primary-foreground/60">
            By subscribing, you agree to our Privacy Policy and consent to
            receive updates.
          </p>
        </div>
      </div>
    </section>
  )
}
