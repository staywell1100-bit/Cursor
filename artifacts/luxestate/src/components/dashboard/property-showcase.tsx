import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  ChevronLeft,
  ChevronRight,
  MapPin,
  Bed,
  Bath,
  Square,
  Heart,
  Camera,
  TrendingUp,
  CircleDot,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

const properties = [
  {
    id: 1,
    title: "Manhattan Penthouse",
    address: "432 Park Avenue, New York, NY",
    price: "$12,500,000",
    beds: 4,
    baths: 5,
    sqft: "6,200",
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1600047509358-9dc75507daeb?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&h=800&fit=crop",
    ],
    status: "Featured",
    statusColor: "bg-primary text-primary-foreground",
    type: "Penthouse",
    analytics: { views: 320, inquiries: 24, trend: "+16%" },
  },
  {
    id: 2,
    title: "Beverly Hills Estate",
    address: "1234 Sunset Boulevard, Los Angeles, CA",
    price: "$28,900,000",
    beds: 7,
    baths: 9,
    sqft: "15,000",
    images: [
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1613553497126-a44624272024?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200&h=800&fit=crop",
    ],
    status: "New",
    statusColor: "bg-emerald-500 text-white",
    type: "Estate",
    analytics: { views: 410, inquiries: 31, trend: "+22%" },
  },
  {
    id: 3,
    title: "Miami Beach Villa",
    address: "789 Ocean Drive, Miami Beach, FL",
    price: "$8,750,000",
    beds: 5,
    baths: 6,
    sqft: "7,800",
    images: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1600607687644-c7f34b5a4f4f?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1613977257365-aaae5a9817ff?w=1200&h=800&fit=crop",
    ],
    status: "Hot",
    statusColor: "bg-red-500 text-white",
    type: "Villa",
    analytics: { views: 295, inquiries: 19, trend: "+12%" },
  },
  {
    id: 4,
    title: "Malibu Beach House",
    address: "21456 Pacific Coast Hwy, Malibu, CA",
    price: "$15,200,000",
    beds: 6,
    baths: 7,
    sqft: "9,500",
    images: [
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1600047509782-20d39509f26d?w=1200&h=800&fit=crop",
    ],
    status: "Exclusive",
    statusColor: "bg-purple-500 text-white",
    type: "Mansion",
    analytics: { views: 540, inquiries: 40, trend: "+34%" },
  },
]

type PropertyItem = (typeof properties)[number]

type PropertyShowcaseProps = {
  searchQuery?: string
  propertyType?: string
  priceRange?: string
  viewMode?: "grid" | "list"
}

