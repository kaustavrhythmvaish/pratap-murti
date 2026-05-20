import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Phone, MessageCircle } from "lucide-react";

export function CTASection() {
  return (
    <section className="py-20 lg:py-28 bg-gradient-saffron relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary-foreground/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-primary-foreground/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6">
            Ready to Bring Divine Beauty to Your Space?
          </h2>
          <p className="text-primary-foreground/90 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
            Contact us today for a free consultation. Let our expert artisans 
            create the perfect marble masterpiece for your home or temple.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="tel:+918800739343">
              <Button variant="heroOutline" size="xl">
                <Phone className="w-5 h-5" />
                Call Us Now
              </Button>
            </a>
            <a
              href="https://wa.me/918800739343?text=Hello%2C%20I%27m%20interested%20in%20your%20marble%20products."
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button 
                size="xl"
                className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 font-semibold"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp Us
              </Button>
            </a>
            <Link to="/custom-orders">
              <Button variant="heroOutline" size="xl">
                Request Custom Design
              </Button>
            </Link>
          </div>

          <p className="text-primary-foreground/70 text-sm mt-8">
            GST Registered: 08CDMPR0141Q1ZZ | Serving India Since 1980
          </p>
        </div>
      </div>
    </section>
  );
}
