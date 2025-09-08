import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { MessageCircle, X, Send, Minimize2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function LiveChat() {
  const { language } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: language === 'ar' 
        ? "مرحباً! كيف يمكنني مساعدتك اليوم؟"
        : "Hello! How can I help you today?",
      sender: "agent",
      timestamp: new Date()
    }
  ]);

  const handleSendMessage = () => {
    if (message.trim()) {
      const newMessage = {
        id: messages.length + 1,
        text: message,
        sender: "user",
        timestamp: new Date()
      };
      setMessages([...messages, newMessage]);
      setMessage("");
      
      // Simulate agent response (in real implementation, this would connect to your chat service)
      setTimeout(() => {
        const agentResponse = {
          id: messages.length + 2,
          text: language === 'ar'
            ? "شكراً لك على رسالتك. سيتم الرد عليك قريباً من قبل أحد ممثلي خدمة العملاء."
            : "Thank you for your message. A customer service representative will respond to you shortly.",
          sender: "agent",
          timestamp: new Date()
        };
        setMessages(prev => [...prev, agentResponse]);
      }, 1000);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  if (!isOpen) {
    return (
      <div className="fixed bottom-6 left-6 z-[9998]">
        <button
          onClick={() => setIsOpen(true)}
          className="bg-primary hover:bg-primary/90 text-white p-4 rounded-full shadow-lg transition-all duration-300 hover:scale-110 relative"
          aria-label={language === 'ar' ? "فتح الدردشة المباشرة" : "Open Live Chat"}
        >
          <MessageCircle className="w-6 h-6" />
          {/* Online indicator */}
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
        </button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-6 left-6 z-[9998]">
      {isMinimized ? (
        <div className="bg-white border border-gray-200 rounded-lg shadow-lg p-3 min-w-[280px]">
          <div className={`flex items-center justify-between ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-sm font-medium">
                {language === 'ar' ? 'دردشة مباشرة' : 'Live Chat'}
              </span>
            </div>
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsMinimized(false)}
                className="h-6 w-6 p-0"
              >
                <MessageCircle className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsOpen(false)}
                className="h-6 w-6 p-0"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white border border-gray-200 rounded-lg shadow-xl w-[350px] h-[450px] flex flex-col">
          {/* Header */}
          <div className={`bg-primary text-white p-4 rounded-t-lg flex items-center justify-between ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
            <div className={`flex items-center gap-3 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                <MessageCircle className="w-4 h-4" />
              </div>
              <div className={language === 'ar' ? 'text-right' : ''}>
                <h3 className="font-semibold text-sm">
                  {language === 'ar' ? 'دردشة مباشرة' : 'Live Chat'}
                </h3>
                <p className="text-xs opacity-90">
                  {language === 'ar' ? 'متصل الآن' : 'Online now'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsMinimized(true)}
                className="h-6 w-6 p-0 text-white hover:bg-white/20"
              >
                <Minimize2 className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsOpen(false)}
                className="h-6 w-6 p-0 text-white hover:bg-white/20"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 space-y-3 overflow-y-auto">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === 'user' 
                  ? (language === 'ar' ? 'justify-start' : 'justify-end')
                  : (language === 'ar' ? 'justify-end' : 'justify-start')
                }`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-lg text-sm ${
                    msg.sender === 'user'
                      ? 'bg-primary text-white'
                      : 'bg-gray-100 text-gray-800'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="p-4 border-t border-gray-200">
            <div className="flex gap-2">
              <Input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder={language === 'ar' ? 'اكتب رسالتك...' : 'Type your message...'}
                className={`flex-1 ${language === 'ar' ? 'text-right' : ''}`}
                dir={language === 'ar' ? 'rtl' : 'ltr'}
              />
              <Button 
                onClick={handleSendMessage}
                size="sm"
                className="px-3"
                disabled={!message.trim()}
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
            <p className="text-xs text-gray-500 mt-2 text-center">
              {language === 'ar' 
                ? 'نحن هنا لمساعدتك! اسأل عن خدمات أودو'
                : 'We\'re here to help! Ask about our Odoo services'
              }
            </p>
          </div>
        </div>
      )}
    </div>
  );
}