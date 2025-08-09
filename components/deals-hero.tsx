"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Clock, Zap } from 'lucide-react'

export function DealsHero() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 45,
    seconds: 30
  })

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 }
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 }
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 }
        }
        return prev
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  return (
    <div className="bg-gradient-to-r from-red-500 to-pink-600 text-white py-16">
      <div className="container text-center">
        <div className="max-w-3xl mx-auto">
          <Badge className="bg-white/20 text-white mb-4" variant="secondary">
            <Zap className="h-4 w-4 mr-1" />
            Limited Time Offer
          </Badge>
          <h1 className="text-5xl font-bold mb-4">
            Mega Sale Event
          </h1>
          <p className="text-xl mb-8 opacity-90">
            Up to 70% off on thousands of products. Don't miss out on these incredible deals!
          </p>
          
          {/* Countdown Timer */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <Clock className="h-6 w-6" />
            <div className="flex items-center gap-2">
              <div className="bg-white/20 rounded-lg px-3 py-2">
                <div className="text-2xl font-bold">{timeLeft.hours.toString().padStart(2, '0')}</div>
                <div className="text-xs">Hours</div>
              </div>
              <span className="text-2xl">:</span>
              <div className="bg-white/20 rounded-lg px-3 py-2">
                <div className="text-2xl font-bold">{timeLeft.minutes.toString().padStart(2, '0')}</div>
                <div className="text-xs">Minutes</div>
              </div>
              <span className="text-2xl">:</span>
              <div className="bg-white/20 rounded-lg px-3 py-2">
                <div className="text-2xl font-bold">{timeLeft.seconds.toString().padStart(2, '0')}</div>
                <div className="text-xs">Seconds</div>
              </div>
            </div>
          </div>

          <Button size="lg" className="bg-white text-red-600 hover:bg-gray-100">
            Shop Now
          </Button>
        </div>
      </div>
    </div>
  )
}
