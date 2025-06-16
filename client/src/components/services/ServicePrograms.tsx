import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Clock, Users } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

interface ServiceProgram {
  id: number;
  title: string;
  description: string;
  duration: string;
  level: string;
  participants: string;
  format: string;
  features: string[];
}

interface ServiceProgramsProps {
  title: {
    en: string;
    ar: string;
  };
  subtitle: {
    en: string;
    ar: string;
  };
  programs: ServiceProgram[];
  backgroundColor?: string;
}

export default function ServicePrograms({ 
  title, 
  subtitle, 
  programs, 
  backgroundColor = "bg-gray-50" 
}: ServiceProgramsProps) {
  const { language } = useLanguage();

  return (
    <section className={`py-20 ${backgroundColor}`}>
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {language === 'ar' ? title.ar : title.en}
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            {language === 'ar' ? subtitle.ar : subtitle.en}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {programs.map((program) => (
            <Card key={program.id} className="h-full hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between mb-4">
                  <CardTitle className="text-xl font-bold">{program.title}</CardTitle>
                  <Badge variant="secondary">{program.level}</Badge>
                </div>
                <CardDescription className="text-base">
                  {program.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-primary" />
                    <span className="text-sm text-gray-600">{program.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-primary" />
                    <span className="text-sm text-gray-600">{program.participants}</span>
                  </div>
                </div>
                <div className="mb-4">
                  <p className="text-sm font-medium text-gray-700 mb-2">
                    {language === 'ar' ? 'صيغة الخدمة:' : 'Service Format:'}
                  </p>
                  <p className="text-sm text-gray-600">{program.format}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-700 mb-3">
                    {language === 'ar' ? 'محتويات البرنامج:' : 'Program Content:'}
                  </p>
                  <ul className="space-y-2">
                    {program.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-600">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}