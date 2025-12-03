"use client"

import { Button } from "@/components/ui/button"
import { Smartphone, Laptop, Tablet, Headphones, Tv, Gamepad2, Watch, Camera } from "lucide-react"

interface CategoryFilterProps {
  selected: string | null
  onSelect: (category: string | null) => void
}

const categories = [
  { id: "smartphones", label: "Smartphones", icon: Smartphone },
  { id: "laptops", label: "Laptops", icon: Laptop },
  { id: "tablets", label: "Tablets", icon: Tablet },
  { id: "audio", label: "Audio", icon: Headphones },
  { id: "tv", label: "TV", icon: Tv },
  { id: "gaming", label: "Gaming", icon: Gamepad2 },
  { id: "wearables", label: "Wearables", icon: Watch },
  { id: "cameras", label: "Cámaras", icon: Camera },
]

export function CategoryFilter({ selected, onSelect }: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      <Button
        variant={selected === null ? "default" : "outline"}
        onClick={() => onSelect(null)}
        className={selected === null ? "bg-primary text-primary-foreground" : ""}
      >
        Todos
      </Button>
      {categories.map((category) => {
        const Icon = category.icon
        return (
          <Button
            key={category.id}
            variant={selected === category.id ? "default" : "outline"}
            onClick={() => onSelect(category.id)}
            className={selected === category.id ? "bg-primary text-primary-foreground" : ""}
          >
            <Icon className="h-4 w-4 mr-2" />
            {category.label}
          </Button>
        )
      })}
    </div>
  )
}
