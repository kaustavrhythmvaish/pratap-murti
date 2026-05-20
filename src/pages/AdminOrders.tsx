import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { 
  LogOut, 
  RefreshCw, 
  Mail, 
  Phone, 
  MapPin,
  Calendar,
  Filter,
  Eye
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { format } from "date-fns";

type InquiryStatus = "new" | "contacted" | "in_progress" | "completed";
type InquiryType = "contact" | "custom_order";

interface Inquiry {
  id: string;
  type: InquiryType;
  name: string;
  email: string;
  phone: string | null;
  city: string | null;
  subject: string | null;
  message: string | null;
  product_type: string | null;
  size: string | null;
  budget: string | null;
  timeline: string | null;
  design_description: string | null;
  reference_images: string | null;
  status: InquiryStatus;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

const statusColors: Record<InquiryStatus, string> = {
  new: "bg-blue-500",
  contacted: "bg-yellow-500",
  in_progress: "bg-orange-500",
  completed: "bg-green-500",
};

const statusLabels: Record<InquiryStatus, string> = {
  new: "New",
  contacted: "Contacted",
  in_progress: "In Progress",
  completed: "Completed",
};

const AdminOrders = () => {
  const { user, loading, signOut } = useAuth();
  const navigate = useNavigate();
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [filterType, setFilterType] = useState<string>("all");
  const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null);

  useEffect(() => {
    if (!loading && !user) {
      navigate("/admin/login");
    }
  }, [user, loading, navigate]);

  useEffect(() => {
    if (user) {
      fetchInquiries();
    }
  }, [user]);

  const fetchInquiries = async () => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from("inquiries")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setInquiries(data || []);
    } catch (error) {
      console.error("Error fetching inquiries:", error);
      toast.error("Failed to load inquiries");
    } finally {
      setIsLoading(false);
    }
  };

  const updateStatus = async (id: string, status: InquiryStatus) => {
    try {
      const { error } = await supabase
        .from("inquiries")
        .update({ status })
        .eq("id", id);

      if (error) throw error;
      
      setInquiries(prev => 
        prev.map(inq => inq.id === id ? { ...inq, status } : inq)
      );
      toast.success("Status updated!");
    } catch (error) {
      console.error("Error updating status:", error);
      toast.error("Failed to update status");
    }
  };

  const handleLogout = async () => {
    await signOut();
    navigate("/admin/login");
  };

  const filteredInquiries = inquiries.filter(inq => {
    if (filterStatus !== "all" && inq.status !== filterStatus) return false;
    if (filterType !== "all" && inq.type !== filterType) return false;
    return true;
  });

  if (loading) {
    return (
      <Layout>
        <div className="pt-32 pb-16 min-h-screen flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      </Layout>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <Layout>
      <section className="pt-32 pb-16 min-h-screen bg-secondary/30">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
            <div>
              <h1 className="font-heading text-3xl font-bold text-foreground">
                Order Management
              </h1>
              <p className="text-muted-foreground mt-1">
                Manage customer inquiries and custom orders
              </p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" onClick={fetchInquiries}>
                <RefreshCw className="w-4 h-4" />
                Refresh
              </Button>
              <Button variant="outline" onClick={handleLogout}>
                <LogOut className="w-4 h-4" />
                Logout
              </Button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {(["new", "contacted", "in_progress", "completed"] as InquiryStatus[]).map(status => (
              <div key={status} className="bg-card rounded-xl p-4 shadow-card">
                <div className="flex items-center gap-2 mb-2">
                  <div className={`w-3 h-3 rounded-full ${statusColors[status]}`} />
                  <span className="text-sm text-muted-foreground">{statusLabels[status]}</span>
                </div>
                <p className="text-2xl font-bold text-foreground">
                  {inquiries.filter(i => i.status === status).length}
                </p>
              </div>
            ))}
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-4 mb-6">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Filters:</span>
            </div>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="new">New</SelectItem>
                <SelectItem value="contacted">Contacted</SelectItem>
                <SelectItem value="in_progress">In Progress</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="contact">Contact</SelectItem>
                <SelectItem value="custom_order">Custom Order</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Table */}
          <div className="bg-card rounded-xl shadow-card overflow-hidden">
            {isLoading ? (
              <div className="p-8 text-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
              </div>
            ) : filteredInquiries.length === 0 ? (
              <div className="p-8 text-center text-muted-foreground">
                No inquiries found
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Date</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Contact</TableHead>
                      <TableHead>Subject/Product</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredInquiries.map((inquiry) => (
                      <TableRow key={inquiry.id}>
                        <TableCell className="whitespace-nowrap">
                          <div className="flex items-center gap-1 text-sm">
                            <Calendar className="w-4 h-4 text-muted-foreground" />
                            {format(new Date(inquiry.created_at), "dd MMM yyyy")}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant={inquiry.type === "custom_order" ? "default" : "secondary"}>
                            {inquiry.type === "custom_order" ? "Custom Order" : "Contact"}
                          </Badge>
                        </TableCell>
                        <TableCell className="font-medium">{inquiry.name}</TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <div className="flex items-center gap-1 text-sm">
                              <Mail className="w-3 h-3 text-muted-foreground" />
                              <a href={`mailto:${inquiry.email}`} className="hover:text-primary">
                                {inquiry.email}
                              </a>
                            </div>
                            {inquiry.phone && (
                              <div className="flex items-center gap-1 text-sm">
                                <Phone className="w-3 h-3 text-muted-foreground" />
                                <a href={`tel:${inquiry.phone}`} className="hover:text-primary">
                                  {inquiry.phone}
                                </a>
                              </div>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          {inquiry.subject || inquiry.product_type || "-"}
                        </TableCell>
                        <TableCell>
                          <Select
                            value={inquiry.status}
                            onValueChange={(value) => updateStatus(inquiry.id, value as InquiryStatus)}
                          >
                            <SelectTrigger className="w-32">
                              <div className="flex items-center gap-2">
                                <div className={`w-2 h-2 rounded-full ${statusColors[inquiry.status]}`} />
                                <SelectValue />
                              </div>
                            </SelectTrigger>
                            <SelectContent>
                              {(["new", "contacted", "in_progress", "completed"] as InquiryStatus[]).map(status => (
                                <SelectItem key={status} value={status}>
                                  <div className="flex items-center gap-2">
                                    <div className={`w-2 h-2 rounded-full ${statusColors[status]}`} />
                                    {statusLabels[status]}
                                  </div>
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </TableCell>
                        <TableCell>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setSelectedInquiry(inquiry)}
                          >
                            <Eye className="w-4 h-4" />
                            View
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Detail Dialog */}
      <Dialog open={!!selectedInquiry} onOpenChange={() => setSelectedInquiry(null)}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Inquiry Details</DialogTitle>
          </DialogHeader>
          {selectedInquiry && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Name</p>
                  <p className="font-medium">{selectedInquiry.name}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Type</p>
                  <Badge variant={selectedInquiry.type === "custom_order" ? "default" : "secondary"}>
                    {selectedInquiry.type === "custom_order" ? "Custom Order" : "Contact"}
                  </Badge>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <a href={`mailto:${selectedInquiry.email}`} className="font-medium text-primary hover:underline">
                    {selectedInquiry.email}
                  </a>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Phone</p>
                  {selectedInquiry.phone ? (
                    <a href={`tel:${selectedInquiry.phone}`} className="font-medium text-primary hover:underline">
                      {selectedInquiry.phone}
                    </a>
                  ) : (
                    <p className="text-muted-foreground">-</p>
                  )}
                </div>
                {selectedInquiry.city && (
                  <div>
                    <p className="text-sm text-muted-foreground">City</p>
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4 text-muted-foreground" />
                      <p className="font-medium">{selectedInquiry.city}</p>
                    </div>
                  </div>
                )}
                <div>
                  <p className="text-sm text-muted-foreground">Date</p>
                  <p className="font-medium">
                    {format(new Date(selectedInquiry.created_at), "PPpp")}
                  </p>
                </div>
              </div>

              {selectedInquiry.subject && (
                <div>
                  <p className="text-sm text-muted-foreground">Subject</p>
                  <p className="font-medium">{selectedInquiry.subject}</p>
                </div>
              )}

              {selectedInquiry.product_type && (
                <div>
                  <p className="text-sm text-muted-foreground">Product Type</p>
                  <p className="font-medium">{selectedInquiry.product_type}</p>
                </div>
              )}

              {selectedInquiry.size && (
                <div>
                  <p className="text-sm text-muted-foreground">Size</p>
                  <p className="font-medium">{selectedInquiry.size}</p>
                </div>
              )}

              {selectedInquiry.budget && (
                <div>
                  <p className="text-sm text-muted-foreground">Budget</p>
                  <p className="font-medium">{selectedInquiry.budget}</p>
                </div>
              )}

              {selectedInquiry.timeline && (
                <div>
                  <p className="text-sm text-muted-foreground">Timeline</p>
                  <p className="font-medium">{selectedInquiry.timeline}</p>
                </div>
              )}

              {selectedInquiry.message && (
                <div>
                  <p className="text-sm text-muted-foreground">Message</p>
                  <p className="bg-secondary/50 p-3 rounded-lg">{selectedInquiry.message}</p>
                </div>
              )}

              {selectedInquiry.design_description && (
                <div>
                  <p className="text-sm text-muted-foreground">Design Description</p>
                  <p className="bg-secondary/50 p-3 rounded-lg">{selectedInquiry.design_description}</p>
                </div>
              )}

              <div className="flex gap-3 pt-4 border-t">
                <a href={`mailto:${selectedInquiry.email}`} className="flex-1">
                  <Button variant="outline" className="w-full">
                    <Mail className="w-4 h-4" />
                    Send Email
                  </Button>
                </a>
                {selectedInquiry.phone && (
                  <a href={`https://wa.me/${selectedInquiry.phone.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" className="flex-1">
                    <Button variant="whatsapp" className="w-full">
                      <Phone className="w-4 h-4" />
                      WhatsApp
                    </Button>
                  </a>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </Layout>
  );
};

export default AdminOrders;
