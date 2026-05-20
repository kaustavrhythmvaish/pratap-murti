import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  MessageCircle,
  CreditCard,
  Building2
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

const contactInfo = [
  {
    icon: MapPin,
    title: "Address",
    content: "Near Railway Phatak, Delhi Road\nAlwar, Ramgarh - 301026\nRajasthan, India"
  },
  {
    icon: Phone,
    title: "Phone",
    content: "+91 88007 39343"
  },
  {
    icon: Mail,
    title: "Email",
    content: "info@pratapmurti.com"
  },
  {
    icon: Clock,
    title: "Business Hours",
    content: "Mon - Sat: 9:00 AM - 7:00 PM\nSunday: Closed"
  },
];

const businessDetails = [
  { label: "GST Number", value: "08CDMPR0141Q1ZZ" },
  { label: "Established", value: "1980" },
  { label: "Legal Status", value: "Proprietorship" },
  { label: "Team Size", value: "11-25 employees" },
  { label: "Proprietor", value: "Mr. Hetram" },
  { label: "CEO", value: "Mr. Bhagvat Prasad" },
];

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.id]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const { error } = await supabase.from("inquiries").insert({
        type: "contact" as const,
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim() || null,
        subject: formData.subject || null,
        message: formData.message.trim() || null,
      });

      if (error) throw error;
      
      toast.success("Message sent! We'll get back to you soon.");
      setFormData({ name: "", phone: "", email: "", subject: "", message: "" });
    } catch (error) {
      console.error("Error submitting form:", error);
      toast.error("Failed to send message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-marble">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-block text-primary font-medium mb-4 tracking-wide uppercase text-sm">
              Contact Us
            </span>
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-6">
              Let's Create Something <span className="text-gradient-saffron">Divine Together</span>
            </h1>
            <p className="text-muted-foreground text-lg">
              Have questions or ready to start your project? 
              We're here to help bring your vision to life.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="py-8 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4">
            <a href="tel:+918800739343">
              <Button variant="saffron" size="lg">
                <Phone className="w-5 h-5" />
                Call Us Now
              </Button>
            </a>
            <a
              href="https://wa.me/918800739343?text=Hello%2C%20I%27m%20interested%20in%20your%20marble%20products."
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="whatsapp" size="lg">
                <MessageCircle className="w-5 h-5" />
                WhatsApp Chat
              </Button>
            </a>
            <a href="mailto:info@pratapmurti.com">
              <Button variant="outline" size="lg">
                <Mail className="w-5 h-5" />
                Email Us
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Form */}
            <div className="bg-card rounded-2xl shadow-card p-8">
              <h2 className="font-heading text-2xl font-bold text-foreground mb-6">
                Send Us a Message
              </h2>
              
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <Label htmlFor="name">Your Name *</Label>
                    <Input 
                      id="name" 
                      required 
                      placeholder="Full name" 
                      value={formData.name}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input 
                      id="phone" 
                      type="tel" 
                      required 
                      placeholder="+91 98765 43210" 
                      value={formData.phone}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email Address *</Label>
                  <Input 
                    id="email" 
                    type="email" 
                    required 
                    placeholder="your@email.com" 
                    value={formData.email}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subject">Subject *</Label>
                  <Select 
                    required
                    value={formData.subject}
                    onValueChange={(value) => setFormData(prev => ({ ...prev, subject: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select subject" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="General Inquiry">General Inquiry</SelectItem>
                      <SelectItem value="Product Information">Product Information</SelectItem>
                      <SelectItem value="Custom Order">Custom Order</SelectItem>
                      <SelectItem value="Bulk Order">Bulk Order</SelectItem>
                      <SelectItem value="Other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Message *</Label>
                  <Textarea 
                    id="message" 
                    required 
                    rows={4}
                    placeholder="How can we help you?"
                    value={formData.message}
                    onChange={handleInputChange}
                  />
                </div>

                <Button 
                  type="submit" 
                  variant="saffron" 
                  size="lg" 
                  className="w-full"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              <div className="grid gap-6">
                {contactInfo.map((item, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-saffron flex items-center justify-center shadow-saffron flex-shrink-0">
                      <item.icon className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold text-foreground mb-1">
                        {item.title}
                      </h3>
                      <p className="text-muted-foreground whitespace-pre-line">
                        {item.content}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Business Info Card */}
              <div className="bg-secondary/50 rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Building2 className="w-5 h-5 text-primary" />
                  <h3 className="font-heading font-semibold text-foreground">
                    Business Details
                  </h3>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  {businessDetails.map((item, index) => (
                    <div key={index}>
                      <p className="text-muted-foreground">{item.label}</p>
                      <p className="font-medium text-foreground">{item.value}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Payment Methods */}
              <div className="bg-secondary/50 rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <CreditCard className="w-5 h-5 text-primary" />
                  <h3 className="font-heading font-semibold text-foreground">
                    Payment Methods
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {["Cash", "Cheque", "Demand Draft", "Credit Card", "Bank Transfer"].map((method) => (
                    <span key={method} className="px-3 py-1 bg-card rounded-full text-sm text-muted-foreground">
                      {method}
                    </span>
                  ))}
                </div>
                <p className="text-sm text-muted-foreground mt-4">
                  <strong>Banking Partners:</strong> ICICI Bank, Punjab National Bank
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-8 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto space-y-4">
            <div className="rounded-2xl overflow-hidden shadow-card">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3549.8!2d76.6346!3d27.5530!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjfCsDMzJzEwLjgiTiA3NsKwMzgnMDQuNiJF!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Pratap Murti Emporium Location"
              />
            </div>
            <div className="text-center">
              <a
                href="https://maps.app.goo.gl/Gf7C2qfZcWpW5Mwq6"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="outline" size="lg">
                  <MapPin className="w-5 h-5" />
                  Get Directions
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
