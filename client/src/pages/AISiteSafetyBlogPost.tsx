import { useState } from "react";
import { SEO } from "@/components/shared/SEO";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/contexts/LanguageContext";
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
  ChevronRight,
  User,
  Copy,
  X,
  ArrowRight,
  AlertCircle,
  Zap,
  TrendingUp,
  Eye,
  Brain,
  Shield,
  CheckCircle,
  Laptop,
  Users
} from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

export default function AISiteSafetyBlogPost() {
  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const { language } = useLanguage();
  
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const blogTitle = language === 'ar' 
    ? "كيف يحول الذكاء الاصطناعي سلامة الموقع: عصر جديد من الحماية الاستباقية"
    : "How AI Is Transforming Site Safety: A New Era of Proactive Protection";
  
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

  return (
    <>
      <SEO
        title={language === 'ar' 
          ? "كيف يحول الذكاء الاصطناعي سلامة الموقع: عصر جديد من الحماية الاستباقية"
          : "How AI Is Transforming Site Safety: A New Era of Proactive Protection"
        }
        description={language === 'ar'
          ? "اكتشف كيف يعيد الذكاء الاصطناعي تعريف إدارة سلامة الموقع - من المراقبة التفاعلية إلى الكشف الذكي عن الأخطار في الوقت الفعلي."
          : "Discover how AI is redefining workplace safety management — from reactive incident tracking to intelligent hazard prevention in real-time."
        }
        keywords={language === 'ar'
          ? [
              "الذكاء الاصطناعي وسلامة الموقع",
              "أنظمة المراقبة الذكية",
              "كشف الأخطار في الوقت الفعلي",
              "إدارة سلامة العمل",
              "تكنولوجيا السلامة",
              "نظام الحماية الاستباقية",
              "مراقبة الموقع بالذكاء الاصطناعي"
            ]
          : [
              "AI for workplace safety",
              "Intelligent hazard detection",
              "Real-time safety monitoring",
              "Proactive risk management",
              "Computer vision safety",
              "IoT safety solutions",
              "AI safety technology"
            ]
        }
        ogType="article"
      />
      
      {/* Gradient Header */}
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-600 text-white py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <Link href={language === 'ar' ? "/ar/blog" : "/blog"}>
              <Button variant="secondary" className="mb-6 rounded-full" size="sm">
                {language === 'ar' ? (
                  <>العودة إلى المدونة <ArrowLeft className="h-4 w-4 ml-2 rotate-180" /></>
                ) : (
                  <><ArrowLeft className="h-4 w-4 mr-2" /> Back to Blog</>
                )}
              </Button>
            </Link>
          </div>
        </div>
      </section>
      
      <main className={`pb-8 ${language === 'ar' ? 'rtl' : 'ltr'}`}>
        {/* Blog Header */}
        <section className="py-12 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <div className={`flex flex-wrap items-center gap-3 mb-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                <span className="inline-block bg-blue-100 text-blue-700 text-sm px-4 py-1.5 rounded-full font-bold">
                  {language === 'ar' ? 'تكنولوجيا السلامة' : 'Safety Technology'}
                </span>
                <div className={`flex items-center text-gray-500 text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Calendar className={`h-4 w-4 ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                  <span>{language === 'ar' ? '22 نوفمبر 2025' : 'November 22, 2025'}</span>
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
                        {language === 'ar' ? 'شارك' : 'Share'}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-2" side="bottom" align="end">
                      <div className="grid gap-2">
                        <div className="flex items-center justify-between p-2">
                          <h4 className="font-bold text-sm">
                            {language === 'ar' ? 'شارك هذا المقال' : 'Share this article'}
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
                              <path d="M17.6 6.31999C16.8669 5.58141 15.9943 4.99596 15.033 4.60351C14.0716 4.21106 13.0406 4.02053 12 4.03999C10.6089 4.03999 9.24248 4.38559 8.03279 5.04064C6.82311 5.69568 5.8086 6.63781 5.09912 7.77919C4.38965 8.92058 4.00843 10.2184 3.99232 11.5479C3.97621 12.8774 4.32582 14.1848 5.00001 15.34L4.00001 19.96L8.64001 19C9.73923 19.6408 10.9745 20.0133 12.24 20.0C14.0743 20.0289 15.8492 19.3418 17.2 18.08C18.5508 16.8181 19.3878 15.0768 19.5621 13.2243C19.7364 11.3718 19.2355 9.52079 18.1568 8.00192C17.0781 6.48304 15.4925 5.40958 13.7 5.00999" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                          </Button>
                        </div>
                        <div className="flex items-center rounded-md border p-2">
                          <input
                            className="w-full flex-1 bg-transparent text-sm outline-none"
                            type="text"
                            value={currentUrl}
                            readOnly
                          />
                          <Button onClick={handleCopyLink} variant="ghost" size="icon" className="h-6 w-6">
                            {copied ? <span className="text-xs text-green-600">Copied!</span> : <Copy className="h-3 w-3" />}
                          </Button>
                        </div>
                      </div>
                    </PopoverContent>
                  </Popover>
                </div>
              </div>
              
              <h1 className={`text-4xl lg:text-5xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' 
                  ? 'كيف يحول الذكاء الاصطناعي سلامة الموقع: عصر جديد من الحماية الاستباقية'
                  : 'How AI Is Transforming Site Safety: A New Era of Proactive Protection'
                }
              </h1>
              
              <p className={`text-xl text-gray-700 mb-6 font-semibold ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? 'من المراقبة التفاعلية إلى منع الأخطار الذكية - كيف يعيد الذكاء الاصطناعي تعريف سلامة الموقع'
                  : 'From reactive incident tracking to intelligent hazard prevention — how AI is redefining workplace safety.'}
              </p>
              
              {/* Author Info */}
              <div className={`flex items-center gap-4 mb-8 p-4 bg-gray-50 rounded-lg ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center">
                  <User className="w-8 h-8 text-white" />
                </div>
                <div className={language === 'ar' ? 'text-right' : ''}>
                  <h3 className="font-bold text-lg">
                    {language === 'ar' ? 'فريق أكيوريتس' : 'Accurates Team'}
                  </h3>
                  <p className="text-gray-600 text-sm mb-2">
                    {language === 'ar' 
                      ? 'خبراء في حلول الذكاء الاصطناعي والسلامة'
                      : 'AI & Safety Solutions Experts'
                    }
                  </p>
                </div>
              </div>
              
              <div className={`flex mb-8 ${language === 'ar' ? 'justify-end' : 'justify-start'}`}>
                <div className={`bg-gradient-to-r from-blue-600 to-blue-800 text-white px-4 py-2 rounded-lg inline-flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`} data-testid="text-innovation-badge">
                  <span className={`font-bold ${language === 'ar' ? 'ml-1' : 'mr-1'}`}>
                    {language === 'ar' ? 'حل' : 'Intelligent'}
                  </span>
                  <span className="font-bold text-lg mx-1">AI</span>
                  <span className={`font-bold ${language === 'ar' ? 'mr-1' : 'ml-1'}`}>
                    {language === 'ar' ? 'مبتكر' : 'Safety'}
                  </span>
                </div>
              </div>
              
              {/* Table of Contents */}
              <Card className="mb-8">
                <CardContent className={`p-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  <h3 className="font-bold text-lg mb-4" data-testid="text-toc-title">
                    {language === 'ar' ? 'جدول المحتويات' : 'Table of Contents'}
                  </h3>
                  <ul className="space-y-2 text-gray-700">
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-blue-600 ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#why-mission-critical" className="hover:text-blue-600 transition-colors" data-testid="link-toc-why">
                        {language === 'ar' ? 'لماذا أصبح الذكاء الاصطناعي ضروري للسلامة؟' : 'Why AI for Safety is Mission-Critical'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-blue-600 ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#core-capabilities" className="hover:text-blue-600 transition-colors" data-testid="link-toc-capabilities">
                        {language === 'ar' ? 'القدرات الأساسية' : 'Core Capabilities'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-blue-600 ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#business-value" className="hover:text-blue-600 transition-colors" data-testid="link-toc-value">
                        {language === 'ar' ? 'القيمة التجارية' : 'Business Value'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-blue-600 ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#implementation-challenges" className="hover:text-blue-600 transition-colors" data-testid="link-toc-challenges">
                        {language === 'ar' ? 'التحديات والحلول' : 'Implementation Challenges'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-blue-600 ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#future-outlook" className="hover:text-blue-600 transition-colors" data-testid="link-toc-future">
                        {language === 'ar' ? 'النظرة المستقبلية' : 'Future Outlook'}
                      </a>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
        
        {/* Blog Content */}
        <section className="py-12 bg-white">
          <div className="container mx-auto px-4">
            <div className={`max-w-4xl mx-auto ${language === 'ar' ? 'text-right' : ''}`}>
              
              {/* Introduction Section */}
              <div className="mb-12">
                <h2 id="introduction" className="text-3xl font-bold text-gray-900 mb-6">
                  {language === 'ar' ? 'مقدمة' : 'Introduction'}
                </h2>
                <p className="text-lg text-gray-700 mb-4 leading-relaxed">
                  {language === 'ar'
                    ? 'في بيئات العمل الصناعية والحقلية سريعة الحركة اليوم، إدارة السلامة لم تعد مجرد مسألة الامتثال. تواجه المنظمات ضغوطًا متزايدة للتجاوز عن الامتثال، لحماية العمال، وتقليل تعرض المخاطر، وبناء ثقافة "السلامة دائمًا" بدلاً من "السلامة أحيانًا".'
                    : 'In today\'s fast-moving industrial and field environments, safety management is no longer just about checking boxes. Organizations are under increasing pressure to go beyond compliance, to protect workers, reduce risk exposure, and build a culture of "safety always" rather than "safety sometimes".'
                  }
                </p>
                <p className="text-lg text-gray-700 leading-relaxed">
                  {language === 'ar'
                    ? 'مع ظهور تقنيات الذكاء الاصطناعي المدعومة بالرؤية الحاسوبية وأجهزة استشعار إنترنت الأشياء، يتم تحويل إدارة السلامة من نموذج تفاعلي إلى نموذج استباقي. هذا التحول ليس مجرد تحسين تدريجي - إنه تغيير جذري في كيفية منع الحوادث والحفاظ على الموظفين في أمان.'
                    : 'The adoption of AI-powered safety technologies is emerging as a game-changer. Using computer vision, IoT sensors, and predictive analytics, organizations can detect hazards in real-time, intervene before incidents happen, and build richer data for continuous improvement.'
                  }
                </p>
              </div>

              {/* Why Mission Critical */}
              <div className="mb-12">
                <div className="flex items-center gap-3 mb-6">
                  <AlertCircle className="w-8 h-8 text-blue-600" />
                  <h2 id="why-mission-critical" className="text-3xl font-bold text-gray-900">
                    {language === 'ar' ? 'لماذا أصبح الذكاء الاصطناعي ضروريًا للسلامة؟' : 'Why AI for Safety is Mission-Critical Now?'}
                  </h2>
                </div>
                <Card className="mb-6 border-l-4 border-l-blue-600">
                  <CardContent className="p-6">
                    <p className="text-gray-700 mb-4 leading-relaxed">
                      {language === 'ar'
                        ? 'لأن إدارة السلامة التقليدية متفاعلة بطبيعتها. تنتظر وقوع الحادثة، ثم تملأ التقارير، أو تكتشف سلوكًا غير آمن بعد الواقعة. مع الذكاء الاصطناعي، تقلب هذا النموذج: تكتشف الأخطار في الوقت الفعلي، تتدخل قبل وقوع الحادثة، وتبني بيانات غنية للتحسين المستمر.'
                        : '"Because traditional safety management is inherently reactive. You wait for an incident, fill out reports, or spot a behavior after the fact. With AI, you flip that paradigm: you detect hazards in real time, intervene before the incident happens, and build richer data for continuous improvement."'
                      }
                    </p>
                    <div className={`space-y-3 mt-4 ${language === 'ar' ? 'text-right' : ''}`}>
                      <div className="flex items-start gap-3">
                        <Zap className="w-5 h-5 text-yellow-500 mt-1 flex-shrink-0" />
                        <div>
                          <h4 className="font-bold text-gray-900 mb-1">
                            {language === 'ar' ? 'تعقيد البيئات التشغيلية' : 'Increasing Operational Complexity'}
                          </h4>
                          <p className="text-gray-600">
                            {language === 'ar' ? 'معدات ثقيلة، مناطق متعددة، عمال منعزلون' : 'Heavy equipment, multiple zones, remote workers'}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <TrendingUp className="w-5 h-5 text-red-500 mt-1 flex-shrink-0" />
                        <div>
                          <h4 className="font-bold text-gray-900 mb-1">
                            {language === 'ar' ? 'تكاليف الحوادث' : 'Cost of Incidents'}
                          </h4>
                          <p className="text-gray-600">
                            {language === 'ar' ? 'وقت توقف، غرامات تنظيمية، أضرار سمعة' : 'Downtime, regulatory fines, reputational damage'}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Brain className="w-5 h-5 text-purple-500 mt-1 flex-shrink-0" />
                        <div>
                          <h4 className="font-bold text-gray-900 mb-1">
                            {language === 'ar' ? 'نضج التكنولوجيا' : 'Technology Maturity'}
                          </h4>
                          <p className="text-gray-600">
                            {language === 'ar' ? 'الحوسبة الطرفية، رؤية الحاسوب، أجهزة استشعار إنترنت الأشياء' : 'Edge computing, computer vision, IoT wearables'}
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Core Capabilities */}
              <div className="mb-12">
                <div className="flex items-center gap-3 mb-6">
                  <Eye className="w-8 h-8 text-blue-600" />
                  <h2 id="core-capabilities" className="text-3xl font-bold text-gray-900">
                    {language === 'ar' ? 'القدرات الأساسية' : 'Core Capabilities'}
                  </h2>
                </div>
                <div className="grid gap-4 md:grid-cols-2 mb-6">
                  <Card>
                    <CardContent className="p-6">
                      <h3 className="font-bold text-lg text-gray-900 mb-3 flex items-center gap-2">
                        <Eye className="w-5 h-5 text-blue-600" />
                        {language === 'ar' ? 'الكشف في الوقت الفعلي' : 'Real-time Detection'}
                      </h3>
                      <p className="text-gray-600">
                        {language === 'ar'
                          ? 'مراقبة السلوك: معدات الحماية الشخصية، الوضعيات غير الآمنة، الدخول إلى مناطق محظورة'
                          : 'Computer vision monitors behavior, detects missing PPE, unsafe postures, and unauthorized zone access'
                        }
                      </p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-6">
                      <h3 className="font-bold text-lg text-gray-900 mb-3 flex items-center gap-2">
                        <AlertCircle className="w-5 h-5 text-blue-600" />
                        {language === 'ar' ? 'التنبيهات الآلية' : 'Automated Alerting'}
                      </h3>
                      <p className="text-gray-600">
                        {language === 'ar'
                          ? 'تشغيل الأنظمة: إخطارات فورية، مسارات التصعيد، إيقاف المنطقة'
                          : 'Trigger alarms when breaches occur, escalate to supervisors, enable immediate area lockdown'
                        }
                      </p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-6">
                      <h3 className="font-bold text-lg text-gray-900 mb-3 flex items-center gap-2">
                        <TrendingUp className="w-5 h-5 text-blue-600" />
                        {language === 'ar' ? 'لوحات المعلومات والتحليلات' : 'Dashboards & Analytics'}
                      </h3>
                      <p className="text-gray-600">
                        {language === 'ar'
                          ? 'جمع البيانات المركزية: المناطق عالية الخطورة، السلوكيات المتكررة، أوقات الذروة'
                          : 'Central data collection showing high-risk zones, repeated behaviors, and peak risk times'
                        }
                      </p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-6">
                      <h3 className="font-bold text-lg text-gray-900 mb-3 flex items-center gap-2">
                        <Brain className="w-5 h-5 text-blue-600" />
                        {language === 'ar' ? 'التحكم التنبؤي' : 'Predictive Control'}
                      </h3>
                      <p className="text-gray-600">
                        {language === 'ar'
                          ? 'استخدام البيانات للتنبؤ بالمخاطر والتدخل قبل وقوع الحوادث'
                          : 'Use historical data to identify patterns and intervene before incidents occur'
                        }
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Business Value */}
              <div className="mb-12">
                <div className="flex items-center gap-3 mb-6">
                  <CheckCircle className="w-8 h-8 text-blue-600" />
                  <h2 id="business-value" className="text-3xl font-bold text-gray-900">
                    {language === 'ar' ? 'القيمة التجارية' : 'Business Value'}
                  </h2>
                </div>
                <div className="space-y-4">
                  <div className={`p-5 bg-blue-50 rounded-lg border-l-4 border-l-blue-600 ${language === 'ar' ? 'text-right' : ''}`}>
                    <h3 className="font-bold text-gray-900 mb-2">
                      {language === 'ar' ? 'تقليل معدل الحوادث والإصابات' : 'Lower Incident Frequency & Severity'}
                    </h3>
                    <p className="text-gray-700">
                      {language === 'ar' ? 'عدد أقل من الإصابات، تقليل التعرض القانوني والتنظيمي' : 'Fewer injuries, reduced legal and regulatory exposure'}
                    </p>
                  </div>
                  <div className={`p-5 bg-green-50 rounded-lg border-l-4 border-l-green-600 ${language === 'ar' ? 'text-right' : ''}`}>
                    <h3 className="font-bold text-gray-900 mb-2">
                      {language === 'ar' ? 'تقليل وقت التوقف' : 'Reduced Downtime'}
                    </h3>
                    <p className="text-gray-700">
                      {language === 'ar' ? 'عدد أقل من الفترات المتوقفة للتحقيقات أو الأحوال غير الآمنة' : 'Fewer operational stoppages for investigations'}
                    </p>
                  </div>
                  <div className={`p-5 bg-purple-50 rounded-lg border-l-4 border-l-purple-600 ${language === 'ar' ? 'text-right' : ''}`}>
                    <h3 className="font-bold text-gray-900 mb-2">
                      {language === 'ar' ? 'تحسين الامتثال' : 'Improved Compliance'}
                    </h3>
                    <p className="text-gray-700">
                      {language === 'ar' ? 'سجلات شفافة وقابلة للتدقيق، محاذاة أفضل مع معايير السلامة' : 'Transparent, auditable records aligned with SHE standards'}
                    </p>
                  </div>
                  <div className={`p-5 bg-orange-50 rounded-lg border-l-4 border-l-orange-600 ${language === 'ar' ? 'text-right' : ''}`}>
                    <h3 className="font-bold text-gray-900 mb-2">
                      {language === 'ar' ? 'تغيير السلوك وتحسين الثقافة' : 'Behavioral Change & Culture'}
                    </h3>
                    <p className="text-gray-700">
                      {language === 'ar' ? 'رؤى مدفوعة بالبيانات تقوي ثقافة السلامة' : 'Data-driven insights strengthen safety culture organization-wide'}
                    </p>
                  </div>
                  <div className={`p-5 bg-red-50 rounded-lg border-l-4 border-l-red-600 ${language === 'ar' ? 'text-right' : ''}`}>
                    <h3 className="font-bold text-gray-900 mb-2">
                      {language === 'ar' ? 'توفير التكاليف' : 'Cost Savings'}
                    </h3>
                    <p className="text-gray-700">
                      {language === 'ar' ? 'منع الحوادث وتحسين سير العمل ينعكس على النتيجة النهائية' : 'Fewer claims, lower insurance premiums, less equipment damage'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Implementation Challenges */}
              <div className="mb-12">
                <div className="flex items-center gap-3 mb-6">
                  <Shield className="w-8 h-8 text-blue-600" />
                  <h2 id="implementation-challenges" className="text-3xl font-bold text-gray-900">
                    {language === 'ar' ? 'التحديات والحلول' : 'Implementation Challenges & Solutions'}
                  </h2>
                </div>
                <div className="space-y-4">
                  <Card>
                    <CardContent className="p-6">
                      <h3 className="font-bold text-gray-900 mb-3">
                        {language === 'ar' ? '1. جودة البيانات والتكامل' : '1. Data Quality & System Integration'}
                      </h3>
                      <p className="text-gray-600 mb-3">
                        {language === 'ar' ? 'التحدي: معدات قديمة، مناطق متعددة، اتصالات غير مستقرة' : 'Challenge: Legacy equipment, multiple zones, patchy connectivity'}
                      </p>
                      <p className="text-gray-700 font-semibold">
                        {language === 'ar' ? 'الحل: ابدأ بمنطقة تجريب، اجمع البيانات، ثم وسّع النطاق' : 'Solution: Start with a pilot zone, collect data, tune before full rollout'}
                      </p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-6">
                      <h3 className="font-bold text-gray-900 mb-3">
                        {language === 'ar' ? '2. إدارة التغيير' : '2. Change Management'}
                      </h3>
                      <p className="text-gray-600 mb-3">
                        {language === 'ar' ? 'التحدي: كسب ثقة الموظفين، تجنب الشعور بالمراقبة' : 'Challenge: Getting frontline teams to trust AI alerts'}
                      </p>
                      <p className="text-gray-700 font-semibold">
                        {language === 'ar' ? 'الحل: شارك الفوائد، اشرح كيف أن التنبيهات تدعم، لا تعاقب' : 'Solution: Engage early, show how alerts support workers, not penalize'}
                      </p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-6">
                      <h3 className="font-bold text-gray-900 mb-3">
                        {language === 'ar' ? '3. الإيجابيات والسلبيات الخاطئة' : '3. False Positives/Negatives'}
                      </h3>
                      <p className="text-gray-600 mb-3">
                        {language === 'ar' ? 'التحدي: ضبط نماذج الذكاء الاصطناعي لسياق الموقع المحدد' : 'Challenge: Tuning AI models to specific site context'}
                      </p>
                      <p className="text-gray-700 font-semibold">
                        {language === 'ar' ? 'الحل: تدريب واختبار متكرران مع بيانات حقيقية' : 'Solution: Continuous training and refinement with real-world data'}
                      </p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-6">
                      <h3 className="font-bold text-gray-900 mb-3">
                        {language === 'ar' ? '4. الخصوصية والاعتبارات الأخلاقية' : '4. Privacy & Ethical Concerns'}
                      </h3>
                      <p className="text-gray-600 mb-3">
                        {language === 'ar' ? 'التحدي: مراقبة السلوك قد تثير مخاوف' : 'Challenge: Monitoring behavior can raise concerns'}
                      </p>
                      <p className="text-gray-700 font-semibold">
                        {language === 'ar' ? 'الحل: سياسات واضحة لحوكمة البيانات والخصوصية' : 'Solution: Clear data governance & privacy policies upfront'}
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Future Outlook */}
              <div className="mb-12">
                <div className="flex items-center gap-3 mb-6">
                  <Laptop className="w-8 h-8 text-blue-600" />
                  <h2 id="future-outlook" className="text-3xl font-bold text-gray-900">
                    {language === 'ar' ? 'النظرة المستقبلية' : 'The Future of Safety AI'}
                  </h2>
                </div>
                <div className="space-y-3">
                  <div className={`p-4 bg-gray-50 rounded-lg ${language === 'ar' ? 'text-right' : ''}`}>
                    <h3 className="font-bold text-gray-900 mb-2">
                      {language === 'ar' ? 'الذكاء الاصطناعي على الحافة' : 'Edge AI Proliferation'}
                    </h3>
                    <p className="text-gray-700">
                      {language === 'ar' ? 'معالجة أكثر على الأجهزة الطرفية لتقليل الكمون وزيادة الموثوقية' : 'More processing at edge devices to reduce latency and increase reliability'}
                    </p>
                  </div>
                  <div className={`p-4 bg-gray-50 rounded-lg ${language === 'ar' ? 'text-right' : ''}`}>
                    <h3 className="font-bold text-gray-900 mb-2">
                      {language === 'ar' ? 'الأجهزة القابلة للارتداء والقياسات الحيوية' : 'Wearables & Biometrics'}
                    </h3>
                    <p className="text-gray-700">
                      {language === 'ar' ? 'مراقبة التعب والعلامات الحيوية والوضعية في الوقت الفعلي' : 'Real-time monitoring of fatigue, vitals, and posture'}
                    </p>
                  </div>
                  <div className={`p-4 bg-gray-50 rounded-lg ${language === 'ar' ? 'text-right' : ''}`}>
                    <h3 className="font-bold text-gray-900 mb-2">
                      {language === 'ar' ? 'تحليلات السلوك المتقدمة' : 'Advanced Behavioral Analytics'}
                    </h3>
                    <p className="text-gray-700">
                      {language === 'ar' ? 'التنبؤ بـ "اللحظات الحرجة" بدلاً من مجرد اكتشاف الانتهاكات' : 'Predict "hot moments" rather than simply detect violations'}
                    </p>
                  </div>
                  <div className={`p-4 bg-gray-50 rounded-lg ${language === 'ar' ? 'text-right' : ''}`}>
                    <h3 className="font-bold text-gray-900 mb-2">
                      {language === 'ar' ? 'التكامل التنظيمي' : 'Regulatory Convergence'}
                    </h3>
                    <p className="text-gray-700">
                      {language === 'ar' ? 'سيصبح الذكاء الاصطناعي جزءًا قياسيًا من برامج إدارة السلامة' : 'AI will become a standard part of SHE programs globally'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Conclusion */}
              <div className="mb-12 bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-lg">
                <h2 className={`text-3xl font-bold text-gray-900 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'الخلاصة' : 'Conclusion'}
                </h2>
                <p className={`text-lg text-gray-800 leading-relaxed ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'الذكاء الاصطناعي لم يعد "لطيفًا أن يكون لديك" في إدارة السلامة - فقد أصبح ممكّنًا استراتيجيًا للمنظمات التي تعمل في بيئات معقدة وعالية الخطورة. من خلال الانتقال من التفاعل إلى الاستباقية، من المحركة بالحوادث إلى المحركة بالرؤى، يمكن للشركات بناء أساس عملياتي أكثر أمانًا وذكاءً ومرونة. بالنسبة لأولئك الجاهزين لهذه الخطوة، يوفر التعاون مع معاهد التنفيذ ذات الخبرة مسارًا منظمًا للأمام.'
                    : 'AI is no longer a "nice to have" in safety management — it is becoming a strategic enabler for organizations operating in complex, high-risk environments. By shifting from reactive to proactive, from incident-driven to insight-driven, companies can build a safer, smarter, more resilient operational foundation. For those ready to take that leap, partnering with experienced implementers offers a structured path forward.'
                  }
                </p>
              </div>

              {/* CTA Section */}
              <div className="mt-12 p-8 bg-blue-600 text-white rounded-lg text-center">
                <h3 className="text-2xl font-bold mb-3">
                  {language === 'ar' ? 'جاهز للبدء؟' : 'Ready to Transform Your Safety?'}
                </h3>
                <p className="text-blue-100 mb-6">
                  {language === 'ar'
                    ? 'اتصل بفريقنا اليوم لاستكشاف كيفية يمكن للذكاء الاصطناعي تحسين أمان موقعك.'
                    : 'Contact our team to explore how AI can enhance your site safety.'
                  }
                </p>
                <Link href="/contact">
                  <Button size="lg" variant="secondary" className="rounded-full">
                    {language === 'ar' ? 'تواصل معنا' : 'Get in Touch'}
                    <ArrowRight className={`w-5 h-5 ${language === 'ar' ? 'mr-2 rotate-180' : 'ml-2'}`} />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
