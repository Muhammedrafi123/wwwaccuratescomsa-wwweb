import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Search, Download, FileText, Calendar, Eye, ArrowRight } from "lucide-react";
import { SEO } from "@/components/shared/SEO";

export default function Downloads() {
  const { language } = useLanguage();
  const [searchTerm, setSearchTerm] = useState("");

  // PDF resources
  const pdfResources = [
    {
      id: 1,
      title: language === 'ar' ? 'أودو مقابل SAP: اختيار نظام تخطيط الموارد المناسب لعملك' : 'Odoo vs. SAP: Choosing the Right ERP for Your Business',
      description: language === 'ar' ? 'مقارنة عملية شاملة بين أودو و SAP للشركات الصغيرة والمتوسطة، تتضمن تحليل التكاليف والمزايا والتخصيص' : 'A practical comparison between Odoo and SAP for small and medium-sized enterprises, including cost analysis, benefits, and customization',
      category: language === 'ar' ? 'مقارنة الأنظمة' : 'System Comparison',
      fileSize: '2.5 MB',
      pages: '7',
      publishDate: '2024-12-15',
      downloadCount: '1.2K',
      filePath: '/attached_assets/Accurates_Odoo-vs-SAP_1750153321501.pdf',
      tags: language === 'ar' ? ['أودو', 'SAP', 'مقارنة', 'تخطيط الموارد'] : ['Odoo', 'SAP', 'Comparison', 'ERP'],
      featured: true
    },
    // Placeholder for additional PDFs - user will add more
    {
      id: 2,
      title: language === 'ar' ? 'دليل تنفيذ أودو للشركات السعودية' : 'Odoo Implementation Guide for Saudi Companies',
      description: language === 'ar' ? 'دليل شامل لتنفيذ أودو مع متطلبات الامتثال السعودية وزاتكا' : 'Comprehensive guide for Odoo implementation with Saudi compliance and ZATCA requirements',
      category: language === 'ar' ? 'التنفيذ' : 'Implementation',
      fileSize: '3.2 MB',
      pages: '12',
      publishDate: '2024-11-20',
      downloadCount: '890',
      filePath: '#', // Placeholder - user will add actual file
      tags: language === 'ar' ? ['أودو', 'التنفيذ', 'السعودية', 'زاتكا'] : ['Odoo', 'Implementation', 'Saudi Arabia', 'ZATCA'],
      featured: false
    },
    {
      id: 3,
      title: language === 'ar' ? 'أفضل الممارسات لأمان البيانات في أودو' : 'Best Practices for Odoo Data Security',
      description: language === 'ar' ? 'دليل شامل لضمان أمان البيانات وحماية المعلومات في نظام أودو' : 'Comprehensive guide to ensure data security and information protection in Odoo systems',
      category: language === 'ar' ? 'الأمان' : 'Security',
      fileSize: '1.8 MB',
      pages: '8',
      publishDate: '2024-10-15',
      downloadCount: '567',
      filePath: '#', // Placeholder - user will add actual file
      tags: language === 'ar' ? ['أودو', 'الأمان', 'البيانات', 'الحماية'] : ['Odoo', 'Security', 'Data', 'Protection'],
      featured: false
    }
  ];

  const content = {
    en: {
      title: "Downloads",
      subtitle: "Access comprehensive guides, comparisons, and implementation resources for Odoo ERP",
      searchPlaceholder: "Search downloads...",
      featured: "Featured Resources",
      allResources: "All Resources",
      downloadBtn: "Download PDF",
      openBtn: "Open in New Tab",
      stats: {
        pages: "pages",
        downloads: "downloads",
        fileSize: "File size"
      }
    },
    ar: {
      title: "التحميلات",
      subtitle: "الوصول إلى الأدلة الشاملة والمقارنات وموارد التنفيذ لنظام أودو",
      searchPlaceholder: "البحث في التحميلات...",
      featured: "الموارد المميزة",
      allResources: "جميع الموارد",
      downloadBtn: "تحميل PDF",
      openBtn: "فتح في تبويب جديد",
      stats: {
        pages: "صفحة",
        downloads: "تحميل",
        fileSize: "حجم الملف"
      }
    }
  };

  const t = content[language];
  const isRTL = language === 'ar';

  const filteredResources = pdfResources.filter(resource => 
    resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    resource.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    resource.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const featuredResources = filteredResources.filter(resource => resource.featured);
  const regularResources = filteredResources.filter(resource => !resource.featured);

  const handleDownload = (resource: any) => {
    if (resource.filePath === '#') {
      // Placeholder files - show coming soon message
      alert(language === 'ar' ? 'قريباً...' : 'Coming soon...');
      return;
    }
    
    // For real files, open in new tab
    window.open(resource.filePath, '_blank');
  };

  const downloadsSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": t.title,
    "description": t.subtitle,
    "provider": {
      "@type": "Organization",
      "name": "Accurate Management System",
      "url": "https://accurates.com.sa"
    },
    "inLanguage": [language],
    "mainEntity": {
      "@type": "ItemList",
      "itemListElement": pdfResources.map((resource, index) => ({
        "@type": "DigitalDocument",
        "position": index + 1,
        "name": resource.title,
        "description": resource.description,
        "encodingFormat": "application/pdf"
      }))
    }
  };

  return (
    <>
      <SEO 
        title={language === 'ar' 
          ? "التحميلات - موارد أودو PDF والأدلة الشاملة"
          : "Downloads - Odoo PDF Resources and Comprehensive Guides"
        }
        description={language === 'ar'
          ? "تحميل الأدلة والمقارنات والموارد التعليمية لنظام أودو. احصل على رؤى الخبراء وأفضل الممارسات لتنفيذ أودو بنجاح."
          : "Download comprehensive guides, comparisons, and educational resources for Odoo ERP. Get expert insights and best practices for successful Odoo implementation."
        }
        keywords={[
          "Odoo downloads",
          "PDF resources", 
          "تحميلات أودو",
          "موارد PDF",
          "Odoo vs SAP comparison",
          "ERP implementation guide",
          "Odoo documentation",
          "أدلة أودو"
        ]}
        structuredData={downloadsSchema}
      />
      
      <div className={`min-h-screen bg-gradient-to-br from-slate-50 to-white ${isRTL ? 'rtl' : 'ltr'}`}>
        {/* Hero Section */}
        <div className="relative bg-gradient-to-r from-primary/10 via-primary/5 to-secondary/10 py-20">
          <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
          <div className="relative container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                {t.title}
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                {t.subtitle}
              </p>
              
              {/* Search Bar */}
              <div className="relative max-w-2xl mx-auto mb-8">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <Input
                  type="text"
                  placeholder={t.searchPlaceholder}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-12 pr-4 py-3 text-lg border-2 border-gray-200 focus:border-primary/50 rounded-xl"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="container mx-auto px-4 py-16">
          {/* Featured Resources */}
          {featuredResources.length > 0 && (
            <div className="mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center">
                <FileText className="w-8 h-8 mr-3 text-primary" />
                {t.featured}
              </h2>
              
              <div className="grid gap-8">
                {featuredResources.map((resource) => (
                  <Card key={resource.id} className={`group relative overflow-hidden transition-all duration-300 hover:shadow-xl border-0 shadow-lg bg-white rounded-2xl ${isRTL ? 'text-right' : ''}`}>
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <CardContent className="relative p-8">
                      <div className={`flex items-start gap-6 ${isRTL ? 'flex-row-reverse' : ''}`}>
                        {/* PDF Icon */}
                        <div className="flex-shrink-0">
                          <div className="w-16 h-20 bg-gradient-to-br from-red-500 to-red-600 rounded-lg flex items-center justify-center shadow-lg">
                            <FileText className="w-8 h-8 text-white" />
                          </div>
                        </div>
                        
                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <div className={`flex items-center gap-4 mb-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                            <Badge variant="outline" className="text-primary border-primary/30 bg-primary/10">
                              {resource.category}
                            </Badge>
                            <div className={`flex items-center text-sm text-gray-500 gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                              <div className={`flex items-center gap-1 ${isRTL ? 'flex-row-reverse' : ''}`}>
                                <Calendar className="w-4 h-4" />
                                <span>{new Date(resource.publishDate).toLocaleDateString(language === 'ar' ? 'ar-SA' : 'en-US')}</span>
                              </div>
                              <div className={`flex items-center gap-1 ${isRTL ? 'flex-row-reverse' : ''}`}>
                                <Eye className="w-4 h-4" />
                                <span>{resource.downloadCount} {t.stats.downloads}</span>
                              </div>
                            </div>
                          </div>
                          
                          <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors">
                            {resource.title}
                          </h3>
                          
                          <p className="text-gray-600 leading-relaxed mb-4">
                            {resource.description}
                          </p>
                          
                          {/* Stats */}
                          <div className={`flex items-center gap-6 mb-6 text-sm text-gray-500 ${isRTL ? 'flex-row-reverse' : ''}`}>
                            <span>{resource.pages} {t.stats.pages}</span>
                            <span>{t.stats.fileSize}: {resource.fileSize}</span>
                          </div>
                          
                          {/* Tags */}
                          <div className={`flex flex-wrap gap-2 mb-6 ${isRTL ? 'flex-row-reverse' : ''}`}>
                            {resource.tags.map((tag, index) => (
                              <Badge key={index} variant="secondary" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                          
                          {/* Action Button */}
                          <Button 
                            onClick={() => handleDownload(resource)}
                            className={`group/btn bg-primary hover:bg-primary/90 text-white transition-all duration-300 ${isRTL ? 'flex-row-reverse' : ''}`}
                          >
                            <Download className={`w-4 h-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                            <span>{t.openBtn}</span>
                            <ArrowRight className={`w-4 h-4 transition-transform group-hover/btn:translate-x-1 ${isRTL ? 'rotate-180 mr-2' : 'ml-2'}`} />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* All Resources */}
          {regularResources.length > 0 && (
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">
                {t.allResources}
              </h2>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {regularResources.map((resource) => (
                  <Card key={resource.id} className={`group hover:shadow-xl transition-all duration-300 border-0 shadow-lg h-full ${isRTL ? 'text-right' : ''}`}>
                    <CardHeader className="pb-4">
                      <div className={`flex items-center gap-3 mb-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                        <div className="w-12 h-15 bg-gradient-to-br from-red-500 to-red-600 rounded-lg flex items-center justify-center">
                          <FileText className="w-6 h-6 text-white" />
                        </div>
                        <Badge variant="outline" className="text-secondary border-secondary/30">
                          {resource.category}
                        </Badge>
                      </div>
                      
                      <CardTitle className="text-lg group-hover:text-primary transition-colors line-clamp-2">
                        {resource.title}
                      </CardTitle>
                    </CardHeader>
                    
                    <CardContent className="pt-0 flex flex-col flex-grow">
                      <CardDescription className="text-gray-600 mb-4 flex-grow line-clamp-3">
                        {resource.description}
                      </CardDescription>
                      
                      {/* Stats */}
                      <div className={`flex items-center gap-4 text-sm text-gray-500 mb-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                        <span>{resource.pages} {t.stats.pages}</span>
                        <span>{resource.fileSize}</span>
                        <div className={`flex items-center gap-1 ${isRTL ? 'flex-row-reverse' : ''}`}>
                          <Eye className="w-3 h-3" />
                          <span>{resource.downloadCount}</span>
                        </div>
                      </div>
                      
                      {/* Tags */}
                      <div className={`flex flex-wrap gap-1 mb-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                        {resource.tags.slice(0, 3).map((tag, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                        {resource.tags.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{resource.tags.length - 3}
                          </Badge>
                        )}
                      </div>
                      
                      {/* Download Button */}
                      <Button 
                        variant="outline" 
                        className={`w-full group/btn border-primary text-primary hover:bg-primary hover:text-white transition-all duration-300 ${isRTL ? 'flex-row-reverse' : ''}`}
                        onClick={() => handleDownload(resource)}
                      >
                        <Download className={`w-4 h-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                        <span>{t.downloadBtn}</span>
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}
          
          {filteredResources.length === 0 && (
            <div className="text-center py-16">
              <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">
                {language === 'ar' ? 'لا توجد نتائج' : 'No results found'}
              </h3>
              <p className="text-gray-500">
                {language === 'ar' ? 'حاول البحث بكلمات مختلفة' : 'Try searching with different keywords'}
              </p>
            </div>
          )}
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-primary to-secondary py-20">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              {language === 'ar' ? 'بحاجة لمساعدة إضافية؟' : 'Need Additional Help?'}
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              {language === 'ar' 
                ? 'تواصل مع خبراء أودو لدينا للحصول على استشارة مجانية حول تنفيذ أودو لعملك'
                : 'Contact our Odoo experts for a free consultation on implementing Odoo for your business'
              }
            </p>
            <Button size="lg" variant="secondary" className="text-lg px-8 py-4">
              {language === 'ar' ? 'احجز استشارة مجانية' : 'Book Free Consultation'}
              <ArrowRight className={`w-5 h-5 ${isRTL ? 'rotate-180 mr-2' : 'ml-2'}`} />
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}