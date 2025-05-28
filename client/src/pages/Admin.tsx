import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SEO } from "@/components/shared/SEO";
import { Settings, Save, Eye, Plus, Link, Trash2, Code } from "lucide-react";

interface PageData {
  path: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string;
}

interface RedirectData {
  from: string;
  to: string;
  type: number;
}

export default function Admin() {
  const [pages] = useState<PageData[]>([
    { path: "/", title: "Home Page", seoTitle: "Odoo ERP Solutions Saudi Arabia | Accurate Management Systems", seoDescription: "Leading Odoo Silver Partner in Saudi Arabia offering ERP implementation, customization & support.", keywords: "Odoo Saudi Arabia, ERP implementation" },
    { path: "/about", title: "About Us", seoTitle: "About Accurate Management | Certified Odoo Silver Partner", seoDescription: "Learn about Accurate Management Systems, your trusted Odoo Silver Partner in Saudi Arabia.", keywords: "About Accurate, Odoo partner" },
    { path: "/services", title: "Services", seoTitle: "Odoo ERP Services | Implementation & Customization", seoDescription: "Comprehensive Odoo ERP services including implementation, customization, migration, training.", keywords: "Odoo services, ERP implementation" },
    { path: "/services/odoo-consultation", title: "Odoo Consultation", seoTitle: "Odoo ERP Consultation Services | Expert Advisory", seoDescription: "Professional Odoo ERP consultation services to analyze your business needs and plan implementation.", keywords: "Odoo consultation, ERP advisory" },
    { path: "/services/odoo-implementation", title: "Odoo Implementation", seoTitle: "Odoo ERP Implementation Services | Complete Setup", seoDescription: "End-to-end Odoo ERP implementation services from planning to go-live and beyond.", keywords: "Odoo implementation, ERP setup" },
    { path: "/services/odoo-customization", title: "Odoo Customization", seoTitle: "Odoo ERP Customization Services | Tailored Solutions", seoDescription: "Custom Odoo development and configuration to meet your specific business requirements.", keywords: "Odoo customization, ERP development" },
    { path: "/solutions", title: "Solutions", seoTitle: "Odoo ERP Solutions | Industry-Specific Implementations", seoDescription: "Specialized Odoo ERP solutions for various industries including manufacturing, finance, and more.", keywords: "Odoo solutions, industry ERP" },
    { path: "/solutions/manufacturing", title: "Manufacturing Solutions", seoTitle: "Odoo Manufacturing ERP | Production Management", seoDescription: "Streamline your manufacturing operations with Odoo's comprehensive production management suite.", keywords: "Odoo manufacturing, production ERP" },
    { path: "/solutions/finance-management", title: "Finance Management", seoTitle: "Odoo Financial Management | Accounting & Finance ERP", seoDescription: "Complete financial management solution with accounting, invoicing, and reporting capabilities.", keywords: "Odoo finance, accounting ERP" },
    { path: "/contact", title: "Contact Us", seoTitle: "Contact Accurate Management | Odoo ERP Solutions Saudi Arabia", seoDescription: "Get in touch with our Odoo experts in Saudi Arabia for consultation and implementation services.", keywords: "Contact Odoo partner, Saudi Arabia" },
    { path: "/blog", title: "Blog", seoTitle: "Odoo ERP Blog | Insights & Best Practices", seoDescription: "Latest insights, tips and best practices for Odoo ERP implementation and business management.", keywords: "Odoo blog, ERP insights" },
    { path: "/clients", title: "Clients", seoTitle: "Our Clients | Successful Odoo Implementations", seoDescription: "Discover successful Odoo ERP implementations across various industries in Saudi Arabia.", keywords: "Odoo clients, success stories" },
    { path: "/locations", title: "Locations", seoTitle: "Odoo Services by Location | Saudi Arabia Coverage", seoDescription: "Odoo ERP services across major cities in Saudi Arabia including Riyadh, Dammam, Jeddah.", keywords: "Odoo Saudi cities, locations" },
    { path: "/odoo-consultation-in-jubail", title: "Odoo Consultation in Jubail", seoTitle: "Odoo ERP Consultation Services in Jubail | Industrial Solutions", seoDescription: "Expert Odoo ERP consultation for Jubail's industrial sector. Specialized solutions for petrochemical companies.", keywords: "Odoo Jubail, industrial ERP" },
    { path: "/odoo-riyadh", title: "Odoo ERP in Riyadh", seoTitle: "Odoo ERP Solutions in Riyadh | Capital Business Solutions", seoDescription: "Leading Odoo ERP solutions provider in Riyadh, helping businesses optimize operations.", keywords: "Odoo Riyadh, capital ERP" },
    { path: "/odoo-dammam", title: "Odoo Services in Dammam", seoTitle: "Odoo ERP Services in Dammam | Eastern Province Solutions", seoDescription: "Specialized Odoo ERP services for Dammam's logistics, manufacturing, and trading businesses.", keywords: "Odoo Dammam, Eastern Province" }
  ]);

  const [editingPage, setEditingPage] = useState<PageData | null>(null);
  const [redirects, setRedirects] = useState<RedirectData[]>([
    { from: "/old-jubail-page", to: "/odoo-consultation-in-jubail", type: 301 },
    { from: "/services/old-consultation", to: "/services/odoo-consultation", type: 301 }
  ]);
  const [newRedirect, setNewRedirect] = useState<RedirectData>({ from: "", to: "", type: 301 });
  const [showAddRedirect, setShowAddRedirect] = useState(false);

  const handleEdit = (page: PageData) => {
    setEditingPage({ ...page });
  };

  const handleSave = async () => {
    if (editingPage) {
      const originalPage = pages.find(p => p.title === editingPage.title);
      
      if (originalPage && originalPage.path !== editingPage.path) {
        try {
          // Automatically update the routing in App.tsx
          const componentName = getComponentName(editingPage.title);
          const response = await fetch('/api/update-route', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              oldPath: originalPage.path,
              newPath: editingPage.path,
              component: componentName
            }),
          });

          if (response.ok) {
            alert(`✅ URL Updated Successfully!\n\nOld URL: ${originalPage.path}\nNew URL: ${editingPage.path}\n\nRouting has been automatically updated in App.tsx!`);
            
            // Auto-create redirect
            const newRedirect = {
              from: originalPage.path,
              to: editingPage.path,
              type: 301
            };
            setRedirects([...redirects, newRedirect]);
          } else {
            alert('❌ Failed to update routing automatically. Please update manually.');
          }
        } catch (error) {
          console.error('Error updating route:', error);
          alert('❌ Error updating routing. Please update manually.');
        }
      }
      
      console.log("Saving page data:", editingPage);
      setEditingPage(null);
    }
  };

  const getComponentName = (title: string): string => {
    // Map page titles to component names
    const componentMap: { [key: string]: string } = {
      "Home Page": "Home",
      "About Us": "About", 
      "Services": "Services",
      "Odoo Consultation in Jubail": "OdooJubail",
      "Contact Us": "Contact"
    };
    return componentMap[title] || "UnknownComponent";
  };

  const handleCancel = () => {
    setEditingPage(null);
  };

  const handleAddRedirect = () => {
    if (newRedirect.from && newRedirect.to) {
      setRedirects([...redirects, { ...newRedirect }]);
      setNewRedirect({ from: "", to: "", type: 301 });
      setShowAddRedirect(false);
    }
  };

  const handleDeleteRedirect = (index: number) => {
    setRedirects(redirects.filter((_, i) => i !== index));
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
                  <label className="block text-sm font-medium mb-2">Page URL</label>
                  <Input
                    value={editingPage.path}
                    onChange={(e) => setEditingPage({...editingPage, path: e.target.value})}
                    placeholder="Enter page URL (e.g., /services)"
                  />
                  <p className="text-sm text-gray-500 mt-1">
                    Note: Changing the URL will require updating your routing configuration
                  </p>
                </div>
                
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

          {/* URL Redirects Section */}
          <Card className="mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Link className="h-5 w-5" />
                  URL Redirects
                </CardTitle>
                <Button 
                  onClick={() => setShowAddRedirect(true)}
                  className="flex items-center gap-2"
                  size="sm"
                >
                  <Plus className="h-4 w-4" />
                  Add Redirect
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {showAddRedirect && (
                <div className="bg-gray-50 p-4 rounded-lg mb-4">
                  <h4 className="font-medium mb-3">Add New Redirect</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">From URL</label>
                      <Input
                        placeholder="/old-url"
                        value={newRedirect.from}
                        onChange={(e) => setNewRedirect({...newRedirect, from: e.target.value})}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">To URL</label>
                      <Input
                        placeholder="/new-url"
                        value={newRedirect.to}
                        onChange={(e) => setNewRedirect({...newRedirect, to: e.target.value})}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Type</label>
                      <select 
                        className="w-full p-2 border rounded-md"
                        value={newRedirect.type}
                        onChange={(e) => setNewRedirect({...newRedirect, type: parseInt(e.target.value)})}
                      >
                        <option value={301}>301 Permanent</option>
                        <option value={302}>302 Temporary</option>
                      </select>
                    </div>
                  </div>
                  <div className="flex gap-2 mt-4">
                    <Button onClick={handleAddRedirect} size="sm">Add Redirect</Button>
                    <Button variant="outline" onClick={() => setShowAddRedirect(false)} size="sm">Cancel</Button>
                  </div>
                </div>
              )}
              
              <div className="space-y-3">
                {redirects.map((redirect, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 text-sm">
                        <span className="font-mono bg-gray-100 px-2 py-1 rounded">{redirect.from}</span>
                        <span>→</span>
                        <span className="font-mono bg-gray-100 px-2 py-1 rounded">{redirect.to}</span>
                        <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                          {redirect.type}
                        </span>
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDeleteRedirect(index)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-[#000000]">Website Pages ({pages.length} total)</h2>
            </div>
            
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