import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

// Flag icons as SVG components
const UKFlag = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 30" width="20" height="10">
    <clipPath id="a">
      <path d="M0 0v30h60V0z"/>
    </clipPath>
    <clipPath id="b">
      <path d="M30 15h30v15zv15H0zH0V0zV0h30z"/>
    </clipPath>
    <g clipPath="url(#a)">
      <path d="M0 0v30h60V0z" fill="#012169"/>
      <path d="M0 0l60 30m0-30L0 30" stroke="#fff" strokeWidth="6"/>
      <path d="M0 0l60 30m0-30L0 30" clipPath="url(#b)" stroke="#C8102E" strokeWidth="4"/>
      <path d="M30 0v30M0 15h60" stroke="#fff" strokeWidth="10"/>
      <path d="M30 0v30M0 15h60" stroke="#C8102E" strokeWidth="6"/>
    </g>
  </svg>
);

const SaudiFlag = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 600" width="20" height="14">
    <rect width="900" height="600" fill="#006c35"/>
    <g transform="translate(225,120) scale(0.9)">
      <path fill="#fff" d="M0,0h500v150H0z"/>
      <path fill="#006c35" d="M150,20c0,0,3.3,2.1,5,2.1c1.7,0,5-2.1,5-2.1v-10c0,0-3.3,2.1-5,2.1s-5-2.1-5-2.1z"/>
      <path fill="#006c35" d="M170,25h160v15h-160z"/>
      <path fill="#006c35" d="M270,90c-10,0-20-10-20-20c0-10,10-20,20-20s20,10,20,20C290,80,280,90,270,90z"/>
    </g>
  </svg>
);

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();
  const [location, navigate] = useLocation();

  const handleLanguageChange = (newLanguage: 'en' | 'ar') => {
    // First update the language in context
    setLanguage(newLanguage);
    
    // Then navigate to the appropriate URL
    let newPath = location;
    
    // If we're switching to Arabic
    if (newLanguage === 'ar') {
      // If we're already on an Arabic URL, don't do anything
      if (location.startsWith('/ar')) {
        return;
      }
      // Otherwise, add /ar prefix
      newPath = `/ar${location === '/' ? '' : location}`;
    } 
    // If we're switching to English
    else {
      // If we're on an Arabic URL, remove the /ar prefix
      if (location.startsWith('/ar')) {
        newPath = location.substring(3) || '/';
      }
    }
    
    // Navigate to the new path
    navigate(newPath);
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="rounded-full h-8 w-8">
          {language === 'en' ? <UKFlag /> : <SaudiFlag />}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-[120px]">
        <DropdownMenuItem onClick={() => handleLanguageChange('en')} className="cursor-pointer">
          <UKFlag />
          <span className="ml-2">English</span>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => handleLanguageChange('ar')} className="cursor-pointer">
          <SaudiFlag />
          <span className="ml-2">العربية</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}