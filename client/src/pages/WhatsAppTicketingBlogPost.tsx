import { useState, useEffect } from "react";
import { SEO } from "@/components/shared/SEO";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import { 
  Calendar, 
  Clock, 
  User, 
  Linkedin, 
  Mail, 
  Share2, 
  ChevronRight, 
  Copy, 
  X, 
  Phone, 
  Twitter,
  MessageCircle,
  Zap,
  Users
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useHreflang } from "@/hooks/useHreflang";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog";
import { initImageOptimizations } from "@/utils/imageOptimization";
import bannerPath from "@assets/Accurates_Banners_1765005491907.png";
import thumbnailPath from "@assets/Accurates_Thumbnails_1765005491908.png";
import traditionalVsWhatsAppPath from "@assets/Traditional_Channel_vs_Whatsapp_Ticketing_Infographic_1765131307150.png";
import ingredientsPath from "@assets/Ingredients_for_a_Whatsapp_System_1765131307148.png";

export default function WhatsAppTicketingBlogPost() {
  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const { language } = useLanguage();
  const hreflangLinks = useHreflang();
  
  useEffect(() => {
    // Initialize image optimizations on component mount
    initImageOptimizations();
  }, []);
  
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const blogTitle = language === 'ar' 
    ? "محادثات حقيقية، مساعدة حقيقية: لماذا تطبيق WhatsApp للتذاكر أمر منطقي"
    : "Real Conversations, Real Help: Why WhatsApp Ticketing Just Makes Sense";
  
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
    window.open(`https://wa.me/966536326303?text=${encodeURIComponent(`${blogTitle}: ${currentUrl}`)}`, '_blank');
  };
  
  const handleCall = () => {
    window.open('tel:+966536326303', '_self');
  };

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": blogTitle,
    "description": language === 'ar'
      ? "اكتشف قوة نظام تذاكر WhatsApp: تحويل المحادثات العادية إلى تذاكر دعم احترافية منظمة. تحسين خدمة العملاء مع الكفاءة."
      : "Discover the power of WhatsApp Ticketing: Turn casual conversations into organized support tickets. Improve customer service with efficiency.",
    "image": bannerPath,
    "author": {
      "@type": "Person",
      "name": "Abin CI",
      "jobTitle": language === 'ar'
        ? "متخصص تطبيقات الويب المخصصة / استشاري Odoo الوظيفي"
        : "Custom Web App Specialist / Odoo Implementation Functional Consultant",
      "worksFor": {
        "@type": "Organization",
        "name": language === 'ar' ? "أنظمة الإدارة الدقيقة" : "Accurate Management Systems"
      }
    },
    "publisher": {
      "@type": "Organization",
      "name": language === 'ar' ? "أنظمة الإدارة الدقيقة" : "Accurate Management Systems",
      "logo": {
        "@type": "ImageObject",
        "url": "https://accurates.com.sa/logo.png"
      }
    },
    "datePublished": "2025-12-06",
    "dateModified": "2025-12-06"
  };

  return (
    <>
      <SEO
        title={language === 'ar' 
          ? "محادثات حقيقية، مساعدة حقيقية: WhatsApp للتذاكر | Accurates"
          : "Real Conversations, Real Help: WhatsApp Ticketing | Accurates"
        }
        description={language === 'ar'
          ? "نظام تذاكر WhatsApp المتقدم: حول رسائل العملاء إلى تذاكر منظمة. تحسين الكفاءة والاستجابة بسرعة. دليل شامل للشركات السعودية."
          : "Advanced WhatsApp Ticketing System: Convert customer messages into organized tickets. Improve efficiency and respond faster. Complete guide for Saudi businesses."
        }
      />
      <script type="application/ld+json">
        {JSON.stringify(structuredData)}
      </script>

      <main className={language === 'ar' ? 'rtl' : 'ltr'}>
        {/* Banner Section */}
        <section className="relative w-full h-[400px] md:h-[500px] overflow-hidden">
          <img 
            src={bannerPath} 
            alt={language === 'ar' ? "نظام تذاكر WhatsApp" : "WhatsApp Ticketing System"}
            className="w-full h-full object-cover"
            loading="eager"
            decoding="async"
          />
        </section>

        {/* Header Section */}
        <section className="py-12 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <div className={`flex flex-wrap items-center gap-3 mb-3 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                <span className="inline-block bg-primary/10 text-primary text-sm px-3 py-1 rounded-full font-black">
                  {language === 'ar' ? 'دعم العملاء' : 'Customer Support'}
                </span>
                <div className={`flex items-center text-gray-500 text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Calendar className={`h-4 w-4 ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                  <span>{language === 'ar' ? '6 ديسمبر 2025' : 'December 6, 2025'}</span>
                </div>
                <div className={`flex items-center text-gray-500 text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Clock className={`h-4 w-4 ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                  <span>{language === 'ar' ? '8 دقائق قراءة' : '8 min read'}</span>
                </div>
              </div>
              
              <h1 className={`text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 mb-4 leading-tight ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? "محادثات حقيقية، مساعدة حقيقية: لماذا تطبيق WhatsApp للتذاكر أمر منطقي"
                  : "Real Conversations, Real Help: Why WhatsApp Ticketing Just Makes Sense"
                }
              </h1>
              
              <p className={`text-lg md:text-xl text-gray-600 mb-6 leading-relaxed ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? 'حول محادثات العملاء إلى تذاكر دعم منظمة واحترافية. الطريقة البسيطة لتحسين كفاءة خدمة العملاء باستخدام WhatsApp.'
                  : 'Transform your customer support with WhatsApp Ticketing. Organize customer conversations into traceable, professional support tickets. The simple way to improve customer service efficiency.'
                }
              </p>

              <div className={`flex items-center gap-4 mb-6 p-4 bg-gray-50 rounded-lg ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
                  <User className="w-8 h-8 text-gray-500" />
                </div>
                <div>
                  <h3 className="font-black text-lg">
                    Abin CI
                  </h3>
                  <p className="text-gray-600 text-sm mb-1">
                    {language === 'ar' 
                      ? 'متخصص تطبيقات الويب المخصصة / استشاري Odoo الوظيفي | أنظمة الإدارة الدقيقة'
                      : 'Custom Web App Specialist / Odoo Implementation Functional Consultant | Accurate Management Systems'
                    }
                  </p>
                  <div className={`flex items-center gap-3 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <a href="https://wa.me/966536326303" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-primary">
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488z"/>
                      </svg>
                    </a>
                    <a href="mailto:info@accurates.com.sa" className="text-gray-600 hover:text-primary">
                      <Mail className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Share Section */}
              <div className={`flex items-center gap-3 pb-6 border-b ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                <span className="text-sm font-semibold text-gray-600">{language === 'ar' ? 'مشاركة:' : 'Share:'}</span>
                <Popover open={shareOpen} onOpenChange={setShareOpen}>
                  <PopoverTrigger asChild>
                    <Button variant="outline" size="sm" className={language === 'ar' ? 'flex-row-reverse' : ''}>
                      <Share2 className={`w-4 h-4 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      {language === 'ar' ? 'مشاركة' : 'Share'}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-48" align={language === 'ar' ? 'end' : 'start'}>
                    <div className="flex flex-col gap-2">
                      <Button variant="ghost" size="sm" onClick={shareViaTwitter} className={`justify-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                        <Twitter className="w-4 h-4 mr-2" />
                        {language === 'ar' ? 'تويتر' : 'Twitter'}
                      </Button>
                      <Button variant="ghost" size="sm" onClick={shareViaLinkedIn} className={`justify-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                        <Linkedin className="w-4 h-4 mr-2" />
                        {language === 'ar' ? 'لينكدإن' : 'LinkedIn'}
                      </Button>
                      <Button variant="ghost" size="sm" onClick={shareViaWhatsApp} className={`justify-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                        <MessageCircle className="w-4 h-4 mr-2" />
                        {language === 'ar' ? 'واتس آب' : 'WhatsApp'}
                      </Button>
                      <Button variant="ghost" size="sm" onClick={shareViaEmail} className={`justify-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                        <Mail className="w-4 h-4 mr-2" />
                        {language === 'ar' ? 'بريد إلكتروني' : 'Email'}
                      </Button>
                      <Button variant="ghost" size="sm" onClick={handleCall} className={`justify-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                        <Phone className="w-4 h-4 mr-2" />
                        {language === 'ar' ? 'اتصال' : 'Call'}
                      </Button>
                      <Button variant="ghost" size="sm" onClick={handleCopyLink} className={`justify-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                        <Copy className={`w-4 h-4 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                        {copied ? (language === 'ar' ? 'تم النسخ!' : 'Copied!') : (language === 'ar' ? 'نسخ الرابط' : 'Copy Link')}
                      </Button>
                    </div>
                  </PopoverContent>
                </Popover>
              </div>

              {/* Table of Contents */}
              <Card className="mt-8">
                <CardContent className="p-6">
                  <h3 className={`font-black text-lg mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? "محتويات المقالة" : "Table of Contents"}
                  </h3>
                  <ul className={`space-y-2 ${language === 'ar' ? 'text-right' : ''}`}>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      <a href="#problem" className="hover:text-primary transition-colors">
                        {language === 'ar' ? "المشكلة مع الدعم القديم" : "The Problem with Old-School Support"}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      <a href="#how-it-works" className="hover:text-primary transition-colors">
                        {language === 'ar' ? "كيف يعمل النظام" : "How It Works"}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      <a href="#benefits" className="hover:text-primary transition-colors">
                        {language === 'ar' ? "الفوائس الرئيسية" : "Key Benefits"}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      <a href="#features" className="hover:text-primary transition-colors">
                        {language === 'ar' ? "المميزات الأساسية" : "Essential Features"}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      <a href="#conclusion" className="hover:text-primary transition-colors">
                        {language === 'ar' ? "الخلاصة" : "Conclusion"}
                      </a>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Blog Content */}
        <section className="py-8">
          <div className="container mx-auto px-4">
            <div className={`max-w-4xl mx-auto prose prose-lg ${language === 'ar' ? 'prose-rtl' : ''}`}>
              
              {/* Introduction */}
              <div id="introduction" className="mb-12">
                <p className={`text-lg text-gray-700 leading-relaxed mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? "في عالم اليوم سريع الخطى، يكره الناس الانتظار. يتوقعون إجابات سريعة وخدمة شخصية من العلامات التجارية التي يتعاملون معها. إذا كان دعم العملاء لديك لا يزال يعتمد على رسائل البريد الإلكترونية البطيئة أو موسيقى الانتظار، فأنت تفقد الكثير. إن أبسط وأكثر الطرق فعالية لمساعدة عملائك هي استخدام التطبيق الذي يتحققون منه مائة مرة في اليوم: WhatsApp."
                    : "In today's fast-paced world, people hate waiting. They expect quick answers and personalized service from the brands they buy from. If your customer support still relies on slow emails or hold music, you're missing out. The simplest, most effective way to help your customers is by using the app they already check a hundred times a day: WhatsApp."
                  }
                </p>
                <p className={`text-lg text-gray-700 leading-relaxed mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? "هذه هي قوة نظام تذاكر WhatsApp المتقدم. تعرف على كيفية "
                    : "This is the power of WhatsApp Ticketing. Learn how "
                  }
                  <Link to={language === 'ar' ? '/ar/custom-web-apps/whatsapp-ticket-system' : '/custom-web-apps/whatsapp-ticket-system'} className="text-primary font-semibold hover:underline">
                    {language === 'ar' ? "تطبيقات الويب المخصصة تحول الدعم" : "custom applications transform support"}
                  </Link>
                  {language === 'ar' ? " للشركات السعودية." : " for Saudi businesses."}
                </p>
              </div>

              {/* Problem Section */}
              <h2 id="problem" className={`font-black text-3xl text-[#000000] mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? "المشكلة مع الدعم القديم" : "The Problem with Old-School Support"}
              </h2>
              <p className={`text-lg text-gray-700 leading-relaxed mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? "فكر في تجربتك الخاصة. عندما تكون لديك سؤال سريع، لا تريد البحث عن عنوان بريد إلكتروني أو الجلوس في الانتظار. تريد إرسال رسالة نصية سريعة والحصول على رد."
                  : "Think about your own experience. When you have a quick question, you don't want to dig up an email address or sit on hold. You want to send a quick text and get a response."
                }
              </p>
              <Card className="mb-6 bg-red-50">
                <CardContent className="p-6">
                  <h3 className={`font-black text-xl mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? "طرق الدعم التقليدية تخلق قطيعة:" : "Traditional support methods create a disconnect:"}
                  </h3>
                  <ul className={`space-y-2 text-gray-700 ${language === 'ar' ? 'text-right list-inside' : 'ml-6'}`}>
                    <li><span className="font-semibold">{language === 'ar' ? 'البريد الإلكتروني:' : 'Email:'}</span> {language === 'ar' ? 'بطيء وغالباً ما يشعر بأنه رسمي.' : 'is slow and often feels formal.'}</li>
                    <li><span className="font-semibold">{language === 'ar' ? 'الهاتف:' : 'Phone:'}</span> {language === 'ar' ? 'يجبر كلاكما على إسقاط كل شيء والحديث الآن.' : 'forces both you and the customer to drop everything and talk right now.'}</li>
                    <li><span className="font-semibold">{language === 'ar' ? 'الدردشة المباشرة:' : 'Live Chat:'}</span> {language === 'ar' ? 'جيدة، لكن المحادثة تختفي في اللحظة التي يغلقون فيها الموقع.' : 'is okay, but the conversation disappears the second they close the website.'}</li>
                  </ul>
                </CardContent>
              </Card>

              {/* Visual Comparison */}
              <div className="mb-12">
                <Dialog>
                  <DialogTrigger asChild>
                    <img 
                      src={traditionalVsWhatsAppPath}
                      alt={language === 'ar' ? "المقارنة بين القنوات التقليدية وWhatsApp" : "Traditional Channels vs WhatsApp Ticketing"}
                      className="w-full h-auto rounded-lg shadow-md cursor-pointer hover:opacity-90 transition-opacity mb-4"
                      loading="lazy"
                      decoding="async"
                    />
                  </DialogTrigger>
                  <DialogContent className="max-w-5xl">
                    <img src={traditionalVsWhatsAppPath} alt="Comparison" className="w-full h-auto" loading="lazy" decoding="async" />
                  </DialogContent>
                </Dialog>
              </div>

              {/* How It Works */}
              <h2 id="how-it-works" className={`font-black text-3xl text-[#000000] mb-6 mt-8 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? "كيف يعمل (ولماذا هو أفضل)" : "How It Works (And Why It's Better)"}
              </h2>
              <p className={`text-lg text-gray-700 leading-relaxed mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? "نظام تذاكر WhatsApp ليس مجرد تثبيت تطبيق WhatsApp Business. إنه نظام متكامل يحول تلقائياً كل رسالة عميل إلى تذكرة دعم قابلة للتتبع داخل منصة مركز المساعدة الخاصة بشركتك."
                  : "WhatsApp Ticketing isn't just installing the WhatsApp Business app. It's an integrated system that automatically turns every customer message into a traceable support ticket inside your company's helpdesk platform."
                }
              </p>

              {/* Benefits */}
              <h3 id="benefits" className={`font-black text-2xl text-[#000000] mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? "لماذا هذا مهم لفريقك وعملائك:" : "Why That Matters for Your Team and Customers:"}
              </h3>

              <Card className="mb-6 bg-blue-50">
                <CardContent className="p-6">
                  <h4 className={`font-black text-xl mb-3 ${language === 'ar' ? 'text-right' : ''}`}>
                    1. {language === 'ar' ? "لا عميل يُترك خلفه" : "No Customer is Left Behind"}
                  </h4>
                  <ul className={`space-y-2 text-gray-700 ${language === 'ar' ? 'text-right list-inside' : 'ml-6'}`}>
                    <li><span className="font-semibold">{language === 'ar' ? 'صفر استعلامات مفقودة:' : 'Zero Missed Queries:'}</span> {language === 'ar' ? 'لا مزيد من الدردشات المفقودة أو المتابعات المنسية.' : 'No more lost chats or forgotten follow-ups.'}</li>
                    <li><span className="font-semibold">{language === 'ar' ? 'ملكية واضحة:' : 'Clear Ownership:'}</span> {language === 'ar' ? 'يتم تعيين التذكرة تلقائياً لوكيل معين، حتى يعرف الجميع من هو المسؤول.' : 'The ticket is automatically assigned to a specific agent, so everyone knows who is responsible.'}</li>
                    <li><span className="font-semibold">{language === 'ar' ? 'يتم تتبع كل شيء:' : 'Everything is Tracked:'}</span> {language === 'ar' ? 'يمكنك رؤية المدة التي يستغرقها الرد والمدة التي يستغرقها حل المشكلة.' : 'You can see how long it takes to reply and how long it takes to solve the issue.'}</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="mb-6 bg-green-50">
                <CardContent className="p-6">
                  <h4 className={`font-black text-xl mb-3 ${language === 'ar' ? 'text-right' : ''}`}>
                    2. {language === 'ar' ? "يمكن لفريقك التعامل مع المزيد، بسهولة" : "Your Team Can Handle More, Easily"}
                  </h4>
                  <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? "بخلاف المكالمة الهاتفية حيث يمكن لأحد الموظفين فقط التحدث إلى شخص واحد في كل مرة، تتيح الدردشة لفريقك تعدد المهام بفعالية. يمكنهم الرد على ثلاثة أو أربعة عملاء في الوقت الذي يستغرقه حل مشكلة هاتفية واحدة."
                      : "Unlike a phone call where an agent can only talk to one person at a time, chat allows your team to multi-task effectively. They can respond to three or four customers in the time it takes to solve one phone issue."
                    }
                  </p>
                </CardContent>
              </Card>

              <Card className="mb-6 bg-amber-50">
                <CardContent className="p-6">
                  <h4 className={`font-black text-xl mb-3 ${language === 'ar' ? 'text-right' : ''}`}>
                    3. {language === 'ar' ? "يشعر وكأنه محادثة حقيقية" : "It Feels Like a Real Conversation"}
                  </h4>
                  <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? "عند إنشاء تذكرة، يتم حفظ السجل الكامل للدردشة. إذا تولى وكيل آخر المسؤولية، لا يضطر للسؤال 'إذن، ما هي مشكلتك؟' يمكنه ببساطة قراءة الرسائل السابقة والصور وملاحظات الصوت."
                      : "When a ticket is created, it saves the full history of the chat. If a different agent takes over, they don't have to ask, 'So, what was your problem again?' They can simply read the previous messages, pictures, and voice notes."
                    }
                  </p>
                </CardContent>
              </Card>

              {/* Ingredients Section */}
              <div className="mb-12">
                <Dialog>
                  <DialogTrigger asChild>
                    <img 
                      src={ingredientsPath}
                      alt={language === 'ar' ? "المكونات الأساسية لنظام WhatsApp الرائع" : "Key Ingredients for a Great WhatsApp System"}
                      className="w-full h-auto rounded-lg shadow-md cursor-pointer hover:opacity-90 transition-opacity mb-4"
                      loading="lazy"
                      decoding="async"
                    />
                  </DialogTrigger>
                  <DialogContent className="max-w-5xl">
                    <img src={ingredientsPath} alt="Ingredients" className="w-full h-auto" loading="lazy" decoding="async" />
                  </DialogContent>
                </Dialog>
              </div>

              {/* Features Section */}
              <h2 id="features" className={`font-black text-3xl text-[#000000] mb-6 mt-8 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? "المكونات الأساسية لنظام WhatsApp رائع" : "Key Ingredients for a Great WhatsApp System"}
              </h2>
              <p className={`text-lg text-gray-700 leading-relaxed mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? "إذا قررت الانتقال، تأكد من أن النظام الخاص بك يحتوي على هذه الأدوات البسيطة للحفاظ على سير العمل بسلاسة:"
                  : "If you decide to switch, make sure your system has these simple tools to keep things running smoothly:"
                }
              </p>

              <div className="overflow-x-auto mb-6">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-primary/10">
                      <th className={`border border-gray-300 p-4 font-black ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                        {language === 'ar' ? 'الأداة' : 'Tool'}
                      </th>
                      <th className={`border border-gray-300 p-4 font-black ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                        {language === 'ar' ? 'ما تفعله' : 'What It Does'}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className={`border border-gray-300 p-4 font-semibold ${language === 'ar' ? 'text-right' : ''}`}>
                        {language === 'ar' ? 'الردود السريعة' : 'Quick Replies'}
                      </td>
                      <td className={`border border-gray-300 p-4 ${language === 'ar' ? 'text-right' : ''}`}>
                        {language === 'ar' ? 'تخزن الإجابات الشائعة حتى يتمكن الموظفون من إرسال رد جاهز بنقرتين.' : 'Stores common answers so agents can send a ready-made response with two clicks.'}
                      </td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className={`border border-gray-300 p-4 font-semibold ${language === 'ar' ? 'text-right' : ''}`}>
                        {language === 'ar' ? 'التوجيه الذكي' : 'Smart Routing'}
                      </td>
                      <td className={`border border-gray-300 p-4 ${language === 'ar' ? 'text-right' : ''}`}>
                        {language === 'ar' ? 'تقرأ الكلمات الأولى من الرسالة وتوجهها تلقائياً للشخص المناسب.' : 'Reads the first few words of the message and automatically sends it to the right person.'}
                      </td>
                    </tr>
                    <tr>
                      <td className={`border border-gray-300 p-4 font-semibold ${language === 'ar' ? 'text-right' : ''}`}>
                        {language === 'ar' ? 'صندوق بريد مشترك' : 'Shared Inbox'}
                      </td>
                      <td className={`border border-gray-300 p-4 ${language === 'ar' ? 'text-right' : ''}`}>
                        {language === 'ar' ? 'يسمح لفريق الدعم بأكمله برؤية وإدارة جميع رسائل WhatsApp من شاشة واحدة.' : 'Allows your whole support team to see and manage all incoming WhatsApp chats from one screen.'}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Related Articles */}
              <div className="mb-12 p-8 bg-gray-50 rounded-lg">
                <h3 className={`font-black text-2xl text-[#000000] mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "اقرأ المقالات ذات الصلة" : "Related Articles"}
                </h3>
                <div className={`grid md:grid-cols-2 gap-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  <Link to={language === 'ar' ? '/ar/blog/7-custom-web-applications-transforming-saudi-businesses' : '/blog/7-custom-web-applications-transforming-saudi-businesses'} className="p-4 bg-white rounded-lg hover:shadow-md transition-shadow border-l-4 border-l-primary">
                    <h4 className="font-semibold text-primary mb-2">
                      {language === 'ar' ? '7 تطبيقات ويب مخصصة تحول الشركات السعودية' : '7 Custom Web Apps Transforming Saudi Businesses'}
                    </h4>
                    <p className="text-gray-600 text-sm">{language === 'ar' ? 'اكتشف 7 حلول مخصصة متكاملة مع Odoo' : 'Discover 7 Odoo-integrated solutions'}</p>
                  </Link>
                  <Link to={language === 'ar' ? '/ar/blog/odoo-customization-services-saudi-arabia' : '/blog/odoo-customization-services-saudi-arabia'} className="p-4 bg-white rounded-lg hover:shadow-md transition-shadow border-l-4 border-l-primary">
                    <h4 className="font-semibold text-primary mb-2">
                      {language === 'ar' ? 'خدمات تخصيص Odoo في المملكة' : 'Odoo Customization Services in KSA'}
                    </h4>
                    <p className="text-gray-600 text-sm">{language === 'ar' ? 'تصميم نظام ERP لاحتياجاتك' : 'Tailor ERP to your specific needs'}</p>
                  </Link>
                  <Link to={language === 'ar' ? '/ar/blog/custom-web-app-development-saudi-arabia' : '/blog/custom-web-app-development-saudi-arabia'} className="p-4 bg-white rounded-lg hover:shadow-md transition-shadow border-l-4 border-l-primary">
                    <h4 className="font-semibold text-primary mb-2">
                      {language === 'ar' ? 'حل التحديات مع تطبيقات الويب المخصصة' : 'Custom Web App Development Solutions'}
                    </h4>
                    <p className="text-gray-600 text-sm">{language === 'ar' ? 'تجاوز حدود البرامج العامة' : 'Go beyond generic software limitations'}</p>
                  </Link>
                  <Link to={language === 'ar' ? '/ar/blog/odoo-implementation-driving-digital-transformation' : '/blog/odoo-implementation-driving-digital-transformation'} className="p-4 bg-white rounded-lg hover:shadow-md transition-shadow border-l-4 border-l-primary">
                    <h4 className="font-semibold text-primary mb-2">
                      {language === 'ar' ? 'خدمات تنفيذ Odoo والتحول الرقمي' : 'Odoo Implementation Services'}
                    </h4>
                    <p className="text-gray-600 text-sm">{language === 'ar' ? 'قيادة التحول الرقمي لأعمالك' : 'Drive digital transformation'}</p>
                  </Link>
                </div>
              </div>

              {/* Conclusion */}
              <h2 id="conclusion" className={`font-black text-3xl text-[#000000] mb-6 mt-8 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? "الخاتمة: طريقة أفضل للقيام بالأعمال" : "Conclusion: A Better Way to Do Business"}
              </h2>
              <p className={`text-lg text-gray-700 leading-relaxed mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? "نظام تذاكر WhatsApp هو ببساطة طريقة أفضل للقيام بالأعمال. إنه يحترم وقت عملائك باستخدام تطبيق المراسلة المفضل لديهم، ويمكّن فريقك بإعطائهم الأدوات للتعامل مع كل طلب بكفاءة واحترافية."
                  : "WhatsApp Ticketing is simply a better way to do business. It respects your customers' time by using their favorite messaging app, and it empowers your team by giving them the tools to handle every request efficiently and professionally."
                }
              </p>
              <p className={`text-lg text-gray-700 leading-relaxed mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? "إنها مسألة تحويل الطبيعة العادية للدردشة إلى محرك قوي وموثوق للحصول على رعاية عملاء رائعة. "
                  : "It's about turning the casual nature of a chat into a powerful, reliable engine for great customer care. "
                }
                <Link to={language === 'ar' ? '/ar/blog/why-odoo-partners-in-ksa-outperform-generic-erp-vendors' : '/blog/why-odoo-partners-in-ksa-outperform-generic-erp-vendors'} className="text-primary font-semibold hover:underline">
                  {language === 'ar' ? 'اكتشف لماذا شركاء Odoo المتخصصون يقدمون نتائج أفضل' : 'Learn why specialized partners deliver better results'}
                </Link>
                {language === 'ar' ? ' في تطبيق حلول الدعم.' : ' for support solutions.'}
              </p>

              {/* CTA */}
              <div className={`p-8 bg-gradient-to-r from-primary/5 to-primary/10 rounded-lg mb-8 ${language === 'ar' ? 'text-right' : ''}`}>
                <h3 className={`font-black text-2xl mb-3 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'هل أنت مستعد لتحويل دعم العملاء لديك؟' : 'Ready to Transform Your Customer Support?'}
                </h3>
                <p className={`text-gray-700 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'توقف عن استخدام أدوات دعم متحدثة. بناء نظام يناسب طريقة تفاعل عملائك.'
                    : 'Stop using disconnected support tools. Build a system that matches how your customers communicate.'
                  }
                </p>
                <div className={`flex gap-3 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Link to={language === 'ar' ? '/ar/custom-web-apps/whatsapp-ticket-system' : '/custom-web-apps/whatsapp-ticket-system'}>
                    <Button className="bg-primary hover:bg-primary/90 text-white">
                      {language === 'ar' ? 'استكشف نظام WhatsApp' : 'Explore WhatsApp Solution'}
                      <ChevronRight className={`w-4 h-4 ${language === 'ar' ? 'mr-2' : 'ml-2'}`} />
                    </Button>
                  </Link>
                  <Link to={language === 'ar' ? '/ar/contact' : '/contact'}>
                    <Button variant="outline">
                      {language === 'ar' ? 'تواصل معنا' : 'Contact Us'}
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
