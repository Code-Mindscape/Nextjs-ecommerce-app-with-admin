import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Mail } from 'lucide-react'

export function NewsletterSection() {
  return (
    <section className="bg-primary text-primary-foreground py-12 sm:py-16">
      <div className="container px-4 text-center">
        <div className="max-w-2xl mx-auto">
          <Mail className="h-10 w-10 sm:h-12 sm:w-12 mx-auto mb-3 sm:mb-4" />
          <h2 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4">Stay Updated</h2>
          <p className="text-base sm:text-lg mb-6 sm:mb-8 opacity-90 px-4">
            Subscribe to our newsletter and be the first to know about new products, 
            exclusive deals, and special offers.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 max-w-md mx-auto px-4">
            <Input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 bg-white text-black h-10 sm:h-11"
            />
            <Button variant="secondary" className="whitespace-nowrap h-10 sm:h-11">
              Subscribe Now
            </Button>
          </div>
          <p className="text-xs sm:text-sm mt-3 sm:mt-4 opacity-75">
            No spam, unsubscribe at any time.
          </p>
        </div>
      </div>
    </section>
  )
}
