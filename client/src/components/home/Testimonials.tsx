import { Star } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

interface TestimonialData {
  quote: string;
  quoteAr: string;
  name: string;
  title: string;
  titleAr: string;
  bottomText: string;
  bottomTextAr: string;
}

const testimonialData: TestimonialData[] = [
  {
    quote: "We are extremely satisfied with the after-sales support provided by Accurates Management System. After transitioning from another service provider, we have experienced a significant improvement in the quality of support and service. We are now collaborating with Accurates on our new projects and are impressed with the professionalism and efficiency. We highly recommend Accurates Management System to other companies seeking reliable and innovative solutions.",
    quoteAr: "نحن راضون تمامًا عن خدمة ما بعد البيع التي تقدمها شركة أكيوريت لأنظمة الإدارة. بعد الانتقال من مزود خدمة آخر، لاحظنا تحسنًا كبيرًا في جودة الدعم والخدمة. نحن الآن نتعاون مع أكيوريت في مشاريعنا الجديدة وقد أعجبنا بالاحترافية والكفاءة. نوصي بشدة بأكيوريت لأنظمة الإدارة للشركات الأخرى التي تبحث عن حلول موثوقة ومبتكرة.",
    name: "Ahmed Shkoukani",
    title: "Group Finance Director, Tanajib Group, Saudi Arabia",
    titleAr: "مدير المالية للمجموعة، مجموعة تناجيب، المملكة العربية السعودية",
    bottomText: "Delivering exceptional after-sales support that exceeds client expectations across Saudi Arabia",
    bottomTextAr: "تقديم دعم استثنائي لما بعد البيع يفوق توقعات العملاء في جميع أنحاء المملكة العربية السعودية"
  },
  {
    quote: "Accurates Management System has greatly improved our business operations with its ERP solution. It helps manage all aspects of company operations across multiple companies efficiently. Their expertise in multi-company management has streamlined our processes and improved decision-making. The team is professional, supportive, and always available when needed. We are happy with their service and would recommend Accurates to businesses looking for reliable ERP system.",
    quoteAr: "لقد حسّن نظام أكيوريت للإدارة بشكل كبير عمليات أعمالنا من خلال حل تخطيط موارد المؤسسات. يساعد في إدارة جميع جوانب عمليات الشركة عبر شركات متعددة بكفاءة. خبرتهم في إدارة الشركات المتعددة ساهمت في تبسيط عملياتنا وتحسين اتخاذ القرارات. الفريق محترف وداعم ومتاح دائمًا عند الحاجة. نحن سعداء بخدمتهم ونوصي بأكيوريت للشركات التي تبحث عن نظام موثوق لتخطيط موارد المؤسسات.",
    name: "Sirajudheen Thambi",
    title: "General Manager, Industrial Technology Co. Ltd, Saudi Arabia",
    titleAr: "المدير العام، شركة التكنولوجيا الصناعية المحدودة، المملكة العربية السعودية",
    bottomText: "Empowering industrial enterprises with multi-company ERP solutions and expert consulting",
    bottomTextAr: "تمكين المؤسسات الصناعية بحلول تخطيط موارد المؤسسات متعددة الشركات والاستشارات المتخصصة"
  },
  {
    quote: "I was very pleased with the work and efforts provided. They really have the ground level of understanding of the systems I was working with. I will definitely hire them again.",
    quoteAr: "كنت سعيدًا جدًا بالعمل والجهود المقدمة. لديهم حقًا مستوى أساسي من فهم الأنظمة التي كنت أعمل معها. سأستعين بهم مرة أخرى بالتأكيد.",
    name: "Daniel Santiago",
    title: "Owner, Finally Good IT, USA",
    titleAr: "المالك، فاينالي جود آي تي، الولايات المتحدة الأمريكية",
    bottomText: "Providing deep technical expertise and reliable international Odoo consulting services",
    bottomTextAr: "توفير خبرة تقنية عميقة وخدمات استشارية موثوقة لأودو على المستوى الدولي"
  },
  {
    quote: "Our rental process was previously managed manually, which created a lot of inefficiencies. With the Accurate Management System, we now have a fully customized rental module that has streamlined our operations. We are successfully running around 13 companies in a multi-company setup, and the Accurates team has made our processes much smoother.",
    quoteAr: "كانت عملية التأجير لدينا تُدار يدويًا سابقًا، مما أدى إلى الكثير من عدم الكفاءة. مع نظام أكيوريت للإدارة، أصبح لدينا الآن وحدة تأجير مخصصة بالكامل تبسط عملياتنا. نحن ننجح في إدارة حوالي 13 شركة في إعداد متعدد الشركات، وقد جعل فريق أكيوريت عملياتنا أكثر سلاسة.",
    name: "Firozkhan",
    title: "Advanced Lines Group",
    titleAr: "مجموعة أدفانسد لاينز",
    bottomText: "Transforming rental operations with customized solutions for multi-company management",
    bottomTextAr: "تحويل عمليات التأجير بحلول مخصصة لإدارة الشركات المتعددة"
  }
];

