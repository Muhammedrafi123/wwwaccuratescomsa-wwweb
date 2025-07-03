import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { useLanguage } from "@/contexts/LanguageContext";
import { ArrowRight, Calculator, TrendingDown, CheckCircle } from "lucide-react";
import GeolocationGuard from "@/components/shared/GeolocationGuard";

export default function PricingPromo() {
  const { language } = useLanguage();



  return (
    <GeolocationGuard allowedCountries={['SA']} fallbackComponent={null}>
      <section className="py-16 md:py-24 bg-gradient-to-br from-primary/5 via-white to-secondary/5 relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-secondary/5 rounded-full blur-3xl"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              
              {/* Left Content */}
              <div className={`space-y-8 ${language === 'ar' ? 'lg:order-2 text-right' : ''}`}>
                
                {/* Badge */}
                <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
                  <TrendingDown className="h-4 w-4" />
                  <span>
                    {language === 'ar' ? 'عرض محدود' : 'Limited Time Offer'}
                  </span>
                </div>

                {/* Main Headline */}
                <div className="space-y-4">
                  <h2 className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight">
                    {language === 'ar' ? (
                      <>
                        وفر حتى <span className="text-primary">7,000 ريال</span>
                        <br />
                        على تطبيق أودو
                      </>
                    ) : (
                      <>
                        Save up to <span className="text-primary">7,000 SAR</span>
                        <br />
                        on Odoo Implementation
                      </>
                    )}
                  </h2>
                  
                  <p className="text-xl text-gray-600 leading-relaxed">
                    {language === 'ar' 
                      ? 'احصل على تسعير شفاف وحسابات دقيقة لمشروعك. استخدم حاسبة التسعير المتقدمة لمعرفة التكلفة الحقيقية لتطبيق أودو.'
                      : 'Get transparent pricing and accurate calculations for your project. Use our advanced pricing calculator to discover the real cost of Odoo implementation.'
                    }
                  </p>
                </div>

                {/* Key Benefits */}
                <div className="space-y-3">
                  {[
                    language === 'ar' ? 'حسابات فورية ودقيقة' : 'Instant accurate calculations',
                    language === 'ar' ? 'أسعار شفافة بدون مفاجآت' : 'Transparent pricing, no surprises',
                    language === 'ar' ? 'مقارنة سهلة بين الخيارات' : 'Easy comparison between options'
                  ].map((benefit, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                      <span className="text-gray-700 font-medium">{benefit}</span>
                    </div>
                  ))}
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-white font-semibold px-8 py-4 text-lg group">
                    <Link href="/services/odoo-implementation-pricing">
                      <Calculator className="h-5 w-5 mr-2" />
                      {language === 'ar' ? 'احسب التكلفة الآن' : 'Calculate Cost Now'}
                      <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                  
                  <Button asChild variant="outline" size="lg" className="border-primary text-primary hover:bg-primary hover:text-white font-semibold px-8 py-4 text-lg">
                    <Link href="/contact">
                      {language === 'ar' ? 'تحدث مع خبير' : 'Talk to an Expert'}
                    </Link>
                  </Button>
                </div>

                {/* Trust indicators */}
                <div className="pt-4 border-t border-gray-200">
                  <div className="flex flex-wrap items-center gap-6 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-primary" />
                      <span>{language === 'ar' ? 'شريك أودو فضي معتمد' : 'Certified Odoo Silver Partner'}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-primary" />
                      <span>{language === 'ar' ? '100+ مشروع ناجح' : '100+ Successful Projects'}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Visual */}
              <div className={`${language === 'ar' ? 'lg:order-1' : ''}`}>
                <div className="relative">
                  {/* Pricing Card Mock-up */}
                  <div className="bg-white rounded-2xl shadow-2xl p-8 border border-gray-100">
                    <div className="space-y-6">
                      
                      {/* Header */}
                      <div className="text-center space-y-2">
                        <h3 className="text-2xl font-bold text-gray-900">
                          {language === 'ar' ? 'حاسبة تكلفة أودو' : 'Odoo Cost Calculator'}
                        </h3>
                        <p className="text-gray-600">
                          {language === 'ar' ? 'أحصل على تقدير دقيق في ثوانٍ' : 'Get accurate estimates in seconds'}
                        </p>
                      </div>

                      {/* Sample modules */}
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-3 bg-primary/5 rounded-lg">
                          <div className="flex items-center gap-2">
                            <span className="font-medium text-gray-700">
                              {language === 'ar' ? 'المبيعات' : 'Sales'}
                            </span>
                            <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">
                              {language === 'ar' ? 'الأول' : '1st'}
                            </span>
                          </div>
                          <span className="text-primary font-bold">7,000 SAR</span>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div className="flex items-center gap-2">
                            <span className="font-medium text-gray-600">
                              {language === 'ar' ? 'المشتريات' : 'Purchase'}
                            </span>
                            <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
                              {language === 'ar' ? '1000- ريال' : '-1,000 SAR'}
                            </span>
                          </div>
                          <span className="text-gray-700 font-bold">6,000 SAR</span>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div className="flex items-center gap-2">
                            <span className="font-medium text-gray-600">
                              {language === 'ar' ? 'المخزون' : 'Inventory'}
                            </span>
                            <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
                              {language === 'ar' ? '2000- ريال' : '-2,000 SAR'}
                            </span>
                          </div>
                          <span className="text-gray-700 font-bold">5,000 SAR</span>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div className="flex items-center gap-2">
                            <span className="font-medium text-gray-600">
                              {language === 'ar' ? 'المحاسبة' : 'Accounting'}
                            </span>
                            <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
                              {language === 'ar' ? '3000- ريال' : '-3,000 SAR'}
                            </span>
                          </div>
                          <span className="text-gray-700 font-bold">4,000 SAR</span>
                        </div>
                      </div>

                      {/* Total with discount */}
                      <div className="border-t pt-4 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-gray-600">
                            {language === 'ar' ? 'المجموع (بدون خصم)' : 'Individual Total'}
                          </span>
                          <span className="text-gray-600 line-through">29,000 SAR</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-primary font-medium">
                            {language === 'ar' ? 'خصم الحزمة المتكاملة' : 'Complete Bundle Discount'}
                          </span>
                          <span className="text-primary font-bold">-7,000 SAR</span>
                        </div>
                        <div className="flex items-center justify-between text-xl font-bold text-gray-900 pt-2 border-t">
                          <span>{language === 'ar' ? 'الإجمالي' : 'Total Package'}</span>
                          <span className="text-primary">22,000 SAR</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Floating elements */}
                  <div className="absolute -top-4 -right-4 bg-primary text-white p-3 rounded-full shadow-lg">
                    <Calculator className="h-6 w-6" />
                  </div>
                  <div className="absolute -bottom-4 -left-4 bg-green-500 text-white px-4 py-2 rounded-full shadow-lg text-sm font-bold">
                    {language === 'ar' ? 'وفر 7000 ريال' : 'Save 7,000 SAR'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </GeolocationGuard>
  );
}