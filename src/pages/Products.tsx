import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { MessageCircle, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

// Import product images
import saiBaba from "@/assets/products/sai-baba.png";
import hanumanSitting from "@/assets/products/hanuman-sitting.png";
import radhaKrishna from "@/assets/products/radha-krishna.png";
import lordKrishna from "@/assets/products/lord-krishna.png";
import panchmukhiHanuman from "@/assets/products/panchmukhi-hanuman.png";
import hanumanStanding from "@/assets/products/hanuman-standing.png";
import durgaMaa1 from "@/assets/products/durga-maa-1.png";
import durgaMaa2 from "@/assets/products/durga-maa-2.png";
import durgaMaa3 from "@/assets/products/durga-maa-3.png";
import vashnuMata from "@/assets/products/vashnu-mata.png";
import panchmukhiMurti from "@/assets/products/panchmukhi-murti.png";
import ganeshMurti from "@/assets/products/ganesh-murti.png";
import khatuShyam from "@/assets/products/khatu-shyam.png";
import ganeshSitting from "@/assets/products/ganesh-sitting.png";
import ganeshaLotus from "@/assets/products/ganesha-lotus.png";
import radhaKrishnaStanding from "@/assets/products/radha-krishna-standing.png";
import mataRani from "@/assets/products/mata-rani.webp";
import kaalratri from "@/assets/products/kaalratri.png";

const categories = [
  { id: "all", name: "All Products" },
  { id: "goddess", name: "Goddess Statues" },
  { id: "god", name: "God Statues" },
  { id: "custom", name: "Custom Creations" },
];

const products = [
  {
    id: 1,
    name: "Sai Baba Marble Murti",
    category: "god",
    description: "Serene Sai Baba in premium white marble with golden accents",
    sizes: ['12"', '18"', '24"', '36"'],
    image: saiBaba,
  },
  {
    id: 2,
    name: "Lord Hanuman Sitting",
    category: "god",
    description: "Divine Bajrangbali in meditative pose with intricate details",
    sizes: ['12"', '18"', '24"'],
    image: hanumanSitting,
  },
  {
    id: 3,
    name: "Radha Krishna Statue",
    category: "god",
    description: "Divine couple Radha-Krishna in pristine marble with colorful details",
    sizes: ['18"', '24"', '36"', '48"'],
    image: radhaKrishna,
  },
  {
    id: 4,
    name: "Lord Krishna with Cow",
    category: "god",
    description: "Beautiful Laddu Gopal with sacred cow in vibrant colors",
    sizes: ['12"', '18"', '24"'],
    image: lordKrishna,
  },
  {
    id: 5,
    name: "Panchmukhi Hanuman",
    category: "god",
    description: "Five-faced Hanuman Ji with all divine aspects beautifully carved",
    sizes: ['24"', '36"', '48"', '60"'],
    image: panchmukhiHanuman,
  },
  {
    id: 6,
    name: "Lord Hanuman Standing",
    category: "god",
    description: "Powerful Bajrangbali carrying mountain with golden crown",
    sizes: ['18"', '24"', '36"'],
    image: hanumanStanding,
  },
  {
    id: 7,
    name: "Maa Durga with Lion",
    category: "goddess",
    description: "Majestic Durga Maa on lion with all eight arms depicted",
    sizes: ['18"', '24"', '36"', '48"'],
    image: durgaMaa1,
  },
  {
    id: 8,
    name: "Goddess Durga Premium",
    category: "goddess",
    description: "Elegant white marble Durga Maa with golden accents",
    sizes: ['24"', '36"', '48"'],
    image: durgaMaa2,
  },
  {
    id: 9,
    name: "Maa Durga on Tiger",
    category: "goddess",
    description: "Colorful Durga Maa riding tiger with traditional design",
    sizes: ['12"', '18"', '24"'],
    image: durgaMaa3,
  },
  {
    id: 10,
    name: "Vashnu Mata Murti",
    category: "goddess",
    description: "Exquisite Vashnu Mata with Pratap Murti signature craftsmanship",
    sizes: ['18"', '24"', '36"', '48"'],
    image: vashnuMata,
  },
  {
    id: 11,
    name: "Panchmukhi Hanuman Premium",
    category: "god",
    description: "Majestic five-faced Hanuman with golden crown and divine weapons",
    sizes: ['24"', '36"', '48"', '60"'],
    image: panchmukhiMurti,
  },
  {
    id: 12,
    name: "Lord Ganesha White Marble",
    category: "god",
    description: "Pure white marble Ganpati Bappa with serene expression",
    sizes: ['12"', '18"', '24"'],
    image: ganeshMurti,
  },
  {
    id: 13,
    name: "Khatu Shyam Ji",
    category: "god",
    description: "Shyam Baba bust with traditional crown and garland",
    sizes: ['12"', '18"', '24"'],
    image: khatuShyam,
  },
  {
    id: 14,
    name: "Lord Ganesha Decorated",
    category: "god",
    description: "Beautifully decorated Ganpati with golden ornaments",
    sizes: ['18"', '24"', '36"'],
    image: ganeshSitting,
  },
  {
    id: 15,
    name: "Ganesha on Lotus",
    category: "god",
    description: "Lord Ganesha seated on pink lotus with colorful finish",
    sizes: ['12"', '18"', '24"'],
    image: ganeshaLotus,
  },
  {
    id: 16,
    name: "Radha Krishna Standing",
    category: "god",
    description: "Divine couple standing with cow and peacock",
    sizes: ['18"', '24"', '36"', '48"'],
    image: radhaKrishnaStanding,
  },
  {
    id: 17,
    name: "Mata Rani on Lion",
    category: "goddess",
    description: "Sherawali Mata on lion with weapons and shield",
    sizes: ['18"', '24"', '36"'],
    image: mataRani,
  },
  {
    id: 18,
    name: "Maa Kaalratri",
    category: "goddess",
    description: "Goddess Kaalratri with donkey vahana in vibrant colors",
    sizes: ['12"', '18"', '24"'],
    image: kaalratri,
  },
];

const Products = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredProducts = activeCategory === "all" 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-marble relative">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-block text-primary font-medium mb-4 tracking-wide uppercase text-sm">
              Our Collection
            </span>
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-6">
              Divine <span className="text-gradient-saffron">Marble Creations</span>
            </h1>
            <p className="text-muted-foreground text-lg">
              Explore our handcrafted marble temples and deity statues, 
              each piece infused with devotion and artistic excellence.
            </p>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4">
          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={cn(
                  "px-5 py-2.5 rounded-full font-medium transition-all duration-300",
                  activeCategory === cat.id
                    ? "bg-gradient-saffron text-primary-foreground shadow-saffron"
                    : "bg-card text-foreground hover:bg-primary/10 border border-border"
                )}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="group bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-hover transition-all duration-500"
              >
                <div className="relative h-72 overflow-hidden bg-charcoal">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  
                  <span className="absolute top-4 left-4 px-3 py-1 bg-primary/90 text-primary-foreground text-xs font-medium rounded-full capitalize">
                    {product.category}
                  </span>

                  <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <a
                      href={`https://wa.me/919876543210?text=I'm interested in ${encodeURIComponent(product.name)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button variant="whatsapp" size="sm" className="w-full">
                        <MessageCircle className="w-4 h-4" />
                        Inquire Now
                      </Button>
                    </a>
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="font-heading font-semibold text-lg text-foreground mb-2 group-hover:text-primary transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    {product.description}
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {product.sizes.map((size) => (
                      <span
                        key={size}
                        className="px-2 py-1 bg-secondary text-xs text-muted-foreground rounded"
                      >
                        {size}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center mt-12">
            <p className="text-muted-foreground mb-4">
              Don't see what you're looking for?
            </p>
            <Link to="/custom-orders">
              <Button variant="saffron" size="lg">
                Request Custom Design
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Products;
