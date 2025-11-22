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
  const blogTitle = "How AI Is Transforming Site-Safety: A New Era of Proactive Protection";
  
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
        title="How AI Is Transforming Site-Safety: A New Era of Proactive Protection"
        description="From reactive incident tracking to intelligent hazard prevention — how AI is redefining workplace safety. Discover core capabilities, business value, and implementation strategies."
        keywords={[
          "AI workplace safety",
          "Intelligent hazard detection",
          "Real-time safety monitoring",
          "Proactive risk management",
          "Computer vision safety",
          "IoT safety solutions",
          "Safety AI technology"
        ]}
        ogType="article"
      />
      
      {/* Gradient Header */}
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-600 text-white py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <Link href="/blog">
              <Button variant="secondary" className="mb-6 rounded-full" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" /> Back to Blog
              </Button>
            </Link>
          </div>
        </div>
      </section>
      
      <main className="pb-8">
        {/* Blog Header */}
        <section className="py-12 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="inline-block bg-blue-100 text-blue-700 text-sm px-4 py-1.5 rounded-full font-bold">
                  Safety Technology
                </span>
                <div className="flex items-center text-gray-500 text-sm">
                  <Calendar className="h-4 w-4 mr-1" />
                  <span>November 22, 2025</span>
                </div>
                <div className="flex items-center text-gray-500 text-sm">
                  <Clock className="h-4 w-4 mr-1" />
                  <span>12 min read</span>
                </div>
                <div className="flex items-center ml-auto">
                  <Popover open={shareOpen} onOpenChange={setShareOpen}>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className="rounded-full" size="sm">
                        <Share2 className="h-4 w-4 mr-2" /> 
                        Share
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-2" side="bottom" align="end">
                      <div className="grid gap-2">
                        <div className="flex items-center justify-between p-2">
                          <h4 className="font-bold text-sm">
                            Share this article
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
              
              <h1 className="text-4xl lg:text-5xl font-black text-[#000000] mb-4">
                How AI Is Transforming Site-Safety: A New Era of Proactive Protection
              </h1>
              
              <p className="text-xl text-gray-700 mb-6 font-semibold">
                From reactive incident tracking to intelligent hazard prevention — how AI is redefining workplace safety.
              </p>
              
              {/* Author Info */}
              <div className="flex items-center gap-4 mb-8 p-4 bg-gray-50 rounded-lg">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center">
                  <User className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">
                    Accurates Team
                  </h3>
                  <p className="text-gray-600 text-sm mb-2">
                    AI & Safety Solutions Experts
                  </p>
                </div>
              </div>
              
              {/* Table of Contents */}
              <Card className="mb-8">
                <CardContent className="p-6">
                  <h3 className="font-bold text-lg mb-4" data-testid="text-toc-title">
                    Table of Contents
                  </h3>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-center">
                      <ChevronRight className="w-4 h-4 text-blue-600 mr-2" />
                      <a href="#introduction" className="hover:text-blue-600 transition-colors" data-testid="link-toc-introduction">
                        Introduction
                      </a>
                    </li>
                    <li className="flex items-center">
                      <ChevronRight className="w-4 h-4 text-blue-600 mr-2" />
                      <a href="#q1" className="hover:text-blue-600 transition-colors" data-testid="link-toc-q1">
                        Q1: Why is AI for safety becoming mission-critical now?
                      </a>
                    </li>
                    <li className="flex items-center">
                      <ChevronRight className="w-4 h-4 text-blue-600 mr-2" />
                      <a href="#q2" className="hover:text-blue-600 transition-colors" data-testid="link-toc-q2">
                        Q2: Core Capabilities
                      </a>
                    </li>
                    <li className="flex items-center">
                      <ChevronRight className="w-4 h-4 text-blue-600 mr-2" />
                      <a href="#q3" className="hover:text-blue-600 transition-colors" data-testid="link-toc-q3">
                        Q3: Business Value
                      </a>
                    </li>
                    <li className="flex items-center">
                      <ChevronRight className="w-4 h-4 text-blue-600 mr-2" />
                      <a href="#q4" className="hover:text-blue-600 transition-colors" data-testid="link-toc-q4">
                        Q4: Implementation Challenges
                      </a>
                    </li>
                    <li className="flex items-center">
                      <ChevronRight className="w-4 h-4 text-blue-600 mr-2" />
                      <a href="#q5" className="hover:text-blue-600 transition-colors" data-testid="link-toc-q5">
                        Q5: Future Outlook
                      </a>
                    </li>
                    <li className="flex items-center">
                      <ChevronRight className="w-4 h-4 text-blue-600 mr-2" />
                      <a href="#conclusion" className="hover:text-blue-600 transition-colors" data-testid="link-toc-conclusion">
                        Conclusion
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
            <div className="max-w-4xl mx-auto">
              
              {/* Introduction */}
              <div className="mb-12">
                <h2 id="introduction" className="text-3xl font-bold text-gray-900 mb-6">Introduction</h2>
                <p className="text-lg text-gray-700 mb-4 leading-relaxed">
                  In today's fast-moving industrial and field environments, safety management is no longer just about checking boxes. Organisations are under increasing pressure to go beyond compliance, to protect workers, reduce risk exposure, and build a culture of "safety always" rather than "safety sometimes". As such, the adoption of AI-powered safety technologies is emerging as a game-changer.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed">
                  In this interview-style exploration, we walk through why safety AI matters, what it can deliver, and how organisations like Accurate Management System are helping implement it.
                </p>
              </div>

              {/* Q1 */}
              <div className="mb-12 p-6 bg-blue-50 rounded-lg border-l-4 border-l-blue-600">
                <h3 id="q1" className="text-2xl font-bold text-gray-900 mb-4">Q1: Why is AI for safety becoming mission-critical now?</h3>
                
                <Card className="mb-6">
                  <CardContent className="p-4 bg-white">
                    <p className="text-lg text-gray-800 italic mb-4 font-semibold">
                      "Because traditional safety management is inherently reactive. You wait for an incident, fill out reports, or spot a behaviour after the fact. With AI, you flip that paradigm: you detect hazards in real time, intervene before the incident happens, and build richer data for continuous improvement."
                    </p>
                  </CardContent>
                </Card>

                <h4 className="text-lg font-bold text-gray-900 mb-4">Some of the drivers include:</h4>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start">
                    <span className="inline-block w-2 h-2 rounded-full bg-blue-600 mt-2 mr-3 flex-shrink-0"></span>
                    <span><strong>Increasing complexity of operational environments</strong> (heavy equipment, multiple zones, remote or lone workers)</span>
                  </li>
                  <li className="flex items-start">
                    <span className="inline-block w-2 h-2 rounded-full bg-blue-600 mt-2 mr-3 flex-shrink-0"></span>
                    <span><strong>The cost of downtime, regulatory fines and reputational damage</strong> associated with incidents</span>
                  </li>
                  <li className="flex items-start">
                    <span className="inline-block w-2 h-2 rounded-full bg-blue-600 mt-2 mr-3 flex-shrink-0"></span>
                    <span><strong>The maturity of enabling technologies</strong> (edge computing, computer vision, IoT wearables)</span>
                  </li>
                  <li className="flex items-start">
                    <span className="inline-block w-2 h-2 rounded-full bg-blue-600 mt-2 mr-3 flex-shrink-0"></span>
                    <span><strong>A cultural shift toward data-driven decision-making</strong> in safety, health & environment (SHE) frameworks</span>
                  </li>
                </ul>
              </div>

              {/* Q2 */}
              <div className="mb-12">
                <h3 id="q2" className="text-2xl font-bold text-gray-900 mb-4">Q2: What are the core capabilities an AI safety solution must deliver?</h3>
                
                <Card className="mb-6">
                  <CardContent className="p-4 bg-blue-50">
                    <p className="text-gray-800 font-semibold">From what companies like Accurate are offering, the key capabilities include:</p>
                  </CardContent>
                </Card>

                <div className="space-y-6">
                  <div className="p-4 border-l-4 border-l-blue-600 bg-gray-50">
                    <h4 className="font-bold text-gray-900 mb-3">Real-time hazard/behaviour detection</h4>
                    <ul className="space-y-2 text-gray-700 ml-4">
                      <li>• Using computer vision to monitor worker behaviour (e.g., PPE worn or not, unsafe postures, presence in restricted zones)</li>
                      <li>• Using IoT sensors/wearables to track environment (gas leaks, heat stress, motion/vitals)</li>
                    </ul>
                  </div>

                  <div className="p-4 border-l-4 border-l-blue-600 bg-gray-50">
                    <h4 className="font-bold text-gray-900 mb-3">Automated alerting & response</h4>
                    <ul className="space-y-2 text-gray-700 ml-4">
                      <li>• Triggering alarms/notifications when a breach or unsafe act is detected</li>
                      <li>• Escalation workflows: supervisor intervention, permit stop, area lockdown</li>
                    </ul>
                  </div>

                  <div className="p-4 border-l-4 border-l-blue-600 bg-gray-50">
                    <h4 className="font-bold text-gray-900 mb-3">Dashboarding & analytics</h4>
                    <ul className="space-y-2 text-gray-700 ml-4">
                      <li>• Collecting event/near-miss/hazard data into a central platform</li>
                      <li>• Generating insights: which zones have most violations, which behaviours repeat, what times are high risk</li>
                    </ul>
                  </div>

                  <div className="p-4 border-l-4 border-l-blue-600 bg-gray-50">
                    <h4 className="font-bold text-gray-900 mb-3">Pre-emptive/predictive risk control</h4>
                    <ul className="space-y-2 text-gray-700 ml-4">
                      <li>• Using historical + real-time data to identify patterns and intervene before an incident</li>
                      <li>• Using AI to suggest mitigation (e.g., shift scheduling, training refresh, site layout change)</li>
                    </ul>
                  </div>

                  <div className="p-4 border-l-4 border-l-blue-600 bg-gray-50">
                    <h4 className="font-bold text-gray-900 mb-3">Scalable deployment</h4>
                    <ul className="space-y-2 text-gray-700 ml-4">
                      <li>• Multi-site, multi-zone support, integration with existing systems (ERP/SCADA/EHS)</li>
                      <li>• On-premises or hybrid/edge deployment options for latency/availability</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Q3 */}
              <div className="mb-12">
                <h3 id="q3" className="text-2xl font-bold text-gray-900 mb-4">Q3: What business value can this deliver?</h3>
                
                <div className="space-y-3">
                  <div className="p-4 bg-red-50 rounded-lg border-l-4 border-l-red-600">
                    <p className="text-gray-800"><strong>Lower incident frequency & severity</strong> → less injury, less legal/regulatory exposure.</p>
                  </div>
                  <div className="p-4 bg-green-50 rounded-lg border-l-4 border-l-green-600">
                    <p className="text-gray-800"><strong>Reduced downtime</strong> → fewer stoppages for investigations or unsafe conditions.</p>
                  </div>
                  <div className="p-4 bg-blue-50 rounded-lg border-l-4 border-l-blue-600">
                    <p className="text-gray-800"><strong>Improved compliance</strong> → more transparent, auditable records, better alignment with SHE standards.</p>
                  </div>
                  <div className="p-4 bg-purple-50 rounded-lg border-l-4 border-l-purple-600">
                    <p className="text-gray-800"><strong>Behavioural change & culture improvement</strong> → data-driven insights help strengthen safety culture rather than relying purely on manual auditing.</p>
                  </div>
                  <div className="p-4 bg-orange-50 rounded-lg border-l-4 border-l-orange-600">
                    <p className="text-gray-800"><strong>Cost savings</strong> → by preventing incidents and optimising safety workflows, there's a bottom-line impact (fewer claims, lower insurance premiums, less equipment damage).</p>
                  </div>
                </div>
              </div>

              {/* Q4 */}
              <div className="mb-12">
                <h3 id="q4" className="text-2xl font-bold text-gray-900 mb-6">Q4: What are common implementation challenges and how to address them?</h3>
                
                <h4 className="font-bold text-lg text-gray-900 mb-4">Challenges:</h4>
                <ul className="space-y-2 text-gray-700 mb-8 ml-4">
                  <li>• <strong>Data quality & system integration:</strong> legacy equipment, multiple zones, patchy connectivity.</li>
                  <li>• <strong>Change-management:</strong> getting frontline teams to trust and work with AI alerts, not see them as intrusive "big brother".</li>
                  <li>• <strong>False positives/negatives:</strong> tuning AI models to the specific site context is critical.</li>
                  <li>• <strong>Privacy & ethical concerns:</strong> monitoring people's behaviour can raise issues.</li>
                  <li>• <strong>Scalability & cost:</strong> edge devices, sensors, cameras all add cost; proof-of-concept vs full roll-out must be managed.</li>
                </ul>

                <h4 className="font-bold text-lg text-gray-900 mb-4">Addressing them:</h4>
                <div className="space-y-3">
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-gray-800"><strong>Start with a pilot zone,</strong> collect data, tune the system before full rollout.</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-gray-800"><strong>Engage frontline workers early</strong>—explain benefits, show how alerts support them, not penalise them.</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-gray-800"><strong>Use phased deployment:</strong> critical zones first (high risk) then expand.</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-gray-800"><strong>Integrate AI platform</strong> with existing EHS/ERP systems so insights become part of normal workflows.</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-gray-800"><strong>Establish clear data governance & privacy policies</strong> upfront.</p>
                  </div>
                </div>
              </div>

              {/* Q5 */}
              <div className="mb-12">
                <h3 id="q5" className="text-2xl font-bold text-gray-900 mb-6">Q5: What does the future look like for Safety AI?</h3>
                
                <div className="space-y-4">
                  <div className="p-4 bg-gray-50 rounded-lg border-l-4 border-l-blue-600">
                    <p className="text-gray-800"><strong>Edge AI will proliferate:</strong> more processing at edge devices/cameras to reduce latency and increase reliability in remote/hazardous zones.</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg border-l-4 border-l-blue-600">
                    <p className="text-gray-800"><strong>Wearables + biometrics:</strong> monitoring fatigue, vitals, posture in real-time to intervene before physical incident.</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg border-l-4 border-l-blue-600">
                    <p className="text-gray-800"><strong>Advanced behavioural analytics:</strong> combining video, sensor and contextual data to predict "hot moments" rather than simply detect violations.</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg border-l-4 border-l-blue-600">
                    <p className="text-gray-800"><strong>Generative AI & digital assistants:</strong> frontline voice/text assistants to guide workers through safe procedures, flag risks proactively.</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg border-l-4 border-l-blue-600">
                    <p className="text-gray-800"><strong>Integration with digital-twin / simulation platforms:</strong> test site changes virtually and evaluate safety impact before physical changes.</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg border-l-4 border-l-blue-600">
                    <p className="text-gray-800"><strong>Regulatory convergence:</strong> as governments and boards expect more proactive risk management, safety AI will become a standard part of SHE programs.</p>
                  </div>
                </div>
              </div>

              {/* Conclusion */}
              <div className="mb-12 bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-lg">
                <h2 id="conclusion" className="text-3xl font-bold text-gray-900 mb-4">Conclusion</h2>
                <p className="text-lg text-gray-800 leading-relaxed">
                  AI is no longer a "nice to have" in safety management — it is becoming a strategic enabler for organisations who operate in complex, high-risk environments. By shifting from reactive to proactive, from incident-driven to insight-driven, companies can build a safer, smarter, more resilient operational foundation. For those ready to take that leap, partnering with experienced implementers like Accurate Management System offers a structured path forward.
                </p>
              </div>

              {/* CTA Section */}
              <div className="mt-12 p-8 bg-blue-600 text-white rounded-lg text-center">
                <h3 className="text-2xl font-bold mb-3">
                  Ready to Transform Your Safety?
                </h3>
                <p className="text-blue-100 mb-6">
                  Contact our team to explore how AI can enhance your site safety and operational resilience.
                </p>
                <Link href="/contact">
                  <Button size="lg" variant="secondary" className="rounded-full">
                    Get in Touch
                    <ArrowRight className="w-5 h-5 ml-2" />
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
