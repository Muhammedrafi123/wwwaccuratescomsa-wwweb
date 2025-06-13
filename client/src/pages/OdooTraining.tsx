import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/shared/SEO";
import { useLanguage } from "@/contexts/LanguageContext";
import { Play, Clock, Users, Filter, BookOpen, Video, Award, CheckCircle, Search, GraduationCap } from "lucide-react";

export default function OdooTraining() {
  const { language } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = [
    { id: 'all', name: language === 'ar' ? 'جميع الفيديوهات' : 'All Videos' },
    { id: 'onboarding', name: language === 'ar' ? 'البدء والإعداد' : 'Onboarding' },
    { id: 'sales', name: language === 'ar' ? 'إدارة المبيعات' : 'Sales Management' },
    { id: 'accounting', name: language === 'ar' ? 'إدارة الحسابات' : 'Accounts Management' },
    { id: 'purchasing', name: language === 'ar' ? 'إدارة المشتريات' : 'Purchase Management' },
    { id: 'inventory', name: language === 'ar' ? 'إدارة المخزون' : 'Inventory Management' },
    { id: 'general', name: language === 'ar' ? 'الميزات العامة' : 'General Features' }
  ];

  const trainingVideos = [
    // Onboarding
    {
      id: 1,
      title: language === 'ar' ? 'تغيير لغة المستخدم' : 'Change User Language',
      description: language === 'ar' ? 'تعلم كيفية تغيير لغة واجهة أودو' : 'Learn how to change the Odoo interface language',
      category: 'onboarding',
      videoId: 'WI0EjLbR4bc',
      level: language === 'ar' ? 'مبتدئ' : 'Beginner'
    },
    {
      id: 2,
      title: language === 'ar' ? 'تغيير أو إعادة تعيين كلمة المرور' : 'Changing or Resetting Password',
      description: language === 'ar' ? 'كيفية تغيير وإعادة تعيين كلمة المرور' : 'How to change and reset passwords',
      category: 'onboarding',
      videoId: 'XFY_rdCnGAI',
      level: language === 'ar' ? 'مبتدئ' : 'Beginner'
    },
    {
      id: 3,
      title: language === 'ar' ? 'خطأ - غير قادر على إرسال رسالة' : 'ERROR - Unable to Send a Message',
      description: language === 'ar' ? 'حل مشكلة عدم القدرة على إرسال الرسائل' : 'Solving message sending issues',
      category: 'onboarding',
      videoId: 'IqpGtjU-mUM',
      level: language === 'ar' ? 'مبتدئ' : 'Beginner'
    },
    {
      id: 4,
      title: language === 'ar' ? 'تغيير كلمة المرور من قبل المدير' : 'Changing Password by Admin',
      description: language === 'ar' ? 'كيفية تغيير كلمة مرور المستخدم من قبل المدير' : 'How admin can change user passwords',
      category: 'onboarding',
      videoId: 'u4S81NK0Cfk',
      level: language === 'ar' ? 'متوسط' : 'Intermediate'
    },
    
    // Sales Management
    {
      id: 5,
      title: language === 'ar' ? 'إنشاء منتج' : 'Create a Product',
      description: language === 'ar' ? 'تعلم كيفية إنشاء وإعداد المنتجات في أودو' : 'Learn how to create and configure products in Odoo',
      category: 'sales',
      videoId: 'AxuWnWiz_HE',
      level: language === 'ar' ? 'مبتدئ' : 'Beginner'
    },
    {
      id: 6,
      title: language === 'ar' ? 'إنشاء عميل' : 'Customer Creation',
      description: language === 'ar' ? 'كيفية إضافة عملاء جدد إلى النظام' : 'How to add new customers to the system',
      category: 'sales',
      videoId: 'Ob-G3LyfHA4',
      level: language === 'ar' ? 'مبتدئ' : 'Beginner'
    },
    {
      id: 7,
      title: language === 'ar' ? 'إنشاء عميل بالعنوان الوطني' : 'Customer with National Address',
      description: language === 'ar' ? 'إنشاء عميل مع العنوان الوطني السعودي' : 'Creating customer with Saudi National Address',
      category: 'sales',
      videoId: '73_X2tE_Ceg',
      level: language === 'ar' ? 'متوسط' : 'Intermediate'
    },
    {
      id: 8,
      title: language === 'ar' ? 'إنشاء عرض أسعار' : 'Create a Quotation',
      description: language === 'ar' ? 'كيفية إنشاء وإدارة عروض الأسعار' : 'How to create and manage quotations',
      category: 'sales',
      videoId: 'jgsJ1bgvWmk',
      level: language === 'ar' ? 'مبتدئ' : 'Beginner'
    },
    {
      id: 9,
      title: language === 'ar' ? 'تحويل عرض الأسعار إلى أمر مبيعات' : 'Convert Quotation to Sales Order',
      description: language === 'ar' ? 'تحويل عروض الأسعار إلى أوامر مبيعات مؤكدة' : 'Converting quotations to confirmed sales orders',
      category: 'sales',
      videoId: '-C6-mJNvUqI',
      level: language === 'ar' ? 'متوسط' : 'Intermediate'
    },
    {
      id: 10,
      title: language === 'ar' ? 'مراجعة عرض الأسعار' : 'Revise a Quotation',
      description: language === 'ar' ? 'كيفية تعديل ومراجعة عروض الأسعار' : 'How to modify and revise quotations',
      category: 'sales',
      videoId: 'J3QGzxxWA7w',
      level: language === 'ar' ? 'متوسط' : 'Intermediate'
    },
    {
      id: 11,
      title: language === 'ar' ? 'إدارة التسليم الكامل' : 'Complete Delivery Management',
      description: language === 'ar' ? 'إدارة التسليم الكامل من أمر المبيعات' : 'Managing complete delivery from sales order',
      category: 'sales',
      videoId: 'IHdA1mZjl-4',
      level: language === 'ar' ? 'متقدم' : 'Advanced'
    },
    {
      id: 12,
      title: language === 'ar' ? 'إدارة التسليم الجزئي' : 'Partial Delivery Management',
      description: language === 'ar' ? 'كيفية إدارة التسليم الجزئي للطلبات' : 'How to manage partial delivery of orders',
      category: 'sales',
      videoId: 'dledeQ2BiFI',
      level: language === 'ar' ? 'متقدم' : 'Advanced'
    },
    {
      id: 13,
      title: language === 'ar' ? 'إنشاء تقرير المبيعات اليومي' : 'Daily Sales Report',
      description: language === 'ar' ? 'كيفية إنشاء تقارير المبيعات اليومية' : 'How to generate daily sales reports',
      category: 'sales',
      videoId: '585053CgYAA',
      level: language === 'ar' ? 'متوسط' : 'Intermediate'
    },
    
    // Accounting
    {
      id: 14,
      title: language === 'ar' ? 'إنشاء فاتورة جزئية' : 'Create Partial Invoice',
      description: language === 'ar' ? 'كيفية إنشاء فواتير جزئية' : 'How to create partial invoices',
      category: 'accounting',
      videoId: 'Mwb6goI8pLM',
      level: language === 'ar' ? 'متوسط' : 'Intermediate'
    },
    {
      id: 15,
      title: language === 'ar' ? 'إنشاء فاتورة كاملة' : 'Create Full Invoice',
      description: language === 'ar' ? 'إنشاء فواتير كاملة للطلبات' : 'Creating full invoices for orders',
      category: 'accounting',
      videoId: '_hh9Gefe0qU',
      level: language === 'ar' ? 'مبتدئ' : 'Beginner'
    },
    {
      id: 16,
      title: language === 'ar' ? 'إنشاء فاتورة مقدمة' : 'Create Advanced Invoice',
      description: language === 'ar' ? 'كيفية إنشاء فواتير مقدمة' : 'How to create advance invoices',
      category: 'accounting',
      videoId: 'q8YwcCuIt6E',
      level: language === 'ar' ? 'متقدم' : 'Advanced'
    },
    {
      id: 17,
      title: language === 'ar' ? 'تسجيل دفعة' : 'Register Payment',
      description: language === 'ar' ? 'كيفية تسجيل المدفوعات في النظام' : 'How to register payments in the system',
      category: 'accounting',
      videoId: '1jDgsqIejb4',
      level: language === 'ar' ? 'مبتدئ' : 'Beginner'
    },
    {
      id: 18,
      title: language === 'ar' ? 'إضافة بنك وحساب بنكي' : 'Add Bank and Bank Account',
      description: language === 'ar' ? 'إعداد البنوك والحسابات البنكية' : 'Setting up banks and bank accounts',
      category: 'accounting',
      videoId: '0OwQx29y7yY',
      level: language === 'ar' ? 'متوسط' : 'Intermediate'
    },
    
    // Purchasing
    {
      id: 19,
      title: language === 'ar' ? 'إنشاء مورد ومنتج' : 'Create Vendor and Product',
      description: language === 'ar' ? 'كيفية إضافة موردين ومنتجات جديدة' : 'How to add vendors and new products',
      category: 'purchasing',
      videoId: 'i4rmwJbM4Xo',
      level: language === 'ar' ? 'مبتدئ' : 'Beginner'
    },
    {
      id: 20,
      title: language === 'ar' ? 'إنشاء طلب شراء' : 'Create Purchase Request',
      description: language === 'ar' ? 'كيفية إنشاء طلبات الشراء' : 'How to create purchase requests',
      category: 'purchasing',
      videoId: '-FahuR7DUq4',
      level: language === 'ar' ? 'متوسط' : 'Intermediate'
    },
    {
      id: 21,
      title: language === 'ar' ? 'إنشاء أمر شراء' : 'Create Purchase Order',
      description: language === 'ar' ? 'إنشاء وإدارة أوامر الشراء' : 'Creating and managing purchase orders',
      category: 'purchasing',
      videoId: 'zxWrWmMaDME',
      level: language === 'ar' ? 'متوسط' : 'Intermediate'
    },
    {
      id: 22,
      title: language === 'ar' ? 'إنشاء طلب عرض أسعار' : 'Create RFQ',
      description: language === 'ar' ? 'كيفية إنشاء طلبات عروض الأسعار' : 'How to create request for quotations',
      category: 'purchasing',
      videoId: 'l3Uy4HQWQrM',
      level: language === 'ar' ? 'متوسط' : 'Intermediate'
    },
    
    // Inventory
    {
      id: 23,
      title: language === 'ar' ? 'إضافة كمية للمنتجات' : 'Add Product Quantity',
      description: language === 'ar' ? 'كيفية إضافة كمية للمنتجات في المخزون' : 'How to add quantity to products in inventory',
      category: 'inventory',
      videoId: 'eL8IgBhI7Eg',
      level: language === 'ar' ? 'مبتدئ' : 'Beginner'
    },
    {
      id: 24,
      title: language === 'ar' ? 'إضافة كمية بالجملة' : 'Bulk Add Product Quantity',
      description: language === 'ar' ? 'إضافة كميات كبيرة من المنتجات دفعة واحدة' : 'Adding bulk quantities of products at once',
      category: 'inventory',
      videoId: 'HRc7QmAj27U',
      level: language === 'ar' ? 'متقدم' : 'Advanced'
    },
    {
      id: 25,
      title: language === 'ar' ? 'قائمة المواد' : 'Bill of Materials',
      description: language === 'ar' ? 'إنشاء وإدارة قوائم المواد' : 'Creating and managing bills of materials',
      category: 'inventory',
      videoId: 'w_7JO6WQl4A',
      level: language === 'ar' ? 'متقدم' : 'Advanced'
    },
    
    // General Features
    {
      id: 26,
      title: language === 'ar' ? 'إرفاق مستندات داعمة' : 'Attach Support Documents',
      description: language === 'ar' ? 'كيفية إرفاق المستندات في أودو' : 'How to attach documents in Odoo',
      category: 'general',
      videoId: 'YFdPlfrn65U',
      level: language === 'ar' ? 'مبتدئ' : 'Beginner'
    },
    {
      id: 27,
      title: language === 'ar' ? 'جدولة نشاط' : 'Schedule an Activity',
      description: language === 'ar' ? 'كيفية جدولة الأنشطة والمهام' : 'How to schedule activities and tasks',
      category: 'general',
      videoId: 't8fBHrlbslI',
      level: language === 'ar' ? 'مبتدئ' : 'Beginner'
    },
    {
      id: 28,
      title: language === 'ar' ? 'طباعة مستندات متعددة' : 'Print Multiple Documents',
      description: language === 'ar' ? 'طباعة عدة مستندات في آن واحد' : 'Printing multiple documents at once',
      category: 'general',
      videoId: 'LvoXcXoB3S4',
      level: language === 'ar' ? 'متوسط' : 'Intermediate'
    },
    {
      id: 29,
      title: language === 'ar' ? 'كيفية استخدام البحث' : 'How to Use Search',
      description: language === 'ar' ? 'استخدام خاصية البحث بفعالية' : 'Using search feature effectively',
      category: 'general',
      videoId: 'y8QzAkArIM8',
      level: language === 'ar' ? 'مبتدئ' : 'Beginner'
    },
    {
      id: 30,
      title: language === 'ar' ? 'كيفية استخدام التجميع' : 'How to Use Group By',
      description: language === 'ar' ? 'استخدام خاصية التجميع لتنظيم البيانات' : 'Using group by feature to organize data',
      category: 'general',
      videoId: '-gjmqG6qFB8',
      level: language === 'ar' ? 'مبتدئ' : 'Beginner'
    },
    {
      id: 31,
      title: language === 'ar' ? 'كيفية استخدام المرشحات' : 'How to Use Filters',
      description: language === 'ar' ? 'استخدام المرشحات لتصفية البيانات' : 'Using filters to refine data',
      category: 'general',
      videoId: 'ldxDFrZu2hk',
      level: language === 'ar' ? 'مبتدئ' : 'Beginner'
    },
    {
      id: 32,
      title: language === 'ar' ? 'كيفية استخدام لوحة البيانات' : 'How to Use Dashboard',
      description: language === 'ar' ? 'استخدام لوحة البيانات لتحليل المعلومات' : 'Using dashboard for data analysis',
      category: 'general',
      videoId: 'mnlvknw7RWY',
      level: language === 'ar' ? 'متقدم' : 'Advanced'
    },
    {
      id: 33,
      title: language === 'ar' ? 'إنشاء قائمة أسعار للطلبات' : 'Creating Order Line Pricelist',
      description: language === 'ar' ? 'كيفية إنشاء وإدارة قوائم الأسعار للطلبات' : 'How to create and manage order line pricelists',
      category: 'sales',
      videoId: '383Gk0QliHI',
      level: language === 'ar' ? 'متقدم' : 'Advanced'
    },
    {
      id: 34,
      title: language === 'ar' ? 'حجز رسوم مخصصة' : 'Booking Custom Charges',
      description: language === 'ar' ? 'كيفية حجز وإدارة الرسوم المخصصة' : 'How to book and manage custom charges',
      category: 'accounting',
      videoId: 'pRs1bwQ5l70',
      level: language === 'ar' ? 'متقدم' : 'Advanced'
    },
    {
      id: 35,
      title: language === 'ar' ? 'تحديث أسعار العملات' : 'Updating Currency Rates',
      description: language === 'ar' ? 'كيفية تحديث أسعار صرف العملات' : 'How to update currency exchange rates',
      category: 'accounting',
      videoId: 'tKMPuUWBVEc',
      level: language === 'ar' ? 'متوسط' : 'Intermediate'
    },
    {
      id: 36,
      title: language === 'ar' ? 'إنشاء مذكرة ائتمان بدون فاتورة' : 'Create Credit Note Without Invoice',
      description: language === 'ar' ? 'إنشاء مذكرة ائتمان بدون وجود فاتورة مسبقة' : 'Creating credit note without prior existence of invoice',
      category: 'accounting',
      videoId: 'Sag8hbaKFPI',
      level: language === 'ar' ? 'متقدم' : 'Advanced'
    },
    {
      id: 37,
      title: language === 'ar' ? 'إنشاء فاتورة مقدمة وخصمها' : 'Create Advance Invoice and Deduction',
      description: language === 'ar' ? 'إنشاء فاتورة مقدمة وخصمها في الفاتورة اللاحقة' : 'Creating advance invoice and its deduction in subsequent invoice',
      category: 'accounting',
      videoId: 'lF9Ljg-9aBE',
      level: language === 'ar' ? 'متقدم' : 'Advanced'
    },
    {
      id: 38,
      title: language === 'ar' ? 'تسجيل مصاريف الشركة' : 'Register Company Expenses',
      description: language === 'ar' ? 'كيفية تسجيل مصاريف الشركة في النظام' : 'How to register company expenses in the system',
      category: 'accounting',
      videoId: 'auJR8D-5a2c',
      level: language === 'ar' ? 'متوسط' : 'Intermediate'
    },
    {
      id: 39,
      title: language === 'ar' ? 'إنشاء حساب نقدي' : 'Create Cash Account',
      description: language === 'ar' ? 'كيفية إنشاء وإدارة الحسابات النقدية' : 'How to create and manage cash accounts',
      category: 'accounting',
      videoId: 'fdi9fmumGYM',
      level: language === 'ar' ? 'متوسط' : 'Intermediate'
    },
    {
      id: 40,
      title: language === 'ar' ? 'تسجيل مدفوعات العملاء والتسوية' : 'Register Customer Payments and Reconciliation',
      description: language === 'ar' ? 'تسجيل مدفوعات العملاء وطرق التسوية' : 'Registering customer payments and reconciliation methods',
      category: 'accounting',
      videoId: 'o5uBpBXaoLY',
      level: language === 'ar' ? 'متقدم' : 'Advanced'
    },
    {
      id: 41,
      title: language === 'ar' ? 'خصم الفاتورة المقدمة في الفاتورة المقابلة' : 'Deduction of Advance Invoice',
      description: language === 'ar' ? 'خصم الفاتورة المقدمة في الفاتورة المقابلة' : 'Deduction of advance invoice in corresponding invoice',
      category: 'accounting',
      videoId: 'zzIyzwzLJWw',
      level: language === 'ar' ? 'متقدم' : 'Advanced'
    },
    {
      id: 42,
      title: language === 'ar' ? 'إنشاء قائمة أسعار المورد' : 'Create Purchase Vendor Pricelist',
      description: language === 'ar' ? 'إنشاء وإدارة قوائم أسعار الموردين' : 'Creating and managing vendor pricelists',
      category: 'purchasing',
      videoId: 'mzSTqLqZt5Q',
      level: language === 'ar' ? 'متقدم' : 'Advanced'
    },
    {
      id: 43,
      title: language === 'ar' ? 'مراجعة أمر الشراء' : 'Revise Purchase Order',
      description: language === 'ar' ? 'كيفية مراجعة وتعديل أوامر الشراء' : 'How to revise and modify purchase orders',
      category: 'purchasing',
      videoId: '7o2rDcIWcEQ',
      level: language === 'ar' ? 'متوسط' : 'Intermediate'
    },
    {
      id: 44,
      title: language === 'ar' ? 'تكرار السجلات' : 'Duplicate Records',
      description: language === 'ar' ? 'تكرار السجلات (أوامر الشراء، المبيعات، العروض، إلخ)' : 'Duplicating records (PO, PR, SO, Quotation, etc.)',
      category: 'general',
      videoId: 'yWtfH-nV1OI',
      level: language === 'ar' ? 'مبتدئ' : 'Beginner'
    },
    {
      id: 45,
      title: language === 'ar' ? 'أرشفة وإلغاء أرشفة السجلات' : 'Archive/Unarchive Records',
      description: language === 'ar' ? 'أرشفة وإلغاء أرشفة السجلات (المنتجات، العملاء، الموردين)' : 'Archiving and unarchiving records (Products, Customers, Vendors)',
      category: 'general',
      videoId: 'iYMGyXz_xws',
      level: language === 'ar' ? 'متوسط' : 'Intermediate'
    },
    {
      id: 46,
      title: language === 'ar' ? 'كيفية استخدام المفضلة' : 'How to Use Favorites',
      description: language === 'ar' ? 'استخدام خاصية المفضلة لحفظ طرق العرض' : 'Using favorites feature to save views',
      category: 'general',
      videoId: 'MjbpHIO_FMw',
      level: language === 'ar' ? 'مبتدئ' : 'Beginner'
    },
    {
      id: 47,
      title: language === 'ar' ? 'عرض توضيحي لحل الفوترة' : 'Invoicing Solution Demo',
      description: language === 'ar' ? 'عرض توضيحي شامل لحل الفوترة في أودو' : 'Comprehensive demo of Odoo invoicing solution',
      category: 'accounting',
      videoId: 'rsIrqPGmToc',
      level: language === 'ar' ? 'متوسط' : 'Intermediate'
    },
    {
      id: 48,
      title: language === 'ar' ? 'إنشاء فاتورة أولية' : 'Create Proforma Invoice',
      description: language === 'ar' ? 'كيفية إنشاء فاتورة أولية للعملاء' : 'How to create proforma invoice for customers',
      category: 'accounting',
      videoId: 'gsey11m7_Xw',
      level: language === 'ar' ? 'متوسط' : 'Intermediate'
    },
    {
      id: 49,
      title: language === 'ar' ? 'إنشاء فاتورة مقدمة 100%' : 'Create 100% Advanced Invoice',
      description: language === 'ar' ? 'إنشاء فاتورة مقدمة بنسبة 100%' : 'Creating 100% advance invoice',
      category: 'accounting',
      videoId: 'XwJVRrB80dQ',
      level: language === 'ar' ? 'متقدم' : 'Advanced'
    }
  ];

  const filteredVideos = trainingVideos.filter(video => {
    const matchesCategory = selectedCategory === 'all' || video.category === selectedCategory;
    const matchesSearch = video.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         video.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const VideoCard = ({ video }: { video: any }) => (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative">
        <iframe
          className="w-full h-48"
          src={`https://www.youtube.com/embed/${video.videoId}`}
          title={video.title}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
        <div className="absolute bottom-2 right-2 bg-black bg-opacity-75 text-white text-xs px-2 py-1 rounded">
          <Clock className="inline w-3 h-3 mr-1" />
          {video.duration}
        </div>
      </div>
      <div className={`p-4 ${language === 'ar' ? 'text-right' : ''}`}>
        <h3 className={`font-bold text-lg mb-2 line-clamp-2 ${language === 'ar' ? 'text-right' : ''}`}>
          {video.title}
        </h3>
        <p className={`text-gray-600 text-sm mb-3 line-clamp-2 ${language === 'ar' ? 'text-right' : ''}`}>
          {video.description}
        </p>
        <div className={`flex items-center justify-between text-xs text-gray-500 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
          <span className={`bg-blue-100 text-blue-800 px-2 py-1 rounded ${language === 'ar' ? 'text-right' : ''}`}>
            {video.level}
          </span>
          <span className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
            <Users className="w-3 h-3 mr-1" />
            {video.views} {language === 'ar' ? 'مشاهدة' : 'views'}
          </span>
        </div>
      </div>
    </div>
  );

  const trainingSchema = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    "name": "Odoo Training Videos",
    "description": "Comprehensive Odoo ERP training video library for businesses in Saudi Arabia",
    "provider": {
      "@type": "Organization",
      "name": "Accurate Management System",
      "url": "https://accurates.com.sa"
    },
    "inLanguage": ["ar", "en"],
    "educationalUse": "Training",
    "audience": {
      "@type": "Audience",
      "audienceType": "Business professionals and IT administrators"
    }
  };

  return (
    <>
      <SEO 
        title={language === 'ar' 
          ? "فيديوهات تدريب أودو - تعلم أودو باللغة العربية"
          : "Odoo Training Videos - Learn Odoo in Arabic and English"
        }
        description={language === 'ar'
          ? "مكتبة شاملة من فيديوهات التدريب على أودو باللغتين العربية والإنجليزية. تعلم جميع وحدات أودو مع خبرائنا المعتمدين."
          : "Comprehensive library of Odoo training videos in Arabic and English. Learn all Odoo modules with our certified experts."
        }
        keywords={[
          "Odoo training videos",
          "Odoo tutorial Arabic", 
          "فيديوهات تدريب أودو",
          "شرح أودو بالعربي",
          "Odoo modules training",
          "ERP training videos",
          "Odoo user guide videos"
        ]}
        structuredData={trainingSchema}
      />
      
      <main>
        {/* Hero Section */}
        <section className="relative py-16 bg-gradient-to-r from-blue-50 to-indigo-100">
          <div className={`container mx-auto px-4 ${language === 'ar' ? 'rtl' : ''}`}>
            <div className="max-w-4xl mx-auto text-center">
              <div className="flex justify-center mb-6">
                <GraduationCap className="w-16 h-16 text-primary" />
              </div>
              <h1 className={`text-4xl font-black text-[#000000] mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' 
                  ? "تدريب المستخدمين ودعم أودو"
                  : "Odoo User Training and Support"
                }
              </h1>
              <p className={`text-lg mb-8 max-w-3xl mx-auto ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? "مرحباً بكم في صفحة فيديوهات التدريب والوثائق الخاصة بأودو! نحن ندرك أن إتقان برنامج مثل أودو يمكن أن يكون تحدياً، حيث يستوعب المستخدمون عادة ما بين 20 إلى 40% فقط خلال جلسات التدريب. لسد هذه الفجوة، نقدم وثائق شاملة وفيديوهات داعمة تغطي السيناريوهات المختلفة التي قد تواجهونها في الاستخدام اليومي لأودو."
                  : "Welcome to our Odoo training videos and documentation page! We understand that mastering a software like Odoo ERP can be challenging, with users typically grasping only 20 to 40% during training sessions. To bridge this gap, we offer comprehensive documentation and supporting videos. These resources cover various scenarios encountered in your day-to-day use of Odoo, empowering you to efficiently navigate its functionalities."
                }
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button asChild size="lg" className="rounded-full">
                  <Link href={`${language === 'ar' ? '/ar' : ''}/contact`}>
                    {language === 'ar' ? "طلب تدريب مخصص" : "Request Custom Training"}
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="rounded-full">
                  <Link href={`${language === 'ar' ? '/ar' : ''}/services/odoo-support`}>
                    {language === 'ar' ? "دعم أودو" : "Odoo Support"}
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Search and Filter Section */}
        <section className="py-8 bg-white border-b">
          <div className={`container mx-auto px-4 ${language === 'ar' ? 'rtl' : ''}`}>
            <div className="max-w-4xl mx-auto">
              <div className="flex flex-col md:flex-row gap-4 mb-6">
                {/* Search Input */}
                <div className="relative flex-1">
                  <Search className={`absolute top-3 w-5 h-5 text-gray-400 ${language === 'ar' ? 'right-3' : 'left-3'}`} />
                  <input
                    type="text"
                    placeholder={language === 'ar' ? 'ابحث في الفيديوهات...' : 'Search videos...'}
                    className={`w-full py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary ${language === 'ar' ? 'pr-10 text-right' : 'pl-10'}`}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                
                {/* Category Filter */}
                <div className="flex items-center gap-2">
                  <Filter className="w-5 h-5 text-gray-500" />
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className={`py-3 px-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary ${language === 'ar' ? 'text-right' : ''}`}
                  >
                    {categories.map(category => (
                      <option key={category.id} value={category.id}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              
              {/* Results Count */}
              <p className={`text-gray-600 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' 
                  ? `عرض ${filteredVideos.length} فيديو${filteredVideos.length !== 1 ? 'هات' : ''}`
                  : `Showing ${filteredVideos.length} video${filteredVideos.length !== 1 ? 's' : ''}`
                }
              </p>
            </div>
          </div>
        </section>

        {/* Videos Grid Section */}
        <section className="py-16 bg-gray-50">
          <div className={`container mx-auto px-4 ${language === 'ar' ? 'rtl' : ''}`}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredVideos.map((video) => (
                <VideoCard key={video.id} video={video} />
              ))}
            </div>
            
            {filteredVideos.length === 0 && (
              <div className="text-center py-12">
                <Video className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-600 mb-2">
                  {language === 'ar' ? 'لا توجد فيديوهات' : 'No videos found'}
                </h3>
                <p className="text-gray-500">
                  {language === 'ar' 
                    ? 'جرب تغيير مرشحات البحث أو الفئة'
                    : 'Try changing your search filters or category'
                  }
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Training Benefits Section */}
        <section className="py-16 bg-white">
          <div className={`container mx-auto px-4 ${language === 'ar' ? 'rtl' : ''}`}>
            <h2 className={`text-3xl font-black text-[#000000] mb-12 text-center ${language === 'ar' ? 'text-right' : ''}`}>
              {language === 'ar' ? "لماذا تختار فيديوهات التدريب لدينا؟" : "Why Choose Our Training Videos?"}
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className={`text-center ${language === 'ar' ? 'text-right' : ''}`}>
                <div className="bg-primary/10 p-4 rounded-full w-fit mb-6 mx-auto">
                  <CheckCircle className="w-8 h-8 text-primary" />
                </div>
                <h3 className={`text-xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "محتوى باللغة العربية" : "Arabic Content"}
                </h3>
                <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? "فيديوهات تدريبية شاملة باللغة العربية لفهم أفضل وأعمق"
                    : "Comprehensive training videos in Arabic for better understanding"
                  }
                </p>
              </div>
              
              <div className={`text-center ${language === 'ar' ? 'text-right' : ''}`}>
                <div className="bg-primary/10 p-4 rounded-full w-fit mb-6 mx-auto">
                  <Award className="w-8 h-8 text-primary" />
                </div>
                <h3 className={`text-xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "خبراء معتمدون" : "Certified Experts"}
                </h3>
                <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? "تدريب من خبراء أودو معتمدين مع سنوات من الخبرة العملية"
                    : "Training from certified Odoo experts with years of practical experience"
                  }
                </p>
              </div>
              
              <div className={`text-center ${language === 'ar' ? 'text-right' : ''}`}>
                <div className="bg-primary/10 p-4 rounded-full w-fit mb-6 mx-auto">
                  <BookOpen className="w-8 h-8 text-primary" />
                </div>
                <h3 className={`text-xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "تعلم تفاعلي" : "Interactive Learning"}
                </h3>
                <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? "محتوى تفاعلي منظم حسب المستوى والوحدة لتجربة تعلم متكاملة"
                    : "Interactive content organized by level and module for comprehensive learning"
                  }
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-primary/10 to-purple-100">
          <div className={`container mx-auto px-4 ${language === 'ar' ? 'rtl' : ''}`}>
            <div className="max-w-3xl mx-auto text-center">
              <h2 className={`text-3xl font-black text-[#000000] mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' 
                  ? "تحتاج مساعدة إضافية؟"
                  : "Need Additional Help?"
                }
              </h2>
              <p className={`text-lg mb-8 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? "إلى جانب فيديوهات التدريب، نقدم جلسات تدريبية مباشرة ودعم فني مخصص لضمان نجاح تطبيق أودو في شركتك"
                  : "In addition to training videos, we offer live training sessions and dedicated technical support to ensure successful Odoo implementation in your company"
                }
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button asChild size="lg" className="rounded-full">
                  <Link href={`${language === 'ar' ? '/ar' : ''}/contact`}>
                    {language === 'ar' ? "طلب تدريب مباشر" : "Request Live Training"}
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="rounded-full">
                  <Link href={`${language === 'ar' ? '/ar' : ''}/services/odoo-support`}>
                    {language === 'ar' ? "دعم أودو" : "Odoo Support"}
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}