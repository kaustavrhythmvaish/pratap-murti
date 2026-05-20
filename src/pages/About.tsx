import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { 
  Calendar, 
  Users, 
  Award, 
  Target,
  Gem,
  Palette,
  CheckCircle2,
  Factory,
  ClipboardCheck,
  Lightbulb
} from "lucide-react";

const timeline = [
  {
    year: "1980",
    title: "The Beginning",
    description: "Pratap Murti Emporium was founded with a vision to create authentic, spiritually resonant marble deities and temples."
  },
  {
    year: "1990s",
    title: "Growth & Recognition",
    description: "Our commitment to quality earned us recognition across Rajasthan. We expanded our team and refined our techniques."
  },
  {
    year: "2000s",
    title: "Modernization",
    description: "Under Mr. Hetram's guidance, we integrated modern manufacturing techniques without compromising traditional values."
  },
  {
    year: "2017",
    title: "GST Registration",
    description: "Formalized operations with GST registration, establishing ourselves as recognized manufacturers and retailers."
  },
  {
    year: "Present",
    title: "Continued Excellence",
    description: "Today, led by CEO Mr. Bhagvat Prasad, our team of 11-25 expert artisans continues creating divine beauty."
  },
];

const processSteps = [
  {
    icon: Gem,
    title: "Material Selection",
    description: "We source premium quality marble, carefully selecting each piece for its color, texture, and purity."
  },
  {
    icon: Palette,
    title: "Design & Planning",
    description: "Our designers create detailed plans, whether following traditional forms or custom client specifications."
  },
  {
    icon: Users,
    title: "Expert Crafting",
    description: "Skilled artisans hand-carve each piece using both traditional tools and modern techniques."
  },
  {
    icon: ClipboardCheck,
    title: "Quality Control",
    description: "Each product undergoes rigorous testing for structural integrity, finish quality, and durability."
  },
  {
    icon: CheckCircle2,
    title: "Final Finishing",
    description: "Meticulous polishing, painting, and detailing bring the deity to life before secure packaging."
  },
];

const infrastructure = [
  {
    icon: Factory,
    title: "Manufacturing Unit",
    description: "Dedicated production facilities equipped for both traditional hand-carving and modern precision work."
  },
  {
    icon: ClipboardCheck,
    title: "Quality Control Center",
    description: "Separate unit where products are tested against multiple parameters under expert supervision."
  },
  {
    icon: Lightbulb,
    title: "Design Studio",
    description: "Creative space where traditional artistry meets contemporary design innovation."
  },
];

const About = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-marble relative overflow-hidden">
        <div className="absolute inset-0 bg-marble-texture" />
        <div className="container mx-auto px-4 relative">
          <div className="max-w-4xl mx-auto text-center">
            <span className="inline-block text-primary font-medium mb-4 tracking-wide uppercase text-sm">
              About Us
            </span>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Our Journey of{" "}
              <span className="text-gradient-saffron">Divine Craftsmanship</span>
            </h1>
            <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto">
              Since 1980, we've been transforming marble into divine masterpieces 
              that grace homes and temples across India.
            </p>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground text-center mb-14">
            Our <span className="text-gradient-saffron">Legacy</span>
          </h2>
          
          <div className="max-w-4xl mx-auto">
            {timeline.map((item, index) => (
              <div key={index} className="flex gap-6 mb-8 last:mb-0">
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-gradient-saffron flex items-center justify-center shadow-saffron flex-shrink-0">
                    <span className="text-primary-foreground font-heading font-bold text-sm">
                      {item.year}
                    </span>
                  </div>
                  {index < timeline.length - 1 && (
                    <div className="w-0.5 flex-grow bg-border mt-4" />
                  )}
                </div>
                <div className="pb-8">
                  <h3 className="font-heading font-semibold text-xl text-foreground mb-2">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="py-20 bg-gradient-marble">
        <div className="container mx-auto px-4">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground text-center mb-14">
            Our <span className="text-gradient-saffron">Leadership</span>
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-card rounded-2xl p-8 shadow-card border border-border/50">
              <div className="w-20 h-20 rounded-full bg-gradient-saffron flex items-center justify-center mb-6">
                <Award className="w-10 h-10 text-primary-foreground" />
              </div>
              <h3 className="font-heading font-bold text-2xl text-foreground mb-2">
                Mr. Hetram
              </h3>
              <p className="text-primary font-medium mb-4">Proprietor</p>
              <p className="text-muted-foreground leading-relaxed">
                The visionary founder whose protocols and manufacturing philosophy 
                have shaped our commitment to excellence. His deep understanding of 
                traditional craftsmanship and spiritual significance guides our every creation.
              </p>
            </div>
            
            <div className="bg-card rounded-2xl p-8 shadow-card border border-border/50">
              <div className="w-20 h-20 rounded-full bg-gradient-saffron flex items-center justify-center mb-6">
                <Target className="w-10 h-10 text-primary-foreground" />
              </div>
              <h3 className="font-heading font-bold text-2xl text-foreground mb-2">
                Mr. Bhagvat Prasad
              </h3>
              <p className="text-primary font-medium mb-4">CEO</p>
              <p className="text-muted-foreground leading-relaxed">
                Leading Pratap Murti Emporium with a blend of tradition and innovation, 
                ensuring we meet modern demands while preserving our artisan heritage 
                and commitment to quality.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Manufacturing Process */}
      <section className="py-20 bg-charcoal text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <span className="inline-block text-golden font-medium mb-4 tracking-wide uppercase text-sm">
              Our Process
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
              From Marble to <span className="text-gradient-golden">Masterpiece</span>
            </h2>
          </div>
          
          <div className="grid md:grid-cols-5 gap-6">
            {processSteps.map((step, index) => (
              <div key={index} className="text-center group">
                <div className="w-16 h-16 mx-auto rounded-full bg-primary-foreground/10 flex items-center justify-center mb-4 group-hover:bg-golden/20 transition-colors">
                  <step.icon className="w-8 h-8 text-golden" />
                </div>
                <div className="text-golden font-bold text-sm mb-2">Step {index + 1}</div>
                <h3 className="font-heading font-semibold text-lg mb-2">{step.title}</h3>
                <p className="text-primary-foreground/70 text-sm">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Infrastructure */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground text-center mb-14">
            Our <span className="text-gradient-saffron">Infrastructure</span>
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {infrastructure.map((item, index) => (
              <div key={index} className="bg-card rounded-2xl p-8 shadow-card text-center hover:shadow-hover transition-shadow">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-saffron flex items-center justify-center mb-6 shadow-saffron">
                  <item.icon className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="font-heading font-semibold text-xl text-foreground mb-3">
                  {item.title}
                </h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-saffron">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-primary-foreground mb-6">
            Experience Our Craftsmanship
          </h2>
          <Link to="/products">
            <Button variant="heroOutline" size="lg">
              Explore Our Collection
            </Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default About;
