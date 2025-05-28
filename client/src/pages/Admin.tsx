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
    // Main Pages
    { path: "/", title: "Home Page", seoTitle: "Odoo ERP Solutions Saudi Arabia | Accurate Management Systems", seoDescription: "Leading Odoo Silver Partner in Saudi Arabia offering ERP implementation, customization & support.", keywords: "Odoo Saudi Arabia, ERP implementation" },
    { path: "/about", title: "About Us", seoTitle: "About Accurate Management | Certified Odoo Silver Partner", seoDescription: "Learn about Accurate Management Systems, your trusted Odoo Silver Partner in Saudi Arabia.", keywords: "About Accurate, Odoo partner" },
    { path: "/contact", title: "Contact Us", seoTitle: "Contact Accurate Management | Odoo ERP Solutions Saudi Arabia", seoDescription: "Get in touch with our Odoo experts in Saudi Arabia for consultation and implementation services.", keywords: "Contact Odoo partner, Saudi Arabia" },
    { path: "/blog", title: "Blog", seoTitle: "Odoo ERP Blog | Insights & Best Practices", seoDescription: "Latest insights, tips and best practices for Odoo ERP implementation and business management.", keywords: "Odoo blog, ERP insights" },
    { path: "/clients", title: "Clients", seoTitle: "Our Clients | Successful Odoo Implementations", seoDescription: "Discover successful Odoo ERP implementations across various industries in Saudi Arabia.", keywords: "Odoo clients, success stories" },
    { path: "/locations", title: "Locations", seoTitle: "Odoo Services by Location | Saudi Arabia Coverage", seoDescription: "Odoo ERP services across major cities in Saudi Arabia including Riyadh, Dammam, Jeddah.", keywords: "Odoo Saudi cities, locations" },
    
    // Services Pages
    { path: "/services", title: "Services", seoTitle: "Odoo ERP Services | Implementation & Customization", seoDescription: "Comprehensive Odoo ERP services including implementation, customization, migration, training.", keywords: "Odoo services, ERP implementation" },
    { path: "/services/odoo-consultation", title: "Odoo Consultation", seoTitle: "Odoo ERP Consultation Services | Expert Advisory", seoDescription: "Professional Odoo ERP consultation services to analyze your business needs and plan implementation.", keywords: "Odoo consultation, ERP advisory" },
    { path: "/services/odoo-gap-analysis", title: "Odoo Gap Analysis", seoTitle: "Odoo Gap Analysis Services | Business Process Review", seoDescription: "Comprehensive gap analysis to identify differences between current processes and Odoo capabilities.", keywords: "Odoo gap analysis, process review" },
    { path: "/services/odoo-customization", title: "Odoo Customization", seoTitle: "Odoo ERP Customization Services | Tailored Solutions", seoDescription: "Custom Odoo development and configuration to meet your specific business requirements.", keywords: "Odoo customization, ERP development" },
    { path: "/services/odoo-implementation", title: "Odoo Implementation", seoTitle: "Odoo ERP Implementation Services | Complete Setup", seoDescription: "End-to-end Odoo ERP implementation services from planning to go-live and beyond.", keywords: "Odoo implementation, ERP setup" },
    { path: "/services/odoo-migration", title: "Odoo Migration", seoTitle: "Odoo Data Migration Services | Seamless Transfer", seoDescription: "Professional data migration services to transfer your existing data to Odoo ERP.", keywords: "Odoo migration, data transfer" },
    { path: "/services/odoo-training-support", title: "Odoo Training & Support", seoTitle: "Odoo Training & Support Services | User Education", seoDescription: "Comprehensive training and ongoing support services for Odoo ERP users.", keywords: "Odoo training, user support" },
    { path: "/services/odoo-integration", title: "Odoo Integration", seoTitle: "Odoo Integration Services | Third-Party Connections", seoDescription: "Seamless integration of Odoo with third-party applications and existing systems.", keywords: "Odoo integration, system connectivity" },
    { path: "/services/aramco-ariba-integration", title: "Aramco Ariba Integration", seoTitle: "Aramco Ariba Integration | Odoo SAP Ariba Connection", seoDescription: "Specialized integration services connecting Odoo ERP with Aramco's SAP Ariba procurement platform.", keywords: "Aramco Ariba, SAP integration" },
    { path: "/services/zatca-e-invoicing", title: "ZATCA E-Invoicing", seoTitle: "ZATCA E-Invoicing Compliance | Saudi Arabia E-Invoice", seoDescription: "Complete ZATCA e-invoicing compliance solutions for Saudi Arabian businesses using Odoo.", keywords: "ZATCA compliance, e-invoicing Saudi" },
    
    // Solutions Pages
    { path: "/solutions", title: "Solutions", seoTitle: "Odoo ERP Solutions | Industry-Specific Implementations", seoDescription: "Specialized Odoo ERP solutions for various industries including manufacturing, finance, and more.", keywords: "Odoo solutions, industry ERP" },
    { path: "/solutions/manufacturing", title: "Manufacturing Solutions", seoTitle: "Odoo Manufacturing ERP | Production Management", seoDescription: "Streamline your manufacturing operations with Odoo's comprehensive production management suite.", keywords: "Odoo manufacturing, production ERP" },
    { path: "/solutions/finance-management", title: "Finance Management", seoTitle: "Odoo Financial Management | Accounting & Finance ERP", seoDescription: "Complete financial management solution with accounting, invoicing, and reporting capabilities.", keywords: "Odoo finance, accounting ERP" },
    { path: "/solutions/hrms", title: "HRMS Management", seoTitle: "Odoo HRMS | Human Resource Management System", seoDescription: "Comprehensive HR management solution with employee records, payroll, and performance tracking.", keywords: "Odoo HRMS, HR management" },
    { path: "/solutions/fleet-management", title: "Fleet Management", seoTitle: "Odoo Fleet Management | Vehicle & Asset Tracking", seoDescription: "Efficient fleet management solution for tracking vehicles, maintenance, and driver records.", keywords: "Odoo fleet, vehicle management" },
    { path: "/solutions/plm", title: "PLM Management", seoTitle: "Odoo PLM | Product Lifecycle Management", seoDescription: "Product lifecycle management solution for design, development, and production processes.", keywords: "Odoo PLM, product management" },
    { path: "/solutions/equipment-rental", title: "Equipment Rental", seoTitle: "Odoo Equipment Rental | Asset Rental Management", seoDescription: "Complete equipment rental management system for tracking assets, bookings, and maintenance.", keywords: "Odoo rental, equipment management" },
    
    // Location Pages
    { path: "/odoo-riyadh", title: "Odoo ERP in Riyadh", seoTitle: "Odoo ERP Solutions in Riyadh | Capital Business Solutions", seoDescription: "Leading Odoo ERP solutions provider in Riyadh, helping businesses optimize operations.", keywords: "Odoo Riyadh, capital ERP" },
    { path: "/odoo-nairyah", title: "Odoo Services in Nairyah", seoTitle: "Odoo ERP Services in Nairyah | Northern Border Solutions", seoDescription: "Specialized Odoo ERP services for Nairyah's energy and mining businesses.", keywords: "Odoo Nairyah, Northern Border" },
    { path: "/odoo-khobar", title: "Odoo Consultation in Al Khobar", seoTitle: "Odoo ERP Consultation in Al Khobar | Eastern Province", seoDescription: "Expert Odoo ERP consultation for Al Khobar businesses in oil & gas and manufacturing.", keywords: "Odoo Khobar, Eastern Province" },
    { path: "/odoo-dammam", title: "Odoo Services in Dammam", seoTitle: "Odoo ERP Services in Dammam | Eastern Province Solutions", seoDescription: "Specialized Odoo ERP services for Dammam's logistics, manufacturing, and trading businesses.", keywords: "Odoo Dammam, Eastern Province" },
    { path: "/odoo-consultation-in-jubail", title: "Odoo Consultation in Jubail", seoTitle: "Odoo ERP Consultation Services in Jubail | Industrial Solutions", seoDescription: "Expert Odoo ERP consultation for Jubail's industrial sector. Specialized solutions for petrochemical companies.", keywords: "Odoo Jubail, industrial ERP" },
    { path: "/odoo-jeddah", title: "Odoo Services in Jeddah", seoTitle: "Odoo ERP Services in Jeddah | Commercial Gateway Solutions", seoDescription: "Comprehensive Odoo ERP services for Jeddah's trading, retail, and hospitality sectors.", keywords: "Odoo Jeddah, commercial gateway" },
    { path: "/odoo-ras-tanura", title: "Odoo for Petroleum in Ras Tanura", seoTitle: "Odoo ERP for Petroleum Industry in Ras Tanura | Oil Refining", seoDescription: "Specialized Odoo implementations for Ras Tanura's oil refining and petrochemical facilities.", keywords: "Odoo Ras Tanura, petroleum ERP" },
    { path: "/odoo-hafuf", title: "Odoo Solutions in Hafuf", seoTitle: "Odoo ERP Solutions in Hafuf | Al-Ahsa Regional Services", seoDescription: "Tailored Odoo ERP for Hafuf's agricultural businesses and traditional industries.", keywords: "Odoo Hafuf, Al-Ahsa region" },
    
    // Consultation Pages
    { path: "/odoo-consultation-in-al-ahsa", title: "Odoo Consultation in Al Ahsa", seoTitle: "Odoo ERP Consultation in Al Ahsa | Heritage Region Solutions", seoDescription: "Professional Odoo consultation for Al Ahsa's unique blend of traditional and modern businesses.", keywords: "Odoo Al Ahsa, heritage consultation" },
    { path: "/odoo-consultation-in-dhahran", title: "Odoo Consultation in Dhahran", seoTitle: "Odoo ERP Consultation in Dhahran | Knowledge Hub Solutions", seoDescription: "Specialized Odoo consultation for Dhahran's educational institutions and corporate knowledge centers.", keywords: "Odoo Dhahran, knowledge hub" },
    { path: "/odoo-consultation-in-qatif", title: "Odoo Consultation in Qatif", seoTitle: "Odoo ERP Consultation in Qatif | Agricultural & Industrial Solutions", seoDescription: "Expert Odoo consultation for Qatif's agricultural and industrial businesses.", keywords: "Odoo Qatif, agricultural ERP" },
    
    // Implementation Pages
    { path: "/implementations", title: "Implementations", seoTitle: "Odoo Implementation Services | Successful ERP Deployments", seoDescription: "Browse our successful Odoo ERP implementations across various industries and locations.", keywords: "Odoo implementations, ERP deployments" },
    { path: "/odoo-implementation-in-nairyah", title: "Odoo Implementation in Nairyah", seoTitle: "Odoo ERP Implementation in Nairyah | Industrial Solutions", seoDescription: "Specialized Odoo ERP implementation for Nairyah's energy and mining industries.", keywords: "Odoo implementation Nairyah, industrial ERP" },
    { path: "/odoo-implementation-in-al-ahsa", title: "Odoo Implementation in Al Ahsa", seoTitle: "Odoo ERP Implementation in Al Ahsa | Heritage Business Solutions", seoDescription: "Heritage-conscious Odoo ERP implementation for Al Ahsa's traditional and modern businesses.", keywords: "Odoo implementation Al Ahsa, heritage ERP" },
    { path: "/odoo-implementation-in-jubail", title: "Odoo Implementation in Jubail", seoTitle: "Odoo ERP Implementation in Jubail | Industrial City Solutions", seoDescription: "Industrial-strength Odoo ERP implementation for Jubail Industrial City's demanding environment.", keywords: "Odoo implementation Jubail, industrial city" },
    { path: "/odoo-implementation-in-dharan", title: "Odoo Implementation in Dharan", seoTitle: "Odoo ERP Implementation in Dharan | Knowledge-Based Organizations", seoDescription: "Specialized Odoo ERP implementation for Dharan's educational and research institutions.", keywords: "Odoo implementation Dharan, knowledge organizations" },
    { path: "/odoo-implementation-in-dammam", title: "Odoo Implementation in Dammam", seoTitle: "Odoo ERP Implementation in Dammam | Logistics & Trading Hub", seoDescription: "Comprehensive Odoo ERP implementation for Dammam's logistics and trading businesses.", keywords: "Odoo implementation Dammam, logistics hub" }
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