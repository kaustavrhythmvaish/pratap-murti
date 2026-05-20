import { 
  Palette, 
  Settings, 
  ShieldCheck, 
  PenTool, 
  Leaf, 
  Truck 
} from "lucide-react";

const features = [
  {
    icon: Palette,
    title: "Authentic Craftsmanship",
    description: "Every piece captures the original essence of deities with meticulous attention to detail.",
  },
  {
    icon: Settings,
    title: "Modern Techniques",
    description: "Blending traditional artistry with contemporary manufacturing methods for perfection.",
  },
  {
    icon: ShieldCheck,
    title: "Quality Assurance",
    description: "Rigorous testing and quality control at every stage of production.",
  },
  {
    icon: PenTool,
    title: "Custom Designs",
    description: "Tailored creations that match your exact specifications and vision.",
  },
  {
    icon: Leaf,
    title: "Eco-Friendly",
    description: "Sustainable manufacturing practices respecting nature and tradition.",
  },
  {
    icon: Truck,
    title: "Nationwide Delivery",
    description: "Safe, secure shipping to every corner of India.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-20 lg:py-28 bg-gradient-marble">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-block text-primary font-medium mb-4 tracking-wide uppercase text-sm">
            Why Choose Us
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Why{" "}
            <span className="text-gradient-saffron">Pratap Murti</span>{" "}
            Emporium?
          </h2>
          <p className="text-muted-foreground text-lg">
            44 years of excellence in marble craftsmanship, trusted by thousands 
            of families and temples across India.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-card rounded-2xl p-8 shadow-card hover:shadow-hover transition-all duration-300 hover:-translate-y-1 border border-border/50"
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-saffron flex items-center justify-center mb-6 shadow-saffron group-hover:scale-110 transition-transform">
                <feature.icon className="w-8 h-8 text-primary-foreground" />
              </div>
              <h3 className="font-heading font-semibold text-xl text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
