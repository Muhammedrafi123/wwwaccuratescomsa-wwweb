import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Play, Clock, Users, Star, ExternalLink } from "lucide-react";
import { Link } from "wouter";
import { SEO } from "@/components/shared/SEO";

interface TrainingVideo {
  id: string;
  title: string;
  titleAr: string;
  description: string;
  descriptionAr: string;
  youtubeUrl: string;
  duration: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  category: string;
  categoryAr: string;
}

export default function OdooTraining() {
  const { language } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const trainingVideos: TrainingVideo[] = [
    // Onboarding
    {
      id: "change-user-language",
      title: "Change User Language",
      titleAr: "تغيير لغة المستخدم",
      description: "Learn how to change your user interface language in Odoo",
      descriptionAr: "تعلم كيفية تغيير لغة واجهة المستخدم في أودو",
      youtubeUrl: "https://youtu.be/WI0EjLbR4bc?si=Wbl-NnilLun7ZZC9",
      duration: "5:30",
      level: "Beginner",
      category: "Onboarding",
      categoryAr: "التهيئة الأولية"
    },
    {
      id: "reset-password",
      title: "Changing or Resetting Password",
      titleAr: "تغيير أو إعادة تعيين كلمة المرور",
      description: "Step-by-step guide to reset your password in Odoo",
      descriptionAr: "دليل خطوة بخطوة لإعادة تعيين كلمة المرور في أودو",
      youtubeUrl: "https://youtu.be/XFY_rdCnGAI?si=q8akQB8BnU7yaZjb",
      duration: "4:15",
      level: "Beginner",
      category: "Onboarding",
      categoryAr: "التهيئة الأولية"
    },
    {
      id: "error-unable-send-message",
      title: "ERROR- Unable to Send a Message",
      titleAr: "خطأ - غير قادر على إرسال رسالة",
      description: "Troubleshoot messaging errors in Odoo",
      descriptionAr: "استكشاف أخطاء الرسائل وإصلاحها في أودو",
      youtubeUrl: "https://youtu.be/IqpGtjU-mUM?si=8r1PLFwrxduuDJAe",
      duration: "6:20",
      level: "Intermediate",
      category: "Onboarding",
      categoryAr: "التهيئة الأولية"
    },
    {
      id: "admin-password-change",
      title: "Changing Password for User by Admin",
      titleAr: "تغيير كلمة المرور للمستخدم من قبل المدير",
      description: "Admin guide to change user passwords in Odoo",
      descriptionAr: "دليل المدير لتغيير كلمات مرور المستخدمين في أودو",
      youtubeUrl: "https://youtu.be/u4S81NK0Cfk",
      duration: "6:20",
      level: "Intermediate",
      category: "Onboarding",
      categoryAr: "التهيئة الأولية"
    },
    
    // Sales Management
    {
      id: "create-product",
      title: "Create a Product",
      titleAr: "إنشاء منتج",
      description: "Learn how to create and configure products in Odoo",
      descriptionAr: "تعلم كيفية إنشاء وتكوين المنتجات في أودو",
      youtubeUrl: "https://youtu.be/AxuWnWiz_HE?si=5oMON5fq8GR8WH-l",
      duration: "12:30",
      level: "Beginner",
      category: "Sales Management",
      categoryAr: "إدارة المبيعات"
    },
    {
      id: "customer-creation",
      title: "Customer Creation",
      titleAr: "إنشاء عميل",
      description: "Complete guide to creating customer records in Odoo",
      descriptionAr: "دليل شامل لإنشاء سجلات العملاء في أودو",
      youtubeUrl: "https://youtu.be/Ob-G3LyfHA4?si=i6vEL0A91ZirkYEy",
      duration: "10:45",
      level: "Beginner",
      category: "Sales Management",
      categoryAr: "إدارة المبيعات"
    },
    {
      id: "customer-national-address",
      title: "Customer Creation with National Address",
      titleAr: "إنشاء عميل مع العنوان الوطني",
      description: "Create customers with Saudi National Address integration",
      descriptionAr: "إنشاء العملاء مع تكامل العنوان الوطني السعودي",
      youtubeUrl: "https://youtu.be/73_X2tE_Ceg?si=6dz4PG0RsvxD7xQm",
      duration: "15:20",
      level: "Intermediate",
      category: "Sales Management",
      categoryAr: "إدارة المبيعات"
    },
    {
      id: "create-quotation",
      title: "Create a Quotation",
      titleAr: "إنشاء عرض أسعار",
      description: "Learn to create professional quotations in Odoo",
      descriptionAr: "تعلم إنشاء عروض الأسعار المهنية في أودو",
      youtubeUrl: "https://youtu.be/jgsJ1bgvWmk?si=celg4qY1IPxChcAg",
      duration: "18:15",
      level: "Beginner",
      category: "Sales Management",
      categoryAr: "إدارة المبيعات"
    },
    {
      id: "quotation-to-sales-order",
      title: "Convert Quotation to Sales Order",
      titleAr: "تحويل عرض الأسعار إلى أمر مبيعات",
      description: "Process of converting quotations to confirmed sales orders",
      descriptionAr: "عملية تحويل عروض الأسعار إلى أوامر مبيعات مؤكدة",
      youtubeUrl: "https://youtu.be/-C6-mJNvUqI?si=6z3AT4u-yHjw8Cxl",
      duration: "8:30",
      level: "Beginner",
      category: "Sales Management",
      categoryAr: "إدارة المبيعات"
    },
    {
      id: "revise-quotation",
      title: "Revise a Quotation",
      titleAr: "مراجعة عرض أسعار",
      description: "Learn how to revise and update quotations in Odoo",
      descriptionAr: "تعلم كيفية مراجعة وتحديث عروض الأسعار في أودو",
      youtubeUrl: "https://youtu.be/J3QGzxxWA7w?si=Nl4-Ob7p2lft5pV4",
      duration: "10:45",
      level: "Intermediate",
      category: "Sales Management",
      categoryAr: "إدارة المبيعات"
    },
    {
      id: "manage-complete-delivery",
      title: "Manage Complete Delivery from Sales Order",
      titleAr: "إدارة التسليم الكامل من أمر المبيعات",
      description: "End-to-end delivery process management in Odoo",
      descriptionAr: "إدارة عملية التسليم من البداية إلى النهاية في أودو",
      youtubeUrl: "https://youtu.be/IHdA1mZjl-4?si=xImgJFB_TSxSQe4P",
      duration: "22:45",
      level: "Intermediate",
      category: "Sales Management",
      categoryAr: "إدارة المبيعات"
    },
    {
      id: "manage-partial-delivery",
      title: "Manage Partial Delivery",
      titleAr: "إدارة التسليم الجزئي",
      description: "Handle partial deliveries and backorders in Odoo",
      descriptionAr: "التعامل مع التسليمات الجزئية والطلبات المؤجلة في أودو",
      youtubeUrl: "https://youtu.be/dledeQ2BiFI?si=RYdMYJ2LY38LfsmD",
      duration: "16:20",
      level: "Intermediate",
      category: "Sales Management",
      categoryAr: "إدارة المبيعات"
    },
    {
      id: "daily-sales-report",
      title: "Generating Daily Sales Report",
      titleAr: "إنتاج تقرير المبيعات اليومي",
      description: "Create and customize daily sales reports in Odoo",
      descriptionAr: "إنشاء وتخصيص تقارير المبيعات اليومية في أودو",
      youtubeUrl: "https://youtu.be/585053CgYAA",
      duration: "14:10",
      level: "Intermediate",
      category: "Sales Management",
      categoryAr: "إدارة المبيعات"
    },
    {
      id: "order-line-pricelist",
      title: "Creating Order Line Pricelist",
      titleAr: "إنشاء قائمة أسعار خط الطلب",
      description: "Set up and manage pricelists for different customer segments",
      descriptionAr: "إعداد وإدارة قوائم الأسعار لشرائح العملاء المختلفة",
      youtubeUrl: "https://www.youtube.com/watch?v=383Gk0QliHI",
      duration: "20:30",
      level: "Advanced",
      category: "Sales Management",
      categoryAr: "إدارة المبيعات"
    },

    // Accounts Management
    {
      id: "create-partial-invoice",
      title: "Create a Partial Invoice",
      titleAr: "إنشاء فاتورة جزئية",
      description: "Learn to create partial invoices for delivered quantities",
      descriptionAr: "تعلم إنشاء فواتير جزئية للكميات المسلمة",
      youtubeUrl: "https://youtu.be/Mwb6goI8pLM?si=Xvl1j2gSnmn75jjX",
      duration: "12:15",
      level: "Intermediate",
      category: "Accounts Management",
      categoryAr: "إدارة الحسابات"
    },
    {
      id: "create-full-invoice",
      title: "Create a Full Invoice",
      titleAr: "إنشاء فاتورة كاملة",
      description: "Complete invoicing process in Odoo with ZATCA compliance",
      descriptionAr: "عملية الفوترة الكاملة في أودو مع التوافق مع هيئة الزكاة والضريبة",
      youtubeUrl: "https://youtu.be/_hh9Gefe0qU?si=cQ4_cLahO7eCc3ri",
      duration: "18:45",
      level: "Beginner",
      category: "Accounts Management",
      categoryAr: "إدارة الحسابات"
    },
    {
      id: "create-advanced-invoice",
      title: "Create an Advanced Invoice",
      titleAr: "إنشاء فاتورة متقدمة",
      description: "Advanced invoicing features and customizations",
      descriptionAr: "ميزات الفوترة المتقدمة والتخصيصات",
      youtubeUrl: "https://youtu.be/q8YwcCuIt6E?si=u1I16eeoOc6AsWcv",
      duration: "25:30",
      level: "Advanced",
      category: "Accounts Management",
      categoryAr: "إدارة الحسابات"
    },
    {
      id: "create-100-advanced-invoice",
      title: "Create a 100% Advanced Invoice",
      titleAr: "إنشاء فاتورة متقدمة 100%",
      description: "Create full advance invoices for prepayment scenarios",
      descriptionAr: "إنشاء فواتير مقدمة كاملة لسيناريوهات الدفع المسبق",
      youtubeUrl: "https://youtu.be/XwJVRrB80dQ?si=MobYbnjmRalA3Sic",
      duration: "16:45",
      level: "Advanced",
      category: "Accounts Management",
      categoryAr: "إدارة الحسابات"
    },
    {
      id: "create-proforma-invoice",
      title: "Create a Proforma Invoice",
      titleAr: "إنشاء فاتورة أولية",
      description: "Generate proforma invoices for quotation purposes",
      descriptionAr: "إنتاج فواتير أولية لأغراض عرض الأسعار",
      youtubeUrl: "https://youtu.be/gsey11m7_Xw?si=qSI-sS_u8BfwP2un",
      duration: "13:30",
      level: "Intermediate",
      category: "Accounts Management",
      categoryAr: "إدارة الحسابات"
    },
    {
      id: "register-payment",
      title: "Register a Payment",
      titleAr: "تسجيل دفعة",
      description: "Process customer payments and bank reconciliation",
      descriptionAr: "معالجة مدفوعات العملاء ومطابقة البنك",
      youtubeUrl: "https://youtu.be/1jDgsqIejb4?si=mljXTcJFdF3HtKLw",
      duration: "15:20",
      level: "Intermediate",
      category: "Accounts Management",
      categoryAr: "إدارة الحسابات"
    },
    {
      id: "add-bank-account",
      title: "Add Bank and Bank Account",
      titleAr: "إضافة بنك وحساب بنكي",
      description: "Set up banking information and accounts in Odoo",
      descriptionAr: "إعداد المعلومات المصرفية والحسابات في أودو",
      youtubeUrl: "https://youtu.be/0OwQx29y7yY?si=dfEJYA9cNfOvtkdV",
      duration: "11:40",
      level: "Beginner",
      category: "Accounts Management",
      categoryAr: "إدارة الحسابات"
    },
    {
      id: "booking-custom-charges",
      title: "Booking Custom Charges",
      titleAr: "حجز الرسوم المخصصة",
      description: "Handle custom charges and additional fees in accounting",
      descriptionAr: "التعامل مع الرسوم المخصصة والرسوم الإضافية في المحاسبة",
      youtubeUrl: "https://youtu.be/pRs1bwQ5l70",
      duration: "14:20",
      level: "Advanced",
      category: "Accounts Management",
      categoryAr: "إدارة الحسابات"
    },
    {
      id: "updating-currency-rates",
      title: "Updating Currency Rates",
      titleAr: "تحديث أسعار العملات",
      description: "Manage multi-currency transactions and exchange rates",
      descriptionAr: "إدارة المعاملات متعددة العملات وأسعار الصرف",
      youtubeUrl: "https://youtu.be/tKMPuUWBVEc",
      duration: "12:15",
      level: "Intermediate",
      category: "Accounts Management",
      categoryAr: "إدارة الحسابات"
    },
    {
      id: "create-credit-note",
      title: "Create Credit Note without Prior Invoice",
      titleAr: "إنشاء مذكرة دائنة بدون فاتورة مسبقة",
      description: "Generate credit notes for returns and adjustments",
      descriptionAr: "إنتاج مذكرات دائنة للمرتجعات والتعديلات",
      youtubeUrl: "https://youtu.be/Sag8hbaKFPI",
      duration: "16:30",
      level: "Advanced",
      category: "Accounts Management",
      categoryAr: "إدارة الحسابات"
    },
    {
      id: "advance-invoice-deduction",
      title: "Create Advance Invoice and Deduction",
      titleAr: "إنشاء فاتورة مقدمة وخصمها",
      description: "Handle advance payments and their deductions",
      descriptionAr: "التعامل مع المدفوعات المقدمة وخصمها",
      youtubeUrl: "https://youtu.be/lF9Ljg-9aBE",
      duration: "18:45",
      level: "Advanced",
      category: "Accounts Management",
      categoryAr: "إدارة الحسابات"
    },
    {
      id: "register-company-expenses",
      title: "Register Company Expenses",
      titleAr: "تسجيل مصاريف الشركة",
      description: "Track and manage company expenses in Odoo",
      descriptionAr: "تتبع وإدارة مصاريف الشركة في أودو",
      youtubeUrl: "https://youtu.be/auJR8D-5a2c",
      duration: "13:25",
      level: "Intermediate",
      category: "Accounts Management",
      categoryAr: "إدارة الحسابات"
    },
    {
      id: "create-cash-account",
      title: "Create Cash Account",
      titleAr: "إنشاء حساب نقدي",
      description: "Set up and manage cash accounts for transactions",
      descriptionAr: "إعداد وإدارة الحسابات النقدية للمعاملات",
      youtubeUrl: "https://youtu.be/fdi9fmumGYM",
      duration: "10:30",
      level: "Beginner",
      category: "Accounts Management",
      categoryAr: "إدارة الحسابات"
    },
    {
      id: "customer-payments-reconciliation",
      title: "Register Customer Payments and Reconciliation",
      titleAr: "تسجيل مدفوعات العملاء والمطابقة",
      description: "Manage customer payments and bank reconciliation methods",
      descriptionAr: "إدارة مدفوعات العملاء وطرق مطابقة البنك",
      youtubeUrl: "https://youtu.be/o5uBpBXaoLY",
      duration: "20:15",
      level: "Advanced",
      category: "Accounts Management",
      categoryAr: "إدارة الحسابات"
    },
    {
      id: "deduction-advance-invoice",
      title: "Deduction of Advance Invoice",
      titleAr: "خصم الفاتورة المقدمة",
      description: "Apply advance invoice deductions in corresponding invoices",
      descriptionAr: "تطبيق خصومات الفاتورة المقدمة في الفواتير المقابلة",
      youtubeUrl: "https://youtu.be/zzIyzwzLJWw",
      duration: "15:40",
      level: "Advanced",
      category: "Accounts Management",
      categoryAr: "إدارة الحسابات"
    },

    // Purchase Management
    {
      id: "create-vendor-product",
      title: "Creation of Vendor and Product",
      titleAr: "إنشاء مورد ومنتج",
      description: "Set up vendors and their products in Odoo purchasing",
      descriptionAr: "إعداد الموردين ومنتجاتهم في مشتريات أودو",
      youtubeUrl: "https://youtu.be/i4rmwJbM4Xo?si=YY3BL_RKXaAVP-ye",
      duration: "16:30",
      level: "Beginner",
      category: "Purchase Management",
      categoryAr: "إدارة المشتريات"
    },
    {
      id: "create-purchase-request",
      title: "Creation of Purchase Request (PR)",
      titleAr: "إنشاء طلب شراء",
      description: "Create and manage purchase requests in Odoo",
      descriptionAr: "إنشاء وإدارة طلبات الشراء في أودو",
      youtubeUrl: "https://www.youtube.com/watch?v=-FahuR7DUq4",
      duration: "13:45",
      level: "Intermediate",
      category: "Purchase Management",
      categoryAr: "إدارة المشتريات"
    },
    {
      id: "create-purchase-order",
      title: "Creation of Purchase Order (PO)",
      titleAr: "إنشاء أمر شراء",
      description: "Generate purchase orders from requests or directly",
      descriptionAr: "إنتاج أوامر الشراء من الطلبات أو مباشرة",
      youtubeUrl: "https://youtu.be/zxWrWmMaDME",
      duration: "19:20",
      level: "Intermediate",
      category: "Purchase Management",
      categoryAr: "إدارة المشتريات"
    },
    {
      id: "create-rfq",
      title: "Creation of RFQ",
      titleAr: "إنشاء طلب عرض أسعار",
      description: "Request for quotation process in Odoo purchasing",
      descriptionAr: "عملية طلب عرض الأسعار في مشتريات أودو",
      youtubeUrl: "https://youtu.be/l3Uy4HQWQrM?si=zrVsRV3EMaUVB4-m",
      duration: "17:15",
      level: "Intermediate",
      category: "Purchase Management",
      categoryAr: "إدارة المشتريات"
    },
    {
      id: "create-purchase-vendor-pricelist",
      title: "Creation of Purchase Vendor Pricelist",
      titleAr: "إنشاء قائمة أسعار مورد الشراء",
      description: "Set up vendor-specific pricing and discounts",
      descriptionAr: "إعداد التسعير والخصومات الخاصة بالمورد",
      youtubeUrl: "https://www.youtube.com/watch?v=mzSTqLqZt5Q",
      duration: "18:30",
      level: "Advanced",
      category: "Purchase Management",
      categoryAr: "إدارة المشتريات"
    },
    {
      id: "revise-po",
      title: "Revise a PO",
      titleAr: "مراجعة أمر شراء",
      description: "Learn how to revise and update purchase orders",
      descriptionAr: "تعلم كيفية مراجعة وتحديث أوامر الشراء",
      youtubeUrl: "https://youtu.be/7o2rDcIWcEQ?si=_5ZHxuv6PZG7zhNP",
      duration: "12:45",
      level: "Intermediate",
      category: "Purchase Management",
      categoryAr: "إدارة المشتريات"
    },

    // Inventory Management
    {
      id: "add-quantity-products",
      title: "Addition of Quantity to Products",
      titleAr: "إضافة كمية للمنتجات",
      description: "Manage stock levels and inventory adjustments",
      descriptionAr: "إدارة مستويات المخزون وتعديلات الجرد",
      youtubeUrl: "https://youtu.be/eL8IgBhI7Eg",
      duration: "14:30",
      level: "Beginner",
      category: "Inventory Management",
      categoryAr: "إدارة المخزون"
    },
    {
      id: "bulk-quantity-products",
      title: "Adding Bulk Quantity of Products",
      titleAr: "إضافة كمية كبيرة من المنتجات",
      description: "Bulk inventory management and mass updates",
      descriptionAr: "إدارة المخزون بالجملة والتحديثات الجماعية",
      youtubeUrl: "https://youtu.be/HRc7QmAj27U",
      duration: "21:45",
      level: "Intermediate",
      category: "Inventory Management",
      categoryAr: "إدارة المخزون"
    },
    {
      id: "bill-of-materials",
      title: "Bill of Materials",
      titleAr: "قائمة المواد",
      description: "Create and manage bills of materials for manufacturing",
      descriptionAr: "إنشاء وإدارة قوائم المواد للتصنيع",
      youtubeUrl: "https://youtu.be/w_7JO6WQl4A",
      duration: "28:20",
      level: "Advanced",
      category: "Inventory Management",
      categoryAr: "إدارة المخزون"
    },

    // General Features
    {
      id: "attach-support-documents",
      title: "Attaching Support Documents in Odoo",
      titleAr: "إرفاق المستندات الداعمة في أودو",
      description: "Learn to attach and manage documents in Odoo records",
      descriptionAr: "تعلم إرفاق وإدارة المستندات في سجلات أودو",
      youtubeUrl: "https://youtu.be/YFdPlfrn65U?si=ZdZxFfsP1nuKMBKN",
      duration: "9:30",
      level: "Beginner",
      category: "General Features",
      categoryAr: "الميزات العامة"
    },
    {
      id: "schedule-activity",
      title: "Schedule an Activity",
      titleAr: "جدولة نشاط",
      description: "Set up activities and reminders in Odoo",
      descriptionAr: "إعداد الأنشطة والتذكيرات في أودو",
      youtubeUrl: "https://youtu.be/t8fBHrlbslI?si=W8SYFJyI10oqLd7s",
      duration: "12:15",
      level: "Beginner",
      category: "General Features",
      categoryAr: "الميزات العامة"
    },
    {
      id: "print-multiple-documents",
      title: "Print Multiple Documents at Once",
      titleAr: "طباعة عدة مستندات في وقت واحد",
      description: "Batch printing functionality in Odoo",
      descriptionAr: "وظيفة الطباعة المجمعة في أودو",
      youtubeUrl: "https://youtu.be/LvoXcXoB3S4",
      duration: "8:45",
      level: "Intermediate",
      category: "General Features",
      categoryAr: "الميزات العامة"
    },
    {
      id: "duplicate-records",
      title: "Duplicate Records (PO, PR, SO, Quotation, etc.)",
      titleAr: "تكرار السجلات (أمر شراء، طلب شراء، أمر مبيعات، عرض أسعار، إلخ)",
      description: "Learn to duplicate various records efficiently in Odoo",
      descriptionAr: "تعلم كيفية تكرار السجلات المختلفة بكفاءة في أودو",
      youtubeUrl: "https://youtu.be/yWtfH-nV1OI",
      duration: "10:30",
      level: "Beginner",
      category: "General Features",
      categoryAr: "الميزات العامة"
    },
    {
      id: "archive-unarchive-records",
      title: "Archive/Unarchive Records",
      titleAr: "أرشفة/إلغاء أرشفة السجلات",
      description: "Manage product, customer, and vendor archiving",
      descriptionAr: "إدارة أرشفة المنتجات والعملاء والموردين",
      youtubeUrl: "https://youtu.be/iYMGyXz_xws",
      duration: "9:15",
      level: "Beginner",
      category: "General Features",
      categoryAr: "الميزات العامة"
    },
    {
      id: "how-use-search",
      title: "How to Use Search",
      titleAr: "كيفية استخدام البحث",
      description: "Master Odoo's powerful search functionality",
      descriptionAr: "إتقان وظيفة البحث القوية في أودو",
      youtubeUrl: "https://youtu.be/y8QzAkArIM8",
      duration: "11:20",
      level: "Beginner",
      category: "General Features",
      categoryAr: "الميزات العامة"
    },
    {
      id: "how-use-group-by",
      title: "How to Use Group By",
      titleAr: "كيفية استخدام التجميع",
      description: "Organize data with Odoo's grouping features",
      descriptionAr: "تنظيم البيانات باستخدام ميزات التجميع في أودو",
      youtubeUrl: "https://youtu.be/-gjmqG6qFB8",
      duration: "10:45",
      level: "Beginner",
      category: "General Features",
      categoryAr: "الميزات العامة"
    },
    {
      id: "how-use-filter",
      title: "How to Use Filter",
      titleAr: "كيفية استخدام التصفية",
      description: "Apply filters to find specific data in Odoo",
      descriptionAr: "تطبيق المرشحات للعثور على بيانات محددة في أودو",
      youtubeUrl: "https://youtu.be/ldxDFrZu2hk",
      duration: "9:30",
      level: "Beginner",
      category: "General Features",
      categoryAr: "الميزات العامة"
    },
    {
      id: "how-use-favorites",
      title: "How to Use Favorites",
      titleAr: "كيفية استخدام المفضلة",
      description: "Save and manage favorite searches and views",
      descriptionAr: "حفظ وإدارة عمليات البحث والعروض المفضلة",
      youtubeUrl: "https://youtu.be/MjbpHIO_FMw",
      duration: "8:20",
      level: "Beginner",
      category: "General Features",
      categoryAr: "الميزات العامة"
    },
    {
      id: "how-use-dashboard",
      title: "How to Use Dashboard for Data Analysis",
      titleAr: "كيفية استخدام لوحة القيادة لتحليل البيانات",
      description: "Leverage Odoo dashboards for business insights",
      descriptionAr: "الاستفادة من لوحات القيادة في أودو للحصول على رؤى تجارية",
      youtubeUrl: "https://www.youtube.com/watch?v=mnlvknw7RWY",
      duration: "24:30",
      level: "Advanced",
      category: "General Features",
      categoryAr: "الميزات العامة"
    },
    {
      id: "invoicing-solution-demo",
      title: "Invoicing Solution Demo",
      titleAr: "عرض توضيحي لحل الفوترة",
      description: "Comprehensive demo of Odoo invoicing capabilities",
      descriptionAr: "عرض توضيحي شامل لقدرات الفوترة في أودو",
      youtubeUrl: "https://youtu.be/rsIrqPGmToc",
      duration: "30:15",
      level: "Intermediate",
      category: "General Features",
      categoryAr: "الميزات العامة"
    }
  ];

  const getYouTubeVideoId = (url: string) => {
    // Enhanced regex to handle various YouTube URL formats including parameters
    const regex = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/;
    const match = url.match(regex);
    return match ? match[1].split('?')[0].split('&')[0] : null;
  };

  const getYouTubeThumbnail = (url: string) => {
    const videoId = getYouTubeVideoId(url);
    if (!videoId) return null;
    
    // Try high quality first, will fallback in onError
    return `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
  };

  const uniqueCategories = new Set(trainingVideos.map(video => language === 'en' ? video.category : video.categoryAr));
  const categories: string[] = [];
  uniqueCategories.forEach(category => categories.push(category));

  // Filter videos based on selected category
  const filteredVideos = selectedCategory 
    ? trainingVideos.filter(video => 
        (language === 'en' ? video.category : video.categoryAr) === selectedCategory
      )
    : trainingVideos;

  return (
    <>
      <SEO 
        title={language === 'en' ? "Odoo Training Videos | Accurate Management System" : "فيديوهات تدريب أودو | نظام الإدارة الدقيقة"}
        description={language === 'en' 
          ? "Comprehensive Odoo training videos in Arabic and English. Learn ERP implementation, sales, accounting, inventory, and more with expert guidance."
          : "فيديوهات تدريب شاملة على أودو باللغتين العربية والإنجليزية. تعلم تنفيذ نظام ERP والمبيعات والمحاسبة والمخزون والمزيد مع إرشاد الخبراء."
        }
        keywords={language === 'en' 
          ? ["Odoo training", "ERP training videos", "Odoo tutorials", "Saudi Arabia", "Arabic Odoo training"]
          : ["تدريب أودو", "فيديوهات تدريب ERP", "دروس أودو", "المملكة العربية السعودية", "تدريب أودو باللغة العربية"]
        }
      />
      
      <main className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-primary to-secondary text-white py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                {language === 'en' ? 'Odoo Training Videos' : 'فيديوهات تدريب أودو'}
              </h1>
              <p className="text-xl mb-8 opacity-90">
                {language === 'en' 
                  ? 'Master Odoo ERP with our comprehensive video training library. Learn at your own pace with expert guidance in Arabic and English.'
                  : 'أتقن نظام أودو ERP مع مكتبة التدريب المرئي الشاملة. تعلم بوتيرتك الخاصة مع إرشاد الخبراء باللغتين العربية والإنجليزية.'
                }
              </p>
              <div className="flex flex-wrap justify-center gap-4 mb-8">
                <Badge variant="secondary" className="text-lg px-4 py-2">
                  <Users className="w-4 h-4 mr-2" />
                  {language === 'en' ? '500+ Students' : '500+ طالب'}
                </Badge>
                <Badge variant="secondary" className="text-lg px-4 py-2">
                  <Star className="w-4 h-4 mr-2" />
                  {language === 'en' ? '4.9/5 Rating' : 'تقييم 4.9/5'}
                </Badge>
                <Badge variant="secondary" className="text-lg px-4 py-2">
                  <Clock className="w-4 h-4 mr-2" />
                  {language === 'en' ? '20+ Hours' : '20+ ساعة'}
                </Badge>
              </div>
            </div>
          </div>
        </section>

        {/* Training Categories */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-8">
              {language === 'en' ? 'Training Categories' : 'فئات التدريب'}
            </h2>
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              {categories.map((category, index) => (
                <Badge key={index} variant="outline" className="text-lg px-6 py-3 cursor-pointer hover:bg-primary/10">
                  {category}
                </Badge>
              ))}
            </div>
          </div>
        </section>

        {/* Category Filter */}
        <section className="py-8 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap gap-4 justify-center">
              <Button
                variant={selectedCategory === null ? "default" : "outline"}
                onClick={() => setSelectedCategory(null)}
                className="mb-2"
              >
                {language === 'en' ? 'All Categories' : 'جميع الفئات'}
              </Button>
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  onClick={() => setSelectedCategory(category)}
                  className="mb-2"
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </section>

        {/* Video Library */}
        <section className="pb-16">
          <div className="container mx-auto px-4">
            <div className="mb-8 text-center">
              <h3 className="text-2xl font-bold mb-4">
                {selectedCategory 
                  ? `${selectedCategory} ${language === 'en' ? 'Videos' : 'فيديوهات'}`
                  : (language === 'en' ? 'All Training Videos' : 'جميع فيديوهات التدريب')
                }
              </h3>
              <p className="text-gray-600">
                {language === 'en' 
                  ? `Showing ${filteredVideos.length} videos`
                  : `عرض ${filteredVideos.length} فيديو`
                }
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredVideos.map((video) => {
                const thumbnail = getYouTubeThumbnail(video.youtubeUrl);
                return (
                  <Card key={video.id} className="overflow-hidden hover:shadow-xl transition-shadow duration-300">
                    <div className="relative cursor-pointer" onClick={() => window.open(video.youtubeUrl, '_blank')}>
                      {/* YouTube Thumbnail */}
                      <div className="aspect-video relative group">
                        {thumbnail ? (
                          <img 
                            src={thumbnail} 
                            alt={language === 'en' ? video.title : video.titleAr}
                            className="w-full h-full object-cover"
                            loading="lazy"
                            onLoad={() => {
                              console.log(`Thumbnail loaded: ${thumbnail}`);
                            }}
                            onError={(e) => {
                              const target = e.target as HTMLImageElement;
                              const videoId = getYouTubeVideoId(video.youtubeUrl);
                              console.log(`Thumbnail error for ${video.title}, videoId: ${videoId}, current src: ${target.src}`);
                              
                              if (videoId) {
                                if (target.src.includes('hqdefault')) {
                                  target.src = `https://img.youtube.com/vi/${videoId}/mqdefault.jpg`;
                                  console.log(`Trying mqdefault: ${target.src}`);
                                } else if (target.src.includes('mqdefault')) {
                                  target.src = `https://img.youtube.com/vi/${videoId}/default.jpg`;
                                  console.log(`Trying default: ${target.src}`);
                                } else {
                                  // Show fallback UI
                                  target.style.display = 'none';
                                  const fallback = target.nextElementSibling as HTMLElement;
                                  if (fallback) fallback.style.display = 'flex';
                                }
                              }
                            }}
                          />
                        ) : null}
                        
                        {/* Fallback when no thumbnail or load fails */}
                        <div 
                          className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 flex items-center justify-center"
                          style={{ display: thumbnail ? 'none' : 'flex' }}
                        >
                          <div className="text-center text-white">
                            <Play className="w-12 h-12 mx-auto mb-2" />
                            <p className="text-sm font-medium">Video Preview</p>
                          </div>
                        </div>
                      </div>
                      <div className="absolute bottom-4 right-4">
                        <Badge variant="secondary" className="bg-black/70 text-white">
                          <Clock className="w-3 h-3 mr-1" />
                          {video.duration}
                        </Badge>
                      </div>
                    </div>
                    
                    <CardHeader>
                      <CardTitle className="line-clamp-2">
                        {language === 'en' ? video.title : video.titleAr}
                      </CardTitle>
                      <CardDescription className="line-clamp-3">
                        {language === 'en' ? video.description : video.descriptionAr}
                      </CardDescription>
                    </CardHeader>
                    
                    <CardContent>
                      <div className="flex items-center justify-between">
                        <Badge variant="outline">
                          {language === 'en' ? video.category : video.categoryAr}
                        </Badge>
                        <Button asChild size="sm">
                          <a 
                            href={video.youtubeUrl} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="flex items-center gap-2"
                          >
                            <Play className="w-4 h-4" />
                            {language === 'en' ? 'Watch' : 'مشاهدة'}
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="bg-white py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-6">
              {language === 'en' ? 'Need Personal Training?' : 'تحتاج تدريب شخصي؟'}
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              {language === 'en' 
                ? 'Get personalized Odoo training sessions with our certified experts. Tailored to your business needs and delivered in Arabic or English.'
                : 'احصل على جلسات تدريب أودو شخصية مع خبرائنا المعتمدين. مخصصة لاحتياجات عملك ومقدمة باللغة العربية أو الإنجليزية.'
              }
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button asChild size="lg">
                <Link href="/contact">
                  {language === 'en' ? 'Request Training' : 'طلب تدريب'}
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/services/odoo-training-support">
                  {language === 'en' ? 'Training Services' : 'خدمات التدريب'}
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}