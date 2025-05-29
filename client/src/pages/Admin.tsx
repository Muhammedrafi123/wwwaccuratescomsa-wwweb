import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SEO } from "@/components/shared/SEO";
import { Settings, Save, Eye, Plus, Link, Trash2, Code, LogOut } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import Login from "@/components/auth/Login";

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
  const { isAuthenticated, login, logout } = useAuth();

  if (!isAuthenticated) {
    return <Login onLoginSuccess={login} />;
  }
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
    { path: "/odoo-implementation-in-dammam", title: "Odoo Implementation in Dammam", seoTitle: "Odoo ERP Implementation in Dammam | Logistics & Trading Hub", seoDescription: "Comprehensive Odoo ERP implementation for Dammam's logistics and trading businesses.", keywords: "Odoo implementation Dammam, logistics hub" },
    
    // Arabic Pages
    { path: "/ar", title: "الصفحة الرئيسية", seoTitle: "حلول أودو السعودية | أنظمة الإدارة الدقيقة", seoDescription: "شريك أودو الفضي الرائد في السعودية لتطبيق وتخصيص أنظمة تخطيط موارد المؤسسات", keywords: "أودو السعودية، تطبيق ERP" },
    { path: "/ar/about", title: "من نحن", seoTitle: "حول أنظمة الإدارة الدقيقة | شريك أودو الفضي المعتمد", seoDescription: "تعرف على أنظمة الإدارة الدقيقة، شريكك الموثوق لأودو الفضي في السعودية", keywords: "حول الشركة، شريك أودو" },
    { path: "/ar/contact", title: "اتصل بنا", seoTitle: "اتصل بأنظمة الإدارة الدقيقة | حلول أودو السعودية", seoDescription: "تواصل مع خبراء أودو في السعودية للاستشارة وخدمات التطبيق", keywords: "اتصال شريك أودو، السعودية" },
    { path: "/ar/blog", title: "المدونة", seoTitle: "مدونة أودو | رؤى وأفضل الممارسات", seoDescription: "أحدث الرؤى والنصائح وأفضل الممارسات لتطبيق أودو وإدارة الأعمال", keywords: "مدونة أودو، رؤى ERP" },
    { path: "/ar/clients", title: "العملاء", seoTitle: "عملاؤنا | تطبيقات أودو الناجحة", seoDescription: "اكتشف تطبيقات أودو الناجحة عبر مختلف الصناعات في السعودية", keywords: "عملاء أودو، قصص نجاح" },
    { path: "/ar/locations", title: "المواقع", seoTitle: "خدمات أودو حسب الموقع | التغطية السعودية", seoDescription: "خدمات أودو عبر المدن الرئيسية في السعودية بما في ذلك الرياض والدمام وجدة", keywords: "مدن أودو السعودية، المواقع" },
    
    // Arabic Services Pages
    { path: "/ar/services", title: "الخدمات", seoTitle: "خدمات أودو | التطبيق والتخصيص", seoDescription: "خدمات أودو الشاملة بما في ذلك التطبيق والتخصيص والهجرة والتدريب", keywords: "خدمات أودو، تطبيق ERP" },
    { path: "/ar/services/odoo-consultation", title: "استشارات أودو", seoTitle: "خدمات استشارات أودو | الاستشارة المتخصصة", seoDescription: "خدمات استشارات أودو المهنية لتحليل احتياجات عملك وتخطيط التطبيق", keywords: "استشارات أودو، استشارة ERP" },
    { path: "/ar/services/odoo-gap-analysis", title: "تحليل الفجوات أودو", seoTitle: "خدمات تحليل الفجوات أودو | مراجعة العمليات التجارية", seoDescription: "تحليل شامل للفجوات لتحديد الاختلافات بين العمليات الحالية وقدرات أودو", keywords: "تحليل فجوات أودو، مراجعة العمليات" },
    { path: "/ar/services/odoo-customization", title: "تخصيص أودو", seoTitle: "خدمات تخصيص أودو | حلول مخصصة", seoDescription: "تطوير وتكوين أودو المخصص لتلبية متطلبات عملك المحددة", keywords: "تخصيص أودو، تطوير ERP" },
    { path: "/ar/services/odoo-implementation", title: "تطبيق أودو", seoTitle: "خدمات تطبيق أودو | الإعداد الكامل", seoDescription: "خدمات تطبيق أودو الشاملة من التخطيط إلى التشغيل وما بعده", keywords: "تطبيق أودو، إعداد ERP" },
    { path: "/ar/services/odoo-migration", title: "ترحيل أودو", seoTitle: "خدمات ترحيل البيانات أودو | النقل السلس", seoDescription: "خدمات ترحيل البيانات المهنية لنقل بياناتك الحالية إلى أودو", keywords: "ترحيل أودو، نقل البيانات" },
    { path: "/ar/services/odoo-training-support", title: "التدريب والدعم أودو", seoTitle: "خدمات التدريب والدعم أودو | تعليم المستخدمين", seoDescription: "التدريب الشامل وخدمات الدعم المستمرة لمستخدمي أودو", keywords: "تدريب أودو، دعم المستخدمين" },
    { path: "/ar/services/odoo-integration", title: "تكامل أودو", seoTitle: "خدمات تكامل أودو | الاتصالات الخارجية", seoDescription: "التكامل السلس لأودو مع تطبيقات الطرف الثالث والأنظمة الحالية", keywords: "تكامل أودو، ربط الأنظمة" },
    { path: "/ar/services/aramco-ariba-integration", title: "تكامل أرامكو أريبا", seoTitle: "تكامل أرامكو أريبا | ربط أودو بـ SAP أريبا", seoDescription: "خدمات التكامل المتخصصة لربط أودو بمنصة أرامكو SAP أريبا للمشتريات", keywords: "أرامكو أريبا، تكامل SAP" },
    { path: "/ar/services/zatca-e-invoicing", title: "الفوترة الإلكترونية هيئة الزكاة", seoTitle: "الامتثال للفوترة الإلكترونية هيئة الزكاة | الفوترة الإلكترونية السعودية", seoDescription: "حلول الامتثال الكاملة للفوترة الإلكترونية لهيئة الزكاة للشركات السعودية باستخدام أودو", keywords: "امتثال هيئة الزكاة، الفوترة الإلكترونية السعودية" },
    
    // Arabic Solutions Pages
    { path: "/ar/solutions", title: "الحلول", seoTitle: "حلول أودو | التطبيقات المتخصصة", seoDescription: "حلول أودو المتخصصة لمختلف الصناعات بما في ذلك التصنيع والمالية وغيرها", keywords: "حلول أودو، ERP الصناعي" },
    { path: "/ar/solutions/manufacturing", title: "حلول التصنيع", seoTitle: "أودو التصنيع | إدارة الإنتاج", seoDescription: "تبسيط عمليات التصنيع باستخدام مجموعة إدارة الإنتاج الشاملة من أودو", keywords: "أودو التصنيع، ERP الإنتاج" },
    { path: "/ar/solutions/finance-management", title: "إدارة المالية", seoTitle: "الإدارة المالية أودو | المحاسبة والمالية", seoDescription: "حل الإدارة المالية الكامل مع قدرات المحاسبة والفوترة والتقارير", keywords: "أودو المالية، ERP المحاسبة" },
    { path: "/ar/solutions/hrms", title: "إدارة الموارد البشرية", seoTitle: "أودو الموارد البشرية | نظام إدارة الموارد البشرية", seoDescription: "حل شامل لإدارة الموارد البشرية مع سجلات الموظفين والرواتب وتتبع الأداء", keywords: "أودو الموارد البشرية، إدارة HR" },
    { path: "/ar/solutions/fleet-management", title: "إدارة الأسطول", seoTitle: "أودو إدارة الأسطول | تتبع المركبات والأصول", seoDescription: "حل إدارة الأسطول الفعال لتتبع المركبات والصيانة وسجلات السائقين", keywords: "أودو الأسطول، إدارة المركبات" },
    { path: "/ar/solutions/plm", title: "إدارة دورة حياة المنتج", seoTitle: "أودو PLM | إدارة دورة حياة المنتج", seoDescription: "حل إدارة دورة حياة المنتج للتصميم والتطوير وعمليات الإنتاج", keywords: "أودو PLM، إدارة المنتجات" },
    { path: "/ar/solutions/equipment-rental", title: "تأجير المعدات", seoTitle: "أودو تأجير المعدات | إدارة تأجير الأصول", seoDescription: "نظام إدارة تأجير المعدات الكامل لتتبع الأصول والحجوزات والصيانة", keywords: "أودو التأجير، إدارة المعدات" },
    
    // Arabic Location Pages
    { path: "/ar/odoo-riyadh", title: "أودو في الرياض", seoTitle: "حلول أودو في الرياض | حلول أعمال العاصمة", seoDescription: "مزود حلول أودو الرائد في الرياض، يساعد الشركات على تحسين العمليات", keywords: "أودو الرياض، ERP العاصمة" },
    { path: "/ar/odoo-nairyah", title: "خدمات أودو في عرعر", seoTitle: "خدمات أودو في عرعر | حلول الحدود الشمالية", seoDescription: "خدمات أودو المتخصصة لشركات الطاقة والتعدين في عرعر", keywords: "أودو عرعر، الحدود الشمالية" },
    { path: "/ar/odoo-khobar", title: "استشارات أودو في الخبر", seoTitle: "استشارات أودو في الخبر | المنطقة الشرقية", seoDescription: "استشارات أودو المتخصصة لشركات النفط والغاز والتصنيع في الخبر", keywords: "أودو الخبر، المنطقة الشرقية" },
    { path: "/ar/odoo-dammam", title: "خدمات أودو في الدمام", seoTitle: "خدمات أودو في الدمام | حلول المنطقة الشرقية", seoDescription: "خدمات أودو المتخصصة للخدمات اللوجستية والتصنيع والتجارة في الدمام", keywords: "أودو الدمام، المنطقة الشرقية" },
    { path: "/ar/odoo-consultation-in-jubail", title: "استشارات أودو في الجبيل", seoTitle: "خدمات استشارات أودو في الجبيل | الحلول الصناعية", seoDescription: "استشارات أودو المتخصصة للقطاع الصناعي في الجبيل. حلول متخصصة لشركات البتروكيماويات", keywords: "أودو الجبيل، ERP الصناعي" },
    { path: "/ar/odoo-jeddah", title: "خدمات أودو في جدة", seoTitle: "خدمات أودو في جدة | حلول البوابة التجارية", seoDescription: "خدمات أودو الشاملة لقطاعات التجارة والتجزئة والضيافة في جدة", keywords: "أودو جدة، البوابة التجارية" },
    { path: "/ar/odoo-ras-tanura", title: "أودو للبترول في رأس تنورة", seoTitle: "أودو لصناعة البترول في رأس تنورة | تكرير النفط", seoDescription: "تطبيقات أودو المتخصصة لمرافق تكرير النفط والبتروكيماويات في رأس تنورة", keywords: "أودو رأس تنورة، ERP البترول" },
    { path: "/ar/odoo-hafuf", title: "حلول أودو في الهفوف", seoTitle: "حلول أودو في الهفوف | خدمات منطقة الأحساء", seoDescription: "أودو مخصص للشركات الزراعية والصناعات التقليدية في الهفوف", keywords: "أودو الهفوف، منطقة الأحساء" },
    
    // Arabic Consultation Pages
    { path: "/ar/odoo-consultation-in-al-ahsa", title: "استشارات أودو في الأحساء", seoTitle: "استشارات أودو في الأحساء | حلول منطقة التراث", seoDescription: "استشارات أودو المهنية للمزيج الفريد من الأعمال التقليدية والحديثة في الأحساء", keywords: "أودو الأحساء، استشارات التراث" },
    { path: "/ar/odoo-consultation-in-dhahran", title: "استشارات أودو في الظهران", seoTitle: "استشارات أودو في الظهران | حلول مركز المعرفة", seoDescription: "استشارات أودو المتخصصة للمؤسسات التعليمية ومراكز المعرفة الإدارية في الظهران", keywords: "أودو الظهران، مركز المعرفة" },
    { path: "/ar/odoo-consultation-in-qatif", title: "استشارات أودو في القطيف", seoTitle: "استشارات أودو في القطيف | الحلول الزراعية والصناعية", seoDescription: "استشارات أودو المتخصصة للشركات الزراعية والصناعية في القطيف", keywords: "أودو القطيف، ERP الزراعي" },
    
    // Arabic Implementation Pages
    { path: "/ar/implementations", title: "التطبيقات", seoTitle: "خدمات تطبيق أودو | عمليات النشر الناجحة", seoDescription: "تصفح تطبيقات أودو الناجحة عبر مختلف الصناعات والمواقع", keywords: "تطبيقات أودو، عمليات نشر ERP" },
    { path: "/ar/odoo-implementation-in-nairyah", title: "تطبيق أودو في عرعر", seoTitle: "تطبيق أودو في عرعر | الحلول الصناعية", seoDescription: "تطبيق أودو المتخصص لصناعات الطاقة والتعدين في عرعر", keywords: "تطبيق أودو عرعر، ERP الصناعي" },
    { path: "/ar/odoo-implementation-in-al-ahsa", title: "تطبيق أودو في الأحساء", seoTitle: "تطبيق أودو في الأحساء | حلول الأعمال التراثية", seoDescription: "تطبيق أودو المراعي للتراث للشركات التقليدية والحديثة في الأحساء", keywords: "تطبيق أودو الأحساء، ERP التراث" },
    { path: "/ar/odoo-implementation-in-jubail", title: "تطبيق أودو في الجبيل", seoTitle: "تطبيق أودو في الجبيل | حلول المدينة الصناعية", seoDescription: "تطبيق أودو عالي القوة للبيئة الصناعية الصعبة في مدينة الجبيل الصناعية", keywords: "تطبيق أودو الجبيل، المدينة الصناعية" },
    { path: "/ar/odoo-implementation-in-dharan", title: "تطبيق أودو في الظهران", seoTitle: "تطبيق أودو في الظهران | المنظمات المعرفية", seoDescription: "تطبيق أودو المتخصص للمؤسسات التعليمية والبحثية في الظهران", keywords: "تطبيق أودو الظهران، المنظمات المعرفية" },
    { path: "/ar/odoo-implementation-in-dammam", title: "تطبيق أودو في الدمام", seoTitle: "تطبيق أودو في الدمام | مركز اللوجستيات والتجارة", seoDescription: "تطبيق أودو الشامل لأعمال اللوجستيات والتجارة في الدمام", keywords: "تطبيق أودو الدمام، مركز اللوجستيات" }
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
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <Settings className="h-8 w-8 text-primary" />
                <h1 className="text-3xl font-bold text-[#000000]">Website Admin Panel</h1>
              </div>
              <Button 
                variant="outline" 
                onClick={logout}
                className="flex items-center gap-2"
              >
                <LogOut className="h-4 w-4" />
                Logout
              </Button>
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