import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

// Import product images
import durgaMaa2 from "@/assets/products/durga-maa-2.png";
import hanumanStanding from "@/assets/products/hanuman-standing.png";
import radhaKrishna from "@/assets/products/radha-krishna.png";
import vashnuMata from "@/assets/products/vashnu-mata.png";

const products = [
  {
    id: 1,
    name: "Goddess Durga Premium",
    description: "Elegant white marble Durga Maa with golden accents",
    image: durgaMaa2,
    category: "Goddess Statues",
  },
  {
    id: 2,
    name: "Lord Hanuman Standing",
    description: "Powerful Bajrangbali carrying mountain",
    image: hanumanStanding,
    category: "God Statues",
  },
  {
    id: 3,
    name: "Radha Krishna Statue",
    description: "Divine couple in pristine marble",
    image: radhaKrishna,
    category: "God Statues",
  },
  {
    id: 4,
    name: "Vashnu Mata Murti",
    description: "Exquisite signature craftsmanship",
    image: vashnuMata,
    category: "Goddess Statues",
  },
];

export function FeaturedProducts() {
  return (
    <section className="py-20 lg:py-28 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-block text-primary font-medium mb-4 tracking-wide uppercase text-sm">
            Our Products
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Our Divine{" "}
            <span className="text-gradient-saffron">Creations</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Explore our collection of handcrafted marble temples and deity statues, 
            each piece a testament to our artisan heritage.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {products.map((product) => (
            <Link
              key={product.id}
              to="/products"
              className="group block"
            >
              <div className="relative rounded-2xl overflow-hidden bg-card shadow-card hover:shadow-hover transition-all duration-500">
                {/* Image */}
                <div className="relative h-72 overflow-hidden bg-charcoal">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                  
                  {/* Category Badge */}
                  <span className="absolute top-4 left-4 px-3 py-1 bg-primary/90 text-primary-foreground text-xs font-medium rounded-full">
                    {product.category}
                  </span>

                  {/* Hover Button */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="px-6 py-3 bg-primary-foreground text-primary font-medium rounded-lg flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      View Details
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="font-heading font-semibold text-lg text-foreground mb-2 group-hover:text-primary transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {product.description}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Link to="/products">
            <Button variant="saffron" size="lg">
              View All Products
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