export default function Testimonials() {
  const { language } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  
  const handlePrev = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setActiveIndex((prev) => (prev === 0 ? testimonialData.length - 1 : prev - 1));
  };
  
  const handleNext = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setActiveIndex((prev) => (prev === testimonialData.length - 1 ? 0 : prev + 1));
  };
  
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsAnimating(false);
    }, 500);
    
    return () => clearTimeout(timer);
  }, [activeIndex]);
  
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-black text-[#000000] mb-4">
            {language === 'en' 
              ? "What Our Clients Say About Our Odoo Services" 
              : "ماذا يقول عملاؤنا عن خدمات أودو لدينا"}
          </h2>
          <p className="text-neutral-800 max-w-2xl mx-auto">
            {language === 'en'
              ? "Hear from businesses who have transformed their operations with our Odoo ERP solutions."
              : "اسمع من الشركات التي حولت عملياتها باستخدام حلول أودو ERP الخاصة بنا."
            }
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto relative">
          <div className="bg-white rounded-xl shadow-md p-8 md:p-10 min-h-[280px] md:min-h-[320px]">
            <div className={`flex items-center mb-4 ${language === 'ar' ? 'justify-right' : ''}`}>
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
              ))}
            </div>
            
            <div className={`animate-fadeIn ${language === 'ar' ? 'text-right' : ''}`}>
              <p className="text-neutral-800 mb-6 text-lg">
                "{language === 'en' ? testimonialData[activeIndex].quote : testimonialData[activeIndex].quoteAr}"
              </p>
              <div className="flex flex-col">
                <p className="font-black text-lg text-[#000000]">{testimonialData[activeIndex].name}</p>
                <p className="text-neutral-600">
                  {language === 'en' ? testimonialData[activeIndex].title : testimonialData[activeIndex].titleAr}
                </p>
              </div>
            </div>
            
            <div className={`mt-8 pt-6 border-t border-gray-100 flex justify-between items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
              <p className="text-primary font-medium hidden md:block">
                {language === 'en'
                  ? testimonialData[activeIndex].bottomText
                  : testimonialData[activeIndex].bottomTextAr
                }
              </p>
              <div className="flex gap-2 mx-auto md:mx-0">
                {testimonialData.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveIndex(index)}
                    className={`w-3 h-3 rounded-full ${
                      index === activeIndex ? "bg-primary" : "bg-gray-300"
                    }`}
                    aria-label={language === 'en' 
                      ? `Go to testimonial ${index + 1}` 
                      : `الانتقال إلى الشهادة ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
          
          <div className={`flex justify-between mt-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
            <Button 
              variant="outline" 
              size="icon" 
              className="rounded-full"
              onClick={language === 'ar' ? handleNext : handlePrev}
              disabled={isAnimating}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button 
              variant="outline" 
              size="icon" 
              className="rounded-full"
              onClick={language === 'ar' ? handlePrev : handleNext}
              disabled={isAnimating}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
