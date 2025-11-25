import { useState } from "react";
import { SEO } from "@/components/shared/SEO";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/contexts/LanguageContext";
import { useHreflang } from "@/hooks/useHreflang";
import { 
  Link 
} from "wouter";
import { 
  ArrowLeft, 
  Calendar, 
  Clock, 
  Share2, 
  Mail, 
  Linkedin, 
  Twitter,
  Copy,
  X,
  Check,
  Phone,
  Box,
  BarChart3,
  DollarSign,
  Zap,
  Users,
  FileText,
  Shield,
  TrendingUp,
  Layers
} from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

export default function OdooERPSystemBlogPost() {
  const { language } = useLanguage();
  const hreflangLinks = useHreflang();
  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const blogTitle = "What is the Odoo ERP System? How Saudi Businesses Gain a Competitive Edge";
  
  const handleCopyLink = () => {
    navigator.clipboard.writeText(currentUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };
  
  const shareViaEmail = () => {
    window.location.href = `mailto:?subject=${encodeURIComponent(blogTitle)}&body=${encodeURIComponent(`Check out this article: ${currentUrl}`)}`;
  };
  
  const shareViaTwitter = () => {
    window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(currentUrl)}&text=${encodeURIComponent(blogTitle)}`, '_blank');
  };
  
  const shareViaLinkedIn = () => {
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(currentUrl)}`, '_blank');
  };
  
  const shareViaWhatsApp = () => {
    window.open(`https://wa.me/966536263303?text=${encodeURIComponent(`${blogTitle}: ${currentUrl}`)}`, '_blank');
  };
  
  const handleCall = () => {
    window.open('tel:+966536326303', '_self');
  };
  
  return (
    <>
      <SEO
        title={language === 'ar' 
          ? "نظام أودو ERP في السعودية – الفوائد والميزات"
          : "Odoo ERP System in Saudi Arabia – Benefits & Features"
        }
        description={language === 'ar'
          ? "استكشف كيف يساعد نظام أودو ERP الشركات السعودية على تحقيق الكفاءة وتقليل التكاليف والامتثال لـ ZATCA. تعرف على الوحدات وحالات الاستخدام والتوطين."
          : "Explore how Odoo ERP helps Saudi companies gain efficiency, reduce costs, and comply with ZATCA. Learn modules, use cases, and localization."
        }
        keywords={language === 'ar'
          ? [
              "نظام أودو ERP",
              "نظام إدارة الموارد المؤسسية",
              "أودو السعودية",
              "تخطيط موارد المؤسسات",
              "حلول ERP للشركات السعودية",
              "امتثال ZATCA أودو",
              "نظام إدارة متكامل",
              "وحدات أودو",
              "أودو Localization",
              "ERP مرن وفعال"
            ]
          : [
              "Odoo ERP System",
              "Enterprise Resource Planning",
              "Odoo Saudi Arabia",
              "ERP Solution",
              "ERP for Saudi businesses",
              "ZATCA compliance Odoo",
              "Integrated Management System",
              "Odoo Modules",
              "Odoo Localization",
              "Flexible ERP",
              "Modular ERP System",
              "Cost-effective ERP",
              "Odoo Benefits"
            ]
        }
        ogType="article"
        alternateLanguages={hreflangLinks.map(link => ({ hrefLang: link.lang, href: link.url }))}
      />
      <main className="pb-8">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-b from-primary/5 to-transparent py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <Link href="/blog">
                <Button variant="secondary" className="mb-4 rounded-full" size="sm">
                  <ArrowLeft className={`h-4 w-4 ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} /> 
                  {language === 'ar' ? 'العودة إلى المدونة' : 'Back to Blog'}
                </Button>
              </Link>
            </div>
          </div>
        </section>
        
        {/* Blog Header */}
        <section className="py-8 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <div className={`flex flex-wrap items-center gap-3 mb-3 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                <span className="inline-block bg-primary/10 text-primary text-sm px-3 py-1 rounded-full font-black">
                  {language === 'ar' ? 'نظام ERP' : 'ERP System'}
                </span>
                <div className={`flex items-center text-gray-500 text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Calendar className={`h-4 w-4 ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                  <span>{language === 'ar' ? '25 نوفمبر 2025' : 'November 25, 2025'}</span>
                </div>
                <div className={`flex items-center text-gray-500 text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Clock className={`h-4 w-4 ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                  <span>{language === 'ar' ? '10 دقائق قراءة' : '10 min read'}</span>
                </div>
                <div className={`flex items-center ${language === 'ar' ? 'mr-auto' : 'ml-auto'}`}>
                  <Popover open={shareOpen} onOpenChange={setShareOpen}>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className="rounded-full" size="sm">
                        <Share2 className={`h-4 w-4 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} /> 
                        {language === 'ar' ? 'مشاركة' : 'Share'}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-2" side="bottom" align="end">
                      <div className="grid gap-2">
                        <div className="flex items-center justify-between p-2">
                          <h4 className="font-semibold text-sm">
                            {language === 'ar' ? 'مشاركة هذا المقال' : 'Share this article'}
                          </h4>
                          <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => setShareOpen(false)}>
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                        <div className="flex gap-2 p-2">
                          <Button onClick={shareViaTwitter} variant="outline" size="icon" className="h-8 w-8 rounded-full bg-[#1DA1F2] hover:bg-[#1DA1F2]/90 text-white">
                            <Twitter className="h-4 w-4" />
                          </Button>
                          <Button onClick={shareViaLinkedIn} variant="outline" size="icon" className="h-8 w-8 rounded-full bg-[#0A66C2] hover:bg-[#0A66C2]/90 text-white">
                            <Linkedin className="h-4 w-4" />
                          </Button>
                          <Button onClick={shareViaEmail} variant="outline" size="icon" className="h-8 w-8 rounded-full bg-gray-700 hover:bg-gray-700/90 text-white">
                            <Mail className="h-4 w-4" />
                          </Button>
                          <Button onClick={shareViaWhatsApp} variant="outline" size="icon" className="h-8 w-8 rounded-full bg-[#25D366] hover:bg-[#25D366]/90 text-white">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488z"/>
                            </svg>
                          </Button>
                          <Button onClick={handleCopyLink} variant="outline" size="icon" className="h-8 w-8 rounded-full">
                            {copied ? <Check className="h-4 w-4 text-green-600" /> : <Copy className="h-4 w-4" />}
                          </Button>
                        </div>
                      </div>
                    </PopoverContent>
                  </Popover>
                </div>
              </div>
              
              <h1 className={`text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 mb-4 leading-tight ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' 
                  ? 'ما هو نظام أودو ERP؟ كيف تحصل الشركات السعودية على أفضلية تنافسية'
                  : 'What is the Odoo ERP System? How Saudi Businesses Gain a Competitive Edge'
                }
              </h1>
              
              <p className={`text-lg md:text-xl text-gray-600 mb-8 leading-relaxed ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? 'استكشف كيف يمكن لنظام أودو ERP المرن والفعال من حيث التكلفة أن يحول عمليات عملك، ويقلل التكاليف، ويضمن الامتثال المحلي. دليل شامل لأنظمة إدارة الموارد المؤسسية في المملكة العربية السعودية.'
                  : 'Discover how Odoo ERP, a flexible and cost-effective system, can transform your business operations, reduce costs, and ensure local compliance. A comprehensive guide to enterprise resource planning in Saudi Arabia.'
                }
              </p>
            </div>
          </div>
        </section>

        {/* Article Content */}
        <section className="py-12 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              
              {/* Introduction */}
              <div className={`prose prose-lg max-w-none ${language === 'ar' ? 'text-right' : ''} mb-12`}>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  {language === 'ar' ? 'مقدمة عن نظام أودو ERP' : 'Introduction to Odoo ERP System'}
                </h2>
                
                <p className="text-lg leading-relaxed text-gray-700 mb-6">
                  {language === 'ar'
                    ? 'نظام أودو ERP هو منصة إدارة موارد مؤسسية متكاملة وسهلة الاستخدام وفعالة من حيث التكلفة. تم تصميمه ليناسب احتياجات الشركات من جميع الأحجام، من الشركات الناشئة إلى المؤسسات الكبرى. بفضل بنيته المعمارية المرنة والعديد من الوحدات القابلة للتخصيص، يوفر أودو حلاً متكاملاً يغطي جميع جوانب عمليات عملك.'
                    : 'Odoo ERP is an integrated, user-friendly, and cost-effective enterprise resource planning platform. Designed to suit businesses of all sizes, from startups to large enterprises, Odoo offers a unified solution covering all aspects of your business operations thanks to its flexible architecture and numerous customizable modules.'
                  }
                </p>

                <p className="text-lg leading-relaxed text-gray-700">
                  {language === 'ar'
                    ? 'في السعودية، تواجه الشركات متطلبات فريدة من حيث الامتثال المحلي (ZATCA، ضريبة القيمة المضافة) وتوطين النظام. نظام أودو يأتي مع دعم كامل لهذه المتطلبات، مما يجعله الاختيار الأمثل للشركات السعودية التي تسعى إلى تحديث عملياتها وتحقيق أفضلية تنافسية.'
                    : 'In Saudi Arabia, businesses face unique compliance requirements (ZATCA, VAT) and localization needs. Odoo comes with full support for these requirements, making it the ideal choice for Saudi companies seeking to modernize operations and gain a competitive edge.'
                  }
                </p>
              </div>

              {/* Key Benefits */}
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  {language === 'ar' ? 'فوائد نظام أودو ERP للشركات السعودية' : 'Key Benefits of Odoo ERP for Saudi Businesses'}
                </h2>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <DollarSign className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                        <div>
                          <h3 className={`font-bold text-gray-900 mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                            {language === 'ar' ? 'توفير التكاليف' : 'Cost Savings'}
                          </h3>
                          <p className={`text-gray-600 ${language === 'ar' ? 'text-right' : ''}`}>
                            {language === 'ar'
                              ? 'يقلل الرسوم الترخيصية بما يصل إلى 90% مقارنة بأنظمة ERP التقليدية مثل SAP و Oracle.'
                              : 'Reduces licensing fees by up to 90% compared to traditional ERP systems like SAP and Oracle.'
                            }
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <TrendingUp className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                        <div>
                          <h3 className={`font-bold text-gray-900 mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                            {language === 'ar' ? 'التنفيذ السريع' : 'Rapid Deployment'}
                          </h3>
                          <p className={`text-gray-600 ${language === 'ar' ? 'text-right' : ''}`}>
                            {language === 'ar'
                              ? 'يمكن تنفيذ النظام في غضون أسابيع بدلاً من أشهر، مما يسمح ببدء العمل بسرعة.'
                              : 'Deploy the system within weeks instead of months, allowing for rapid business transformation.'
                            }
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <Shield className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                        <div>
                          <h3 className={`font-bold text-gray-900 mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                            {language === 'ar' ? 'الامتثال المحلي' : 'Local Compliance'}
                          </h3>
                          <p className={`text-gray-600 ${language === 'ar' ? 'text-right' : ''}`}>
                            {language === 'ar'
                              ? 'دعم كامل لمتطلبات ZATCA، ضريبة القيمة المضافة، والمتطلبات المحلية الأخرى في السعودية.'
                              : 'Full support for ZATCA, VAT, and other local compliance requirements in Saudi Arabia.'
                            }
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <Layers className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                        <div>
                          <h3 className={`font-bold text-gray-900 mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                            {language === 'ar' ? 'البنية المعمارية المرنة' : 'Flexible Architecture'}
                          </h3>
                          <p className={`text-gray-600 ${language === 'ar' ? 'text-right' : ''}`}>
                            {language === 'ar'
                              ? 'نموذج معياري يتيح للشركات البدء بالوحدات الأساسية والتوسع حسب الحاجة.'
                              : 'Modular design allows businesses to start with core modules and expand as needed.'
                            }
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <Zap className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                        <div>
                          <h3 className={`font-bold text-gray-900 mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                            {language === 'ar' ? 'كفاءة العمليات' : 'Process Efficiency'}
                          </h3>
                          <p className={`text-gray-600 ${language === 'ar' ? 'text-right' : ''}`}>
                            {language === 'ar'
                              ? 'أتمتة العمليات وتبسيط سير العمل يزيد الإنتاجية بنسبة كبيرة.'
                              : 'Process automation and workflow simplification increase productivity significantly.'
                            }
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <BarChart3 className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                        <div>
                          <h3 className={`font-bold text-gray-900 mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                            {language === 'ar' ? 'التحليلات والرؤى' : 'Analytics & Insights'}
                          </h3>
                          <p className={`text-gray-600 ${language === 'ar' ? 'text-right' : ''}`}>
                            {language === 'ar'
                              ? 'لوحات معلومات قوية توفر رؤى فورية حول جميع جوانب عملك.'
                              : 'Powerful dashboards provide real-time insights into all aspects of your business.'
                            }
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Core Modules */}
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  {language === 'ar' ? 'وحدات أودو الأساسية' : 'Core Odoo Modules'}
                </h2>
                
                <div className="grid md:grid-cols-3 gap-4">
                  {[
                    { name: language === 'ar' ? 'المبيعات' : 'Sales', desc: language === 'ar' ? 'إدارة الفرص والعروض والفواتير' : 'Manage quotations and sales orders' },
                    { name: language === 'ar' ? 'المشتريات' : 'Purchase', desc: language === 'ar' ? 'إدارة المشتريات والموردين' : 'Manage purchasing and suppliers' },
                    { name: language === 'ar' ? 'المخزون' : 'Inventory', desc: language === 'ar' ? 'تتبع المخزون والمستودعات' : 'Track inventory and warehouses' },
                    { name: language === 'ar' ? 'المحاسبة' : 'Accounting', desc: language === 'ar' ? 'إدارة الفواتير والتقارير المالية' : 'Manage invoicing and financial reports' },
                    { name: language === 'ar' ? 'الموارد البشرية' : 'HR', desc: language === 'ar' ? 'إدارة الموظفين والرواتب' : 'Manage employees and payroll' },
                    { name: language === 'ar' ? 'المشاريع' : 'Projects', desc: language === 'ar' ? 'تخطيط وتتبع المشاريع' : 'Plan and track projects' },
                    { name: language === 'ar' ? 'التصنيع' : 'Manufacturing', desc: language === 'ar' ? 'إدارة الإنتاج والمواد الخام' : 'Manage production operations' },
                    { name: language === 'ar' ? 'CRM' : 'CRM', desc: language === 'ar' ? 'إدارة العملاء والعملاء المحتملين' : 'Manage customers and leads' },
                    { name: language === 'ar' ? 'التقارير' : 'Reports', desc: language === 'ar' ? 'تحليلات متقدمة وتقارير' : 'Advanced analytics and reports' },
                  ].map((module, idx) => (
                    <Card key={idx}>
                      <CardContent className="p-4">
                        <Box className="h-6 w-6 text-primary mb-2" />
                        <h4 className={`font-bold text-gray-900 mb-1 ${language === 'ar' ? 'text-right' : ''}`}>{module.name}</h4>
                        <p className={`text-sm text-gray-600 ${language === 'ar' ? 'text-right' : ''}`}>{module.desc}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Infographic Placeholders */}
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  {language === 'ar' ? 'المزايا التنافسية' : 'Competitive Advantages'}
                </h2>
                
                <Card className="mb-6 bg-gradient-to-br from-primary/5 to-transparent border-primary/20">
                  <CardContent className="p-8">
                    <h3 className={`text-xl font-bold text-gray-900 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'البنية المعمارية المرنة لأودو' : 'Odoo Modular Architecture'}
                    </h3>
                    <p className={`text-gray-700 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? 'تصور جميع وحدات أودو مع دعم التوطين الكامل للمملكة العربية السعودية. تم تصميم كل وحدة للعمل بسلاسة مع الآخرين، مما يوفر حلاً متكاملاً حقيقياً.'
                        : 'Visualize all Odoo modules with full KSA localization support. Each module is designed to work seamlessly with others, providing a truly integrated solution.'
                      }
                    </p>
                    <div className="bg-white/50 rounded-lg p-6 text-center text-gray-500 min-h-[200px] flex items-center justify-center">
                      <div>
                        <Layers className="h-12 w-12 mx-auto mb-4 opacity-50" />
                        <p>{language === 'ar' ? 'رسم توضيحي للبنية المعمارية المرنة' : 'Modular Architecture Visualization'}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-primary/5 to-transparent border-primary/20">
                  <CardContent className="p-8">
                    <h3 className={`text-xl font-bold text-gray-900 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'رادار الأفضلية التنافسية' : 'Competitive Edge Radar'}
                    </h3>
                    <p className={`text-gray-700 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? 'مقارنة شاملة بين أودو والأنظمة ERP التقليدية من حيث التكلفة والوقت والامتثال والمرونة. يوضح هذا الرسم البياني لماذا تختار المزيد من الشركات السعودية أودو كحل ERP موثوق.'
                        : 'Comprehensive comparison between Odoo and traditional ERP systems in cost, time, and compliance. This radar chart shows why more Saudi companies are choosing Odoo as their trusted ERP solution.'
                      }
                    </p>
                    <div className="grid grid-cols-2 gap-4 mt-4">
                      <div className="bg-white/50 rounded-lg p-4 text-center">
                        <DollarSign className="h-8 w-8 text-primary mx-auto mb-2" />
                        <p className="text-sm font-semibold">{language === 'ar' ? 'التكلفة' : 'Cost'}</p>
                        <p className="text-xs text-gray-600">{language === 'ar' ? 'توفير ٩٠٪' : '90% savings'}</p>
                      </div>
                      <div className="bg-white/50 rounded-lg p-4 text-center">
                        <Clock className="h-8 w-8 text-primary mx-auto mb-2" />
                        <p className="text-sm font-semibold">{language === 'ar' ? 'الوقت' : 'Time'}</p>
                        <p className="text-xs text-gray-600">{language === 'ar' ? 'أسابيع بدلاً من أشهر' : 'Weeks, not months'}</p>
                      </div>
                      <div className="bg-white/50 rounded-lg p-4 text-center">
                        <Shield className="h-8 w-8 text-primary mx-auto mb-2" />
                        <p className="text-sm font-semibold">{language === 'ar' ? 'الامتثال' : 'Compliance'}</p>
                        <p className="text-xs text-gray-600">{language === 'ar' ? 'ZATCA جاهز' : 'ZATCA ready'}</p>
                      </div>
                      <div className="bg-white/50 rounded-lg p-4 text-center">
                        <Zap className="h-8 w-8 text-primary mx-auto mb-2" />
                        <p className="text-sm font-semibold">{language === 'ar' ? 'المرونة' : 'Flexibility'}</p>
                        <p className="text-xs text-gray-600">{language === 'ar' ? 'قابل للتخصيص بالكامل' : 'Fully customizable'}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Use Cases */}
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  {language === 'ar' ? 'حالات الاستخدام الواقعية' : 'Real-World Use Cases'}
                </h2>
                
                <div className="space-y-4">
                  <Card>
                    <CardContent className="p-6">
                      <h3 className={`font-bold text-gray-900 mb-2 text-lg ${language === 'ar' ? 'text-right' : ''}`}>
                        {language === 'ar' ? 'شركات التصنيع' : 'Manufacturing Companies'}
                      </h3>
                      <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                        {language === 'ar'
                          ? 'إدارة الإنتاج بكفاءة من التخطيط إلى التسليم، مع تتبع شامل للمواد والتكاليف والجودة.'
                          : 'Efficiently manage production from planning to delivery with comprehensive material, cost, and quality tracking.'
                        }
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <h3 className={`font-bold text-gray-900 mb-2 text-lg ${language === 'ar' ? 'text-right' : ''}`}>
                        {language === 'ar' ? 'الشركات التجارية' : 'Trading Companies'}
                      </h3>
                      <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                        {language === 'ar'
                          ? 'إدارة المخزون والمبيعات والعملاء بسهولة مع تقارير مفصلة للمبيعات والأرباح.'
                          : 'Easily manage inventory, sales, and customers with detailed sales and profitability reports.'
                        }
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <h3 className={`font-bold text-gray-900 mb-2 text-lg ${language === 'ar' ? 'text-right' : ''}`}>
                        {language === 'ar' ? 'الشركات الخدمية' : 'Service Companies'}
                      </h3>
                      <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                        {language === 'ar'
                          ? 'تتبع المشاريع والموارد البشرية والتكاليف، مع إدارة فعالة للفواتير والدفع.'
                          : 'Track projects, human resources, and costs with efficient billing and payment management.'
                        }
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* CTA Section */}
              <div className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-lg p-8 text-center mb-12">
                <h2 className={`text-2xl font-bold text-gray-900 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'هل أنت مستعد لتحويل عملك؟' : 'Ready to Transform Your Business?'}
                </h2>
                <p className={`text-lg text-gray-700 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'اتصل بنا اليوم للحصول على استشارة مجانية وتعرف على كيف يمكن لأودو ERP أن يساعد عملك في تحقيق أهدافه.'
                    : 'Contact us today for a free consultation and discover how Odoo ERP can help your business achieve its goals.'
                  }
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button onClick={handleCall} className="bg-primary hover:bg-primary/90 text-white font-semibold px-6 py-3 rounded-lg">
                    <Phone className={`h-4 w-4 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    {language === 'ar' ? 'احجز استشارة مجانية' : 'Book Free Consultation'}
                  </Button>
                  <Link href="/contact">
                    <Button variant="outline" className="font-semibold px-6 py-3 rounded-lg">
                      {language === 'ar' ? 'تواصل معنا' : 'Contact Us'}
                    </Button>
                  </Link>
                </div>
              </div>

              {/* Conclusion */}
              <div className={`prose prose-lg max-w-none ${language === 'ar' ? 'text-right' : ''}`}>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  {language === 'ar' ? 'الخلاصة' : 'Conclusion'}
                </h2>
                
                <p className="text-lg leading-relaxed text-gray-700">
                  {language === 'ar'
                    ? 'نظام أودو ERP ليس مجرد برنامج إدارة آخر. إنه حل متكامل مصمم خصيصاً لتلبية احتياجات الشركات السعودية المعاصرة. بفضل المرونة والكفاءة من حيث التكلفة والامتثال المحلي الكامل، أودو يوفر الأفضلية التنافسية التي تبحث عنها شركتك.'
                    : 'Odoo ERP is not just another management system. It is a comprehensive solution specifically designed to meet the needs of modern Saudi businesses. With its flexibility, cost-efficiency, and complete local compliance support, Odoo provides the competitive edge your business is looking for.'
                  }
                </p>

                <p className="text-lg leading-relaxed text-gray-700 mt-4">
                  {language === 'ar'
                    ? 'لا تؤجل التحول الرقمي. ابدأ رحلتك مع أودو ERP اليوم واشعر بالفرق في إنتاجيتك وأرباحك.'
                    : 'Don\'t delay digital transformation. Start your Odoo ERP journey today and feel the difference in your productivity and profitability.'
                  }
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
