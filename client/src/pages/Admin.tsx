import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SEO } from "@/components/shared/SEO";
import { Settings, Save, Eye } from "lucide-react";

interface PageData {
  path: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string;
}

export default function Admin() {
  const [pages] = useState<PageData[]>([
    {
      path: "/",
      title: "Home Page",
      seoTitle: "Odoo ERP Solutions Saudi Arabia | Accurate Management Systems",
      seoDescription: "Leading Odoo Silver Partner in Saudi Arabia offering ERP implementation, customization & support. Transform your business with our certified Odoo solutions.",
      keywords: "Odoo Saudi Arabia, ERP implementation, Odoo partner, business management"
    },
    {
      path: "/about",
      title: "About Us",
      seoTitle: "About Accurate Management | Certified Odoo Silver Partner",
      seoDescription: "Learn about Accurate Management Systems, your trusted Odoo Silver Partner in Saudi Arabia with years of ERP implementation experience.",
      keywords: "About Accurate, Odoo partner, ERP consulting, Saudi Arabia"
    },
    {
      path: "/services",
      title: "Services",
      seoTitle: "Odoo ERP Services | Implementation & Customization",
      seoDescription: "Comprehensive Odoo ERP services including implementation, customization, migration, training and ongoing support for Saudi businesses.",
      keywords: "Odoo services, ERP implementation, Odoo customization, business consulting"
    },
    {
      path: "/odoo-consultation-in-jubail",
      title: "Odoo Consultation in Jubail",
      seoTitle: "Odoo ERP Consultation Services in Jubail | Industrial Solutions",
      seoDescription: "Expert Odoo ERP consultation for Jubail's industrial sector. Specialized solutions for petrochemical, manufacturing and industrial companies.",
      keywords: "Odoo Jubail, ERP consultation, industrial solutions, petrochemical ERP"
    },
    {
      path: "/contact",
      title: "Contact Us",
      seoTitle: "Contact Accurate Management | Odoo ERP Solutions Saudi Arabia",
      seoDescription: "Get in touch with our Odoo experts in Saudi Arabia. Contact us for ERP consultation, implementation and support services.",
      keywords: "Contact Odoo partner, ERP consultation, Saudi Arabia contact"
    }
  ]);

  const [editingPage, setEditingPage] = useState<PageData | null>(null);

  const handleEdit = (page: PageData) => {
    setEditingPage({ ...page });
  };

  const handleSave = () => {
    // In a real implementation, this would save to your backend
    console.log("Saving page data:", editingPage);
    setEditingPage(null);
    // You could implement an API call here to save the data
  };

  const handleCancel = () => {
    setEditingPage(null);
  };

  return (
    <>
      <SEO
        title="Admin Panel | Accurate Management Systems"
        description="Website administration panel for managing SEO and page content"
        keywords={["admin", "management", "SEO", "website administration"]}
        ogType="website"
      />
      <main className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-8">
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <Settings className="h-8 w-8 text-primary" />
              <h1 className="text-3xl font-bold text-[#000000]">Website Admin Panel</h1>
            </div>
            <p className="text-gray-600">Manage your website pages and SEO settings</p>
          </div>

          {editingPage ? (
            <Card className="mb-8">
              <CardHeader>
                <CardTitle>Edit Page: {editingPage.path}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2">SEO Title</label>
                  <Input
                    value={editingPage.seoTitle}
                    onChange={(e) => setEditingPage({...editingPage, seoTitle: e.target.value})}
                    placeholder="Enter SEO title"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">SEO Description</label>
                  <Textarea
                    value={editingPage.seoDescription}
                    onChange={(e) => setEditingPage({...editingPage, seoDescription: e.target.value})}
                    placeholder="Enter SEO description"
                    rows={3}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Keywords</label>
                  <Input
                    value={editingPage.keywords}
                    onChange={(e) => setEditingPage({...editingPage, keywords: e.target.value})}
                    placeholder="Enter keywords separated by commas"
                  />
                </div>
                
                <div className="flex gap-4">
                  <Button onClick={handleSave} className="flex items-center gap-2">
                    <Save className="h-4 w-4" />
                    Save Changes
                  </Button>
                  <Button variant="outline" onClick={handleCancel}>
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          ) : null}

          <div className="grid gap-6">
            <h2 className="text-2xl font-bold text-[#000000]">Website Pages</h2>
            
            {pages.map((page, index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold text-[#000000]">{page.title}</h3>
                        <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">
                          {page.path}
                        </span>
                      </div>
                      
                      <div className="space-y-2 text-sm">
                        <div>
                          <span className="font-medium text-gray-700">SEO Title:</span>
                          <p className="text-gray-600 mt-1">{page.seoTitle}</p>
                        </div>
                        
                        <div>
                          <span className="font-medium text-gray-700">Description:</span>
                          <p className="text-gray-600 mt-1">{page.seoDescription}</p>
                        </div>
                        
                        <div>
                          <span className="font-medium text-gray-700">Keywords:</span>
                          <p className="text-gray-600 mt-1">{page.keywords}</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => window.open(page.path, '_blank')}
                        className="flex items-center gap-2"
                      >
                        <Eye className="h-4 w-4" />
                        View
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => handleEdit(page)}
                        className="flex items-center gap-2"
                      >
                        <Settings className="h-4 w-4" />
                        Edit
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}