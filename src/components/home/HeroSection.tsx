import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Award, Hammer, Truck } from "lucide-react";
import { cn } from "@/lib/utils";

const heroSlides = [
  {
    title: "Crafting Divine Beauty Since 1980",
    subtitle: "Where Tradition Meets Artistry",
    description: "Premium handcrafted marble temples and deity statues that bring divine presence to your sacred spaces.",
    image: "https://images.unsplash.com/photo-1583089892943-e02e5b017b6a?w=1920&q=80",
  },
  {
    title: "Exquisite Marble Temples",
    subtitle: "For Home & Worship Spaces",
    description: "Meticulously crafted marble temples that become the spiritual heart of your home.",
    image: "https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?w=1920&q=80",
  },
  {
    title: "Divine Deity Statues",
    subtitle: "Handcrafted with Devotion",
    description: "Each statue captures the essence and grace of the divine through expert artisanship.",
    image: "https://images.unsplash.com/photo-1609619385076-36a873425636?w=1920&q=80",
  },
];

const trustBadges = [
  { icon: Award, label: "44+ Years of Excellence", description: "Trusted since 1980" },
  { icon: Hammer, label: "Handcrafted Marble Art", description: "Expert artisans" },
  { icon: Truck, label: "Pan-India Delivery", description: "Safe & secure shipping" },
];

export function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const goToSlide = (index: number) => setCurrentSlide(index);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % heroSlides.length);

  return (
    <section className="relative min-h-screen flex flex-col">
      {/* Hero Slider */}
      <div className="relative flex-grow flex items-center">
        {/* Background Images */}
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            className={cn(
              "absolute inset-0 transition-opacity duration-1000",
              index === currentSlide ? "opacity-100" : "opacity-0"
            )}
          >
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${slide.image})` }}
            />
            <div className="absolute inset-0 bg-gradient-hero" />
          </div>
        ))}

        {/* Content */}
        <div className="relative container mx-auto px-4 pt-24 pb-12">
          <div className="max-w-3xl">
            {heroSlides.map((slide, index) => (
              <div
                key={index}
                className={cn(
                  "transition-all duration-700",
                  index === currentSlide
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8 absolute pointer-events-none"
                )}
              >
                <p className="text-primary-foreground/80 text-lg md:text-xl font-medium mb-4 tracking-wide">
                  Pratap Murti Emporium
                </p>
                <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-primary-foreground mb-6 leading-tight">
                  {slide.title}
                </h1>
                <p className="text-primary-foreground/90 text-xl md:text-2xl font-heading italic mb-4">
                  {slide.subtitle}
                </p>
                <p className="text-primary-foreground/80 text-base md:text-lg max-w-xl mb-10 leading-relaxed">
                  {slide.description}
                </p>
              </div>
            ))}

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/products">
                <Button variant="hero" size="xl">
                  Explore Our Collection
                </Button>
              </Link>
              <Link to="/custom-orders">
                <Button variant="heroOutline" size="xl">
                  Request Custom Design
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Slider Controls */}
        <div className="absolute bottom-32 left-1/2 -translate-x-1/2 flex items-center gap-3">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={cn(
                "w-3 h-3 rounded-full transition-all duration-300",
                index === currentSlide
                  ? "bg-primary-foreground w-8"
                  : "bg-primary-foreground/40 hover:bg-primary-foreground/60"
              )}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Arrow Controls */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-primary-foreground/10 backdrop-blur-sm flex items-center justify-center text-primary-foreground hover:bg-primary-foreground/20 transition-colors"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-primary-foreground/10 backdrop-blur-sm flex items-center justify-center text-primary-foreground hover:bg-primary-foreground/20 transition-colors"
          aria-label="Next slide"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      {/* Trust Badges */}
      <div className="bg-card/95 backdrop-blur-md border-t border-border">
        <div className="container mx-auto px-4 py-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {trustBadges.map((badge, index) => (
              <div
                key={index}
                className="flex items-center justify-center gap-4 text-center md:text-left"
              >
                <div className="w-14 h-14 rounded-full bg-gradient-saffron flex items-center justify-center shadow-saffron flex-shrink-0">
                  <badge.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-foreground">
                    {badge.label}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {badge.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
