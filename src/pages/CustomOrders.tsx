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
  FileText, 
  Palette, 
  CheckCircle, 
  Hammer, 
  Package,
  Upload
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

const processSteps = [
  {
    icon: FileText,
    title: "Share Your Vision",
    description: "Tell us about your requirements - size, design, deity, and style preferences."
  },
  {
    icon: Palette,
    title: "Design Consultation",
    description: "Our designers create detailed proposals based on your vision."
  },
  {
    icon: CheckCircle,
    title: "Approval & Refinement",
    description: "Review the design and provide feedback until you're satisfied."
  },
  {
    icon: Hammer,
    title: "Expert Crafting",
    description: "Our skilled artisans begin creating your masterpiece."
  },
  {
    icon: Package,
    title: "Quality Check & Delivery",
    description: "Final inspection, secure packaging, and safe delivery."
  },
];

const CustomOrders = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    city: "",
    product_type: "",
    size: "",
    budget: "",
    timeline: "",
    description: "",
    additional: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.id]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const { error } = await supabase.from("inquiries").insert({
        type: "custom_order" as const,
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim() || null,
        city: formData.city.trim() || null,
        product_type: formData.product_type || null,
        size: formData.size.trim() || null,
        budget: formData.budget || null,
        timeline: formData.timeline || null,
        design_description: formData.description.trim() || null,
        reference_images: formData.additional.trim() || null,
      });

      if (error) throw error;
      
      toast.success("Thank you! We'll contact you within 24 hours.");
      setFormData({
        name: "",
        phone: "",
        email: "",
        city: "",
        product_type: "",
        size: "",
        budget: "",
        timeline: "",
        description: "",
        additional: "",
      });
    } catch (error) {
      console.error("Error submitting form:", error);
      toast.error("Failed to submit request. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-saffron text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary-foreground/10 rounded-full blur-3xl" />
        </div>
        <div className="container mx-auto px-4 relative">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-heading text-4xl md:text-5xl font-bold mb-6">
              Bring Your Vision to Life
            </h1>
            <p className="text-primary-foreground/90 text-lg md:text-xl">
              Custom marble creations tailored to your exact specifications. 
              Let our master artisans craft your divine masterpiece.
            </p>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground text-center mb-12">
            Our Custom <span className="text-gradient-saffron">Design Process</span>
          </h2>
          
          <div className="grid md:grid-cols-5 gap-6 max-w-6xl mx-auto">
            {processSteps.map((step, index) => (
              <div key={index} className="text-center relative">
                {index < processSteps.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-0.5 bg-border" />
                )}
                <div className="w-16 h-16 mx-auto rounded-full bg-gradient-saffron flex items-center justify-center shadow-saffron relative z-10 mb-4">
                  <step.icon className="w-7 h-7 text-primary-foreground" />
                </div>
                <div className="text-primary font-bold text-sm mb-2">Step {index + 1}</div>
                <h3 className="font-heading font-semibold text-foreground mb-2">{step.title}</h3>
                <p className="text-muted-foreground text-sm">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-16 bg-gradient-marble">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="bg-card rounded-2xl shadow-hover p-8 md:p-10">
              <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-2 text-center">
                Submit Your Custom Request
              </h2>
              <p className="text-muted-foreground text-center mb-8">
                Our team will contact you within 24 hours to discuss your requirements.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name *</Label>
                    <Input 
                      id="name" 
                      required 
                      placeholder="Your full name" 
                      value={formData.name}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Contact Number *</Label>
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

                <div className="grid md:grid-cols-2 gap-6">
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
                    <Label htmlFor="city">City/Location *</Label>
                    <Input 
                      id="city" 
                      required 
                      placeholder="Your city" 
                      value={formData.city}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="product">Product Type *</Label>
                    <Select 
                      required
                      value={formData.product_type}
                      onValueChange={(value) => setFormData(prev => ({ ...prev, product_type: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select product type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Marble Temple">Marble Temple</SelectItem>
                        <SelectItem value="Goddess Statue">Goddess Statue</SelectItem>
                        <SelectItem value="God Statue">God Statue</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="size">Desired Size/Dimensions</Label>
                    <Input 
                      id="size" 
                      placeholder='e.g., 24" height' 
                      value={formData.size}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="budget">Budget Range</Label>
                    <Select
                      value={formData.budget}
                      onValueChange={(value) => setFormData(prev => ({ ...prev, budget: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select budget range" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Under ₹50,000">Under ₹50,000</SelectItem>
                        <SelectItem value="₹50,000 - ₹1,00,000">₹50,000 - ₹1,00,000</SelectItem>
                        <SelectItem value="₹1,00,000 - ₹2,00,000">₹1,00,000 - ₹2,00,000</SelectItem>
                        <SelectItem value="Above ₹2,00,000">Above ₹2,00,000</SelectItem>
                        <SelectItem value="Flexible">Flexible</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="timeline">Timeline Expectations</Label>
                    <Select
                      value={formData.timeline}
                      onValueChange={(value) => setFormData(prev => ({ ...prev, timeline: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select timeline" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Flexible">Flexible</SelectItem>
                        <SelectItem value="Within 1 month">Within 1 month</SelectItem>
                        <SelectItem value="Within 2 months">Within 2 months</SelectItem>
                        <SelectItem value="3+ months">3+ months</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Design Description *</Label>
                  <Textarea 
                    id="description" 
                    required 
                    rows={4}
                    placeholder="Please describe your vision in detail - deity, style, special features, etc."
                    value={formData.description}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="additional">Additional Requirements</Label>
                  <Textarea 
                    id="additional" 
                    rows={3}
                    placeholder="Any other details or requirements"
                    value={formData.additional}
                    onChange={handleInputChange}
                  />
                </div>

                <Button 
                  type="submit" 
                  variant="saffron" 
                  size="xl" 
                  className="w-full"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Submitting..." : "Submit Custom Request"}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default CustomOrders;
