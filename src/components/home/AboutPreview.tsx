import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Calendar, Users, MapPin } from "lucide-react";

const stats = [
  { icon: Calendar, value: "Since 1980", label: "Established Heritage" },
  { icon: Users, value: "11-25", label: "Expert Artisans" },
  { icon: MapPin, value: "Pan-India", label: "Delivery Service" },
];

export function AboutPreview() {
  return (
    <section className="py-20 lg:py-28 bg-marble-texture">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div className="order-2 lg:order-1">
            <span className="inline-block text-primary font-medium mb-4 tracking-wide uppercase text-sm">
              About Us
            </span>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-tight">
              Our Legacy of{" "}
              <span className="text-gradient-saffron">Excellence</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              Since 1980, Pratap Murti Emporium has been creating exquisite marble temples 
              and deity statues that bring divine beauty to homes and temples across India. 
              Under the visionary leadership of our Proprietor Mr. Hetram and CEO Mr. Bhagvat Prasad, 
              our team of skilled artisans combines traditional craftsmanship with modern techniques 
              to deliver products that truly capture the essence of divinity.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="bg-card rounded-xl p-4 shadow-card text-center group hover:shadow-hover transition-shadow"
                >
                  <div className="w-12 h-12 mx-auto rounded-full bg-secondary flex items-center justify-center mb-3 group-hover:bg-primary/10 transition-colors">
                    <stat.icon className="w-5 h-5 text-primary" />
                  </div>
                  <p className="font-heading font-bold text-foreground text-lg">
                    {stat.value}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <Link to="/about">
              <Button variant="saffron" size="lg">
                Discover Our Story
              </Button>
            </Link>
          </div>

          {/* Image */}
          <div className="order-1 lg:order-2 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-hover">
              <img
                src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&q=80"
                alt="Marble craftsmanship at Pratap Murti Emporium"
                className="w-full h-[400px] lg:h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-primary-foreground font-heading text-lg italic">
                  "Where every creation is a prayer in marble"
                </p>
              </div>
            </div>
            {/* Decorative Element */}
            <div className="absolute -z-10 -top-4 -right-4 w-full h-full rounded-2xl bg-gradient-saffron opacity-20" />
          </div>
        </div>
      </div>
    </section>
  );
}
