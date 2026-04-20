"use client"

import Link from "next/link"
import { Car, Bike, Truck, Ship, Home, Tractor } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface CategoryIconsProps {
  categories: {
    name: string
    slug: string
    icon: string | null
    count: number
  }[]
  activeCategory?: string
}

const iconMap: Record<string, typeof Car> = {
  car: Car,
  bike: Bike,
  truck: Truck,
  ship: Ship,
  home: Home,
  tractor: Tractor,
}

export function CategoryIcons({ categories, activeCategory }: CategoryIconsProps) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
      {categories.map((category) => {
        const Icon = iconMap[category.icon || "car"] || Car
        const isActive = activeCategory === category.slug

        return (
          <Link
            key={category.slug}
            href={`/?categoria=${category.slug}`}
            className={cn(
              "group flex flex-col items-center gap-2 transition-colors",
              isActive ? "text-primary" : "text-muted-foreground hover:text-primary"
            )}
          >
            <div className="relative">
              <Icon
                className={cn(
                  "h-8 w-8 transition-transform group-hover:scale-110",
                  isActive && "text-primary"
                )}
              />
              <Badge className="absolute -right-3 -top-2 h-5 min-w-5 items-center justify-center rounded-full bg-pink-500 p-0 text-xs text-white">
                {category.count}
              </Badge>
            </div>
            <span className="text-sm font-medium">{category.name}</span>
          </Link>
        )
      })}
    </div>
  )
}
