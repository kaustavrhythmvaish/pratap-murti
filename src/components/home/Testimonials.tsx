import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { cn } from "@/lib/utils";

const testimonials = [
  {
    id: 1,
    content: "The marble temple we ordered exceeded all expectations. The craftsmanship is divine, and the attention to detail is remarkable. Pratap Murti Emporium truly understands the spiritual significance of their work.",
    author: "Rajesh Kumar",
    location: "Delhi",
    rating: 5,
  },
  {
    id: 2,
    content: "We commissioned a custom Goddess Lakshmi statue for our home, and it's absolutely breathtaking. The team was professional, patient with our requests, and delivered exactly what we envisioned.",
    author: "Priya Sharma",
    location: "Jaipur",
    rating: 5,
  },
  {
    id: 3,
    content: "Having dealt with many marble artisans, I can confidently say Pratap Murti Emporium stands apart. Their quality, reliability, and customer service are unmatched in the industry.",
    author: "Temple Trust Committee",
    location: "Mumbai",
    rating: 5,
  },
];

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prev = () => setCurrentIndex((i) => (i - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrentIndex((i) => (i + 1) % testimonials.length);

  return (
    <section className="py-20 lg:py-28 bg-charcoal text-primary-foreground relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, hsl(var(--golden)) 2px, transparent 2px),
                           radial-gradient(circle at 75% 75%, hsl(var(--golden)) 2px, transparent 2px)`,
          backgroundSize: '60px 60px',
        }} />
      </div>

      <div className="container mx-auto px-4 relative">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-block text-golden font-medium mb-4 tracking-wide uppercase text-sm">
            Testimonials
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            What Our{" "}
            <span className="text-gradient-golden">Customers</span>{" "}
            Say
          </h2>
        </div>

        {/* Testimonials Carousel */}
        <div className="max-w-4xl mx-auto">
          <div className="relative bg-primary-foreground/5 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-primary-foreground/10">
            {/* Quote Icon */}
            <div className="absolute -top-6 left-12">
              <div className="w-12 h-12 rounded-full bg-gradient-golden flex items-center justify-center shadow-golden">
                <Quote className="w-6 h-6 text-primary-foreground" />
              </div>
            </div>

            {/* Content */}
            <div className="relative min-h-[200px]">
              {testimonials.map((testimonial, index) => (
                <div
                  key={testimonial.id}
                  className={cn(
                    "transition-all duration-500",
                    index === currentIndex
                      ? "opacity-100"
                      : "opacity-0 absolute inset-0 pointer-events-none"
                  )}
                >
                  <p className="text-lg md:text-xl leading-relaxed text-primary-foreground/90 italic mb-8">
                    "{testimonial.content}"
                  </p>
                  <div className="flex items-center justify-between flex-wrap gap-4">
                    <div>
                      <p className="font-heading font-semibold text-lg text-primary-foreground">
                        {testimonial.author}
                      </p>
                      <p className="text-primary-foreground/60 text-sm">
                        {testimonial.location}
                      </p>
                    </div>
                    <div className="flex gap-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <svg
                          key={i}
                          className="w-5 h-5 text-golden"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                onClick={prev}
                className="w-10 h-10 rounded-full border border-primary-foreground/20 flex items-center justify-center hover:bg-primary-foreground/10 transition-colors"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={cn(
                      "w-2 h-2 rounded-full transition-all",
                      index === currentIndex
                        ? "bg-golden w-6"
                        : "bg-primary-foreground/30 hover:bg-primary-foreground/50"
                    )}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>
              <button
                onClick={next}
                className="w-10 h-10 rounded-full border border-primary-foreground/20 flex items-center justify-center hover:bg-primary-foreground/10 transition-colors"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