export function PropertyShowcase({
  searchQuery = "",
  propertyType = "All Types",
  priceRange = "Price: Any",
  viewMode = "grid",
}: PropertyShowcaseProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [likedProperties, setLikedProperties] = useState<number[]>([])
  const [activeGallery, setActiveGallery] = useState<{ propertyId: number; imageIndex: number } | null>(null)

  const normalizedQuery = searchQuery.trim().toLowerCase()
  const filteredProperties = properties.filter((property) => {
    const matchesQuery =
      !normalizedQuery ||
      property.title.toLowerCase().includes(normalizedQuery) ||
      property.address.toLowerCase().includes(normalizedQuery)

    const matchesType = propertyType === "All Types" || property.type === propertyType

    const numericPrice = Number(property.price.replace(/[$,]/g, ""))
    const matchesPrice =
      priceRange === "Price: Any" ||
      (priceRange === "$1M - $5M" && numericPrice >= 1_000_000 && numericPrice <= 5_000_000) ||
      (priceRange === "$5M - $10M" && numericPrice > 5_000_000 && numericPrice <= 10_000_000) ||
      (priceRange === "$10M+" && numericPrice > 10_000_000)

    return matchesQuery && matchesType && matchesPrice
  })

  const safeLength = Math.max(filteredProperties.length, 1)
  const next = () => setCurrentIndex((prev) => (prev + 1) % safeLength)
  const prev = () => setCurrentIndex((prev) => (prev - 1 + safeLength) % safeLength)

  const toggleLike = (id: number) => {
    setLikedProperties((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    )
  }

  const visibleProperties: PropertyItem[] =
    viewMode === "list"
      ? filteredProperties
      : [
          filteredProperties[currentIndex % safeLength],
          filteredProperties[(currentIndex + 1) % safeLength],
          filteredProperties[(currentIndex + 2) % safeLength],
        ].filter((property): property is PropertyItem => Boolean(property))

  const openGallery = (propertyId: number, imageIndex = 0) => {
    setActiveGallery({ propertyId, imageIndex })
  }

  const closeGallery = () => setActiveGallery(null)

  const activeGalleryProperty = activeGallery
    ? properties.find((property) => property.id === activeGallery.propertyId)
    : null

  const nextGalleryImage = () => {
    if (!activeGalleryProperty || !activeGallery) return
    setActiveGallery({
      propertyId: activeGallery.propertyId,
      imageIndex: (activeGallery.imageIndex + 1) % activeGalleryProperty.images.length,
    })
  }

  const prevGalleryImage = () => {
    if (!activeGalleryProperty || !activeGallery) return
    setActiveGallery({
      propertyId: activeGallery.propertyId,
      imageIndex:
        (activeGallery.imageIndex - 1 + activeGalleryProperty.images.length) %
        activeGalleryProperty.images.length,
    })
  }

  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Featured Properties</h3>
          <p className="text-sm text-muted-foreground">Premium listings in your portfolio</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="hidden md:flex">
            {filteredProperties.length} listings
          </Badge>
          <Button
            variant="outline"
            size="icon"
            onClick={prev}
            className="h-9 w-9 border-border/50"
            disabled={viewMode === "list" || filteredProperties.length <= 1}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={next}
            className="h-9 w-9 border-border/50"
            disabled={viewMode === "list" || filteredProperties.length <= 1}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {filteredProperties.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border/60 py-16 text-center">
          <p className="text-lg font-semibold text-foreground">No properties found</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Try changing your filters to discover more listings.
          </p>
        </div>
      ) : (
        <div
          className={cn(
            "grid gap-4",
            viewMode === "list"
              ? "grid-cols-1"
              : "grid-cols-1 md:grid-cols-2 xl:grid-cols-3"
          )}
        >
          <AnimatePresence mode="popLayout">
            {visibleProperties.map((property, index) => (
              <motion.div
                key={`${property.id}-${currentIndex}`}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className={cn(
                  "group relative overflow-hidden rounded-xl border border-border/50 bg-card",
                  viewMode === "grid" && index === 2 && "hidden xl:block"
                )}
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={property.images[0]}
                    alt={property.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <Badge className={cn("absolute top-3 left-3", property.statusColor)}>
                    {property.status}
                  </Badge>
                  <Badge
                    variant="outline"
                    className="absolute top-3 left-28 bg-black/35 text-white border-white/30"
                  >
                    {property.type}
                  </Badge>
                  <button
                    onClick={() => toggleLike(property.id)}
                    className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm transition-all hover:bg-white/30"
                  >
                    <Heart
                      className={cn(
                        "h-5 w-5 transition-colors",
                        likedProperties.includes(property.id)
                          ? "fill-red-500 text-red-500"
                          : "text-white"
                      )}
                    />
                  </button>
                  <button
                    onClick={() => openGallery(property.id)}
                    className="absolute bottom-3 right-3 flex items-center gap-1 rounded-full bg-black/35 px-3 py-1.5 text-xs text-white backdrop-blur-sm hover:bg-black/50"
                  >
                    <Camera className="h-3.5 w-3.5" />
                    {property.images.length} photos
                  </button>
                  <div className="absolute bottom-3 left-3">
                    <p className="text-2xl font-bold text-white">{property.price}</p>
                  </div>
                </div>
                <div className="p-4">
                  <h4 className="font-semibold text-foreground truncate">{property.title}</h4>
                  <div className="flex items-center gap-1 mt-1 text-muted-foreground">
                    <MapPin className="h-3 w-3 flex-shrink-0" />
                    <p className="text-sm truncate">{property.address}</p>
                  </div>
                  <div className="flex items-center gap-4 mt-4 pt-4 border-t border-border/50">
                    <div className="flex items-center gap-1.5 text-muted-foreground">
                      <Bed className="h-4 w-4" />
                      <span className="text-sm">{property.beds}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-muted-foreground">
                      <Bath className="h-4 w-4" />
                      <span className="text-sm">{property.baths}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-muted-foreground">
                      <Square className="h-4 w-4" />
                      <span className="text-sm">{property.sqft} sqft</span>
                    </div>
                  </div>
                  <div className="mt-3 grid grid-cols-3 gap-2 rounded-lg bg-secondary/35 p-2.5 text-xs">
                    <div>
                      <p className="text-muted-foreground">Views</p>
                      <p className="font-semibold text-foreground">{property.analytics.views}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Inquiries</p>
                      <p className="font-semibold text-foreground">{property.analytics.inquiries}</p>
                    </div>
                    <div className="flex items-center gap-1 text-emerald-500">
                      <TrendingUp className="h-3.5 w-3.5" />
                      <span className="font-semibold">{property.analytics.trend}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {viewMode === "grid" && filteredProperties.length > 1 && (
        <div className="flex items-center justify-center gap-2 mt-4">
          {filteredProperties.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={cn(
                "h-2 rounded-full transition-all",
                currentIndex === index
                  ? "w-6 bg-primary"
                  : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50"
              )}
            />
          ))}
        </div>
      )}

      <AnimatePresence>
        {activeGallery && activeGalleryProperty ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-6"
            onClick={closeGallery}
          >
            <div
              className="relative w-full max-w-5xl overflow-hidden rounded-xl border border-white/20 bg-black"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={activeGalleryProperty.images[activeGallery.imageIndex]}
                alt={activeGalleryProperty.title}
                className="h-[70vh] w-full object-cover"
              />
              <div className="absolute inset-x-0 top-0 flex items-center justify-between bg-gradient-to-b from-black/70 to-transparent p-4">
                <div className="text-white">
                  <p className="font-semibold">{activeGalleryProperty.title}</p>
                  <p className="text-xs text-white/75">
                    {activeGallery.imageIndex + 1}/{activeGalleryProperty.images.length}
                  </p>
                </div>
                <Button variant="secondary" size="sm" onClick={closeGallery}>
                  Close
                </Button>
              </div>
              <Button
                variant="secondary"
                size="icon"
                className="absolute left-4 top-1/2 -translate-y-1/2"
                onClick={prevGalleryImage}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="secondary"
                size="icon"
                className="absolute right-4 top-1/2 -translate-y-1/2"
                onClick={nextGalleryImage}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-1 bg-gradient-to-t from-black/70 to-transparent p-4">
                {activeGalleryProperty.images.map((_, index) => (
                  <CircleDot
                    key={index}
                    className={cn(
                      "h-3.5 w-3.5",
                      index === activeGallery.imageIndex ? "text-white" : "text-white/40"
                    )}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  )
}
