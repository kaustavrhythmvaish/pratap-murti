import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { X } from "lucide-react";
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
  { id: "all", name: "All" },
  { id: "goddess", name: "Goddess Statues" },
  { id: "god", name: "God Statues" },
];

const galleryItems = [
  { id: 1, category: "god", title: "Sai Baba Marble Murti", image: saiBaba },
  { id: 2, category: "god", title: "Lord Hanuman Sitting", image: hanumanSitting },
  { id: 3, category: "god", title: "Radha Krishna Statue", image: radhaKrishna },
  { id: 4, category: "god", title: "Lord Krishna with Cow", image: lordKrishna },
  { id: 5, category: "god", title: "Panchmukhi Hanuman", image: panchmukhiHanuman },
  { id: 6, category: "god", title: "Lord Hanuman Standing", image: hanumanStanding },
  { id: 7, category: "goddess", title: "Maa Durga with Lion", image: durgaMaa1 },
  { id: 8, category: "goddess", title: "Goddess Durga Premium", image: durgaMaa2 },
  { id: 9, category: "goddess", title: "Maa Durga on Tiger", image: durgaMaa3 },
  { id: 10, category: "goddess", title: "Vashnu Mata Murti", image: vashnuMata },
  { id: 11, category: "god", title: "Panchmukhi Hanuman Premium", image: panchmukhiMurti },
  { id: 12, category: "god", title: "Lord Ganesha White Marble", image: ganeshMurti },
  { id: 13, category: "god", title: "Khatu Shyam Ji", image: khatuShyam },
  { id: 14, category: "god", title: "Lord Ganesha Decorated", image: ganeshSitting },
  { id: 15, category: "god", title: "Ganesha on Lotus", image: ganeshaLotus },
  { id: 16, category: "god", title: "Radha Krishna Standing", image: radhaKrishnaStanding },
  { id: 17, category: "goddess", title: "Mata Rani on Lion", image: mataRani },
  { id: 18, category: "goddess", title: "Maa Kaalratri", image: kaalratri },
];

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  const filteredItems = activeCategory === "all"
    ? galleryItems
    : galleryItems.filter(item => item.category === activeCategory);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-marble">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-block text-primary font-medium mb-4 tracking-wide uppercase text-sm">
              Our Portfolio
            </span>
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-6">
              Gallery of <span className="text-gradient-saffron">Divine Artistry</span>
            </h1>
            <p className="text-muted-foreground text-lg">
              Explore our collection of completed projects and masterpieces 
              that grace homes and temples across India.
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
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

          {/* Masonry Grid */}
          <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
            {filteredItems.map((item, index) => (
              <div
                key={item.id}
                className="break-inside-avoid group cursor-pointer"
                onClick={() => setLightboxImage(item.image)}
              >
                <div className="relative rounded-xl overflow-hidden shadow-card hover:shadow-hover transition-all bg-charcoal">
                  <img
                    src={item.image}
                    alt={item.title}
                    className={cn(
                      "w-full object-contain transition-transform duration-500 group-hover:scale-105",
                      index % 3 === 0 ? "h-72" : index % 3 === 1 ? "h-80" : "h-64"
                    )}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-primary-foreground font-heading font-semibold">
                        {item.title}
                      </h3>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 bg-charcoal/95 flex items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
        >
          <button
            className="absolute top-4 right-4 w-12 h-12 rounded-full bg-primary-foreground/10 flex items-center justify-center text-primary-foreground hover:bg-primary-foreground/20 transition-colors"
            onClick={() => setLightboxImage(null)}
          >
            <X className="w-6 h-6" />
          </button>
          <img
            src={lightboxImage}
            alt="Gallery image"
            className="max-w-full max-h-[90vh] rounded-lg shadow-2xl object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </Layout>
  );
};

export default Gallery;
