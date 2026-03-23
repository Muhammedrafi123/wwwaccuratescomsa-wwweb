import { useEffect } from "react";
import { SEO } from "@/components/shared/SEO";
import { useLanguage } from "@/contexts/LanguageContext";

export default function InvestorDocument() {
  const { language } = useLanguage();

  useEffect(() => {
    // Optimize for PDF printing
    document.body.style.backgroundColor = 'white';
  }, []);

  return (
    <>
      <SEO
        title="AI-Driven Managed Transportation Platform | Investor Document | Accurate Management Systems"
        description="Comprehensive investor document for AI-driven managed transportation coordination platform. 4PL model, asset-light, scalable logistics solution for Saudi Arabia."
      />

      <div className="bg-white text-gray-900 font-serif">
        {/* Header with Logo */}
        <div className="border-b-4 border-blue-600 p-8 bg-gradient-to-r from-blue-50 to-white">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-4xl font-bold text-blue-900 mb-2">
              AI-DRIVEN MANAGED TRANSPORTATION PLATFORM
            </h1>
            <p className="text-xl text-gray-600">FINAL INVESTOR DOCUMENT</p>
            <p className="text-sm text-gray-500 mt-4">Ultra-Detailed Version | Zero Loss | Investor-Grade</p>
            <div className="mt-6 pt-6 border-t border-gray-300 flex items-center justify-between">
              <div>
                <p className="font-bold text-gray-900">Accurate Management Systems</p>
                <p className="text-sm text-gray-600">Official Odoo Silver Partner | Saudi Arabia</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-600">Prepared For: Investment Partners</p>
                <p className="text-sm text-gray-600">Date: 2026</p>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-6xl mx-auto p-8">
          
          {/* Section 1: Executive Summary */}
          <Section number="1" title="Executive Summary">
            <p className="mb-4">
              We are developing an AI-driven managed transportation coordination platform designed to bridge the gap between logistics demand and supply across Saudi Arabia.
            </p>

            <p className="mb-4">
              The platform operates as a <strong>Fourth-Party Logistics (4PL) layer</strong>, where the company does not own physical assets such as trucks or warehouses. Instead, it focuses on orchestrating, coordinating, and optimizing logistics operations through a controlled and verified network of transport providers.
            </p>

            <SubHeading>Primary Objectives:</SubHeading>
            <BulletList items={[
              "To increase truck utilization across cities and regions",
              "To reduce inefficiencies in logistics coordination",
              "To provide businesses with faster, more reliable access to transportation",
              "To build a scalable digital logistics infrastructure aligned with Saudi Arabia's Vision 2030"
            ]} />

            <p className="mt-6 mb-4">
              Unlike traditional logistics companies that rely on asset-heavy models, this platform is <strong>asset-light</strong>, enabling rapid scalability, lower capital expenditure, and higher operational flexibility.
            </p>

            <p>
              The long-term vision is to position the company as a <strong>core digital infrastructure layer</strong> for logistics in Saudi Arabia and the GCC region.
            </p>
          </Section>

          {/* Section 2: Market Problem */}
          <Section number="2" title="Market Problem (Detailed Analysis)">
            <p className="mb-6">
              The logistics sector in Saudi Arabia faces multiple systemic inefficiencies:
            </p>

            <SubSection title="A. Vendor Dependency">
              <p className="mb-3">Most companies rely on a fixed set of approved transport vendors, resulting in:</p>
              <BulletList items={[
                "Limited flexibility in urgent situations",
                "Delays in finding available vehicles",
                "High dependency on relationships rather than systems"
              ]} />
            </SubSection>

            <SubSection title="B. Inefficient Vendor Onboarding">
              <p className="mb-3">Onboarding new transporters is:</p>
              <BulletList items={[
                "Manual and time-consuming",
                "Based on personal relationships",
                "Lacking standardization"
              ]} />
              <p className="mt-4">This slows down scaling and expansion.</p>
            </SubSection>

            <SubSection title="C. Manual Coordination">
              <p className="mb-3">Current operations rely heavily on:</p>
              <BulletList items={[
                "Phone calls",
                "WhatsApp communication",
                "Manual tracking"
              ]} />
              <p className="mt-4 mb-3">This leads to:</p>
              <BulletList items={[
                "Miscommunication",
                "Delays",
                "Lack of accountability",
                "No centralized data"
              ]} />
            </SubSection>

            <SubSection title="D. Low Truck Utilization">
              <p className="mb-3">A large number of trucks operate below capacity due to:</p>
              <BulletList items={[
                "Lack of demand visibility",
                "Poor allocation systems",
                "Fragmented supply networks"
              ]} />
            </SubSection>

            <SubSection title="E. Lack of Real-Time Visibility">
              <p className="mb-3">There is no centralized system that provides:</p>
              <BulletList items={[
                "Real-time availability of vehicles",
                "Demand-supply matching across locations"
              ]} />
            </SubSection>

            <SubSection title="F. Market Impact">
              <p className="mb-3">These inefficiencies result in:</p>
              <BulletList items={[
                "Increased logistics costs",
                "Delayed deliveries",
                "Underutilized assets",
                "Reduced scalability for businesses"
              ]} />
              <HighlightBox text="This creates a major opportunity in a ~100 billion SAR logistics market" />
            </SubSection>
          </Section>

          {/* Section 3: Solution */}
          <Section number="3" title="Solution (Detailed Positioning)">
            <p className="mb-6">
              We are building a <strong>Managed Transportation Platform</strong> that acts as a centralized coordination layer between logistics demand and supply.
            </p>

            <SubSection title="Core Capabilities">
              <BulletList items={[
                "Real-time visibility of available vehicles",
                "Intelligent matching of demand with supply",
                "Centralized coordination and communication",
                "Standardized execution processes"
              ]} />
            </SubSection>

            <SubSection title="Controlled Network Model">
              <p className="mb-3">Unlike open marketplaces:</p>
              <BulletList items={[
                "Only verified transporters are onboarded",
                "Performance is tracked and monitored",
                "Service quality is controlled"
              ]} />
            </SubSection>

            <SubSection title="Key Value Proposition">
              <SubHeading>For Clients:</SubHeading>
              <BulletList items={[
                "Faster access to transport",
                "Reduced dependency on limited vendors",
                "Improved operational efficiency"
              ]} />
              <SubHeading className="mt-4">For Transporters:</SubHeading>
              <BulletList items={[
                "Increased trip opportunities",
                "Better vehicle utilization",
                "More consistent demand"
              ]} />
            </SubSection>
          </Section>

          {/* Section 4: Business Model */}
          <Section number="4" title="Business Model (Expanded)">
            <p className="mb-6">
              The platform operates as a managed intermediary, focusing on coordination and execution rather than asset ownership.
            </p>

            <SubSection title="Core Functions">
              <BulletList items={[
                "Transporter onboarding and verification",
                "Client acquisition and relationship management",
                "Trip allocation and assignment",
                "Execution monitoring and issue handling"
              ]} />
            </SubSection>

            <SubSection title="Revenue Generation">
              <p className="mb-3">Revenue is generated through:</p>
              <BulletList items={[
                "Commission per trip",
                "Premium services",
                "Enterprise contracts"
              ]} />
            </SubSection>

            <HighlightBox text="No fleet ownership → No capital-heavy assets → High scalability" />
          </Section>

          {/* Section 5: Operational Workflow */}
          <Section number="5" title="Operational Workflow (Detailed)">
            <OrderedList items={[
              "Client submits requirement (origin, destination, load type, timing)",
              "System identifies available transporters",
              "Best-fit transporter is selected",
              "Transporter receives and confirms assignment",
              "Trip execution is monitored in real-time",
              "Delivery is completed and confirmed",
              "Reporting and invoicing are generated"
            ]} />
          </Section>

          {/* Section 6: AI & Technology */}
          <Section number="6" title="AI & Technology Approach (Clear & Specific)">
            <p className="mb-6">
              The platform uses targeted intelligence to improve operational efficiency:
            </p>

            <SubSection title="A. Smart Matching Engine">
              <p className="mb-3">Matches transporters based on:</p>
              <BulletList items={[
                "Location proximity",
                "Vehicle type",
                "Availability"
              ]} />
            </SubSection>

            <SubSection title="B. Load Optimization">
              <BulletList items={[
                "Maximizes utilization of trucks",
                "Reduces empty return trips"
              ]} />
            </SubSection>

            <SubSection title="C. Demand Prediction">
              <BulletList items={[
                "Identifies high-demand routes",
                "Helps pre-position supply"
              ]} />
            </SubSection>

            <SubSection title="D. Route Efficiency">
              <BulletList items={[
                "Suggests optimal routing",
                "Reduces delivery time and cost"
              ]} />
            </SubSection>

            <HighlightBox text="Focus: Practical efficiency, not theoretical AI" />
          </Section>

          {/* Section 7: Defensive Moat */}
          <Section number="7" title="Defensive Moat (Why We Win)">
            <p className="mb-4">
              The company builds defensibility through:
            </p>

            <BulletList items={[
              "Controlled and verified network",
              "Strong relationship-driven onboarding",
              "Operational control layer (beyond software)",
              "Hybrid model (technology + execution)",
              "Deep local market understanding",
              "Regulatory alignment"
            ]} />

            <HighlightBox text="Outcome: High trust, High retention, Strong switching barriers" />
          </Section>

          {/* Section 8: Operational Control */}
          <Section number="8" title="Operational Control & SOP (Detailed)">
            <SubSection title="Transporter Onboarding">
              <BulletList items={[
                "Document verification",
                "Vehicle validation",
                "Compliance checks"
              ]} />
            </SubSection>

            <SubSection title="Trip Execution Control">
              <BulletList items={[
                "Confirmation workflows",
                "Real-time monitoring"
              ]} />
            </SubSection>

            <SubSection title="Failure Handling">
              <BulletList items={[
                "Backup transporter allocation",
                "Delay escalation procedures"
              ]} />
            </SubSection>

            <SubSection title="Dispute Resolution">
              <BulletList items={[
                "Damage claim handling",
                "Responsibility mapping",
                "Resolution protocols"
              ]} />
            </SubSection>

            <HighlightBox text={`Positioning: "We don't just connect — we control execution."`} />
          </Section>

          {/* Section 9: Risk & Responsibility */}
          <Section number="9" title="Risk & Responsibility Structure">
            <SubSection title="Transporters">
              <BulletList items={[
                "Responsible for vehicle, driver, and cargo",
                "Must maintain valid insurance"
              ]} />
            </SubSection>

            <SubSection title="Company">
              <BulletList items={[
                "Responsible for coordination and service delivery",
                "Liability managed through contracts"
              ]} />
            </SubSection>

            <SubSection title="Clients">
              <BulletList items={[
                "Single point of communication"
              ]} />
            </SubSection>
          </Section>

          {/* Section 10: Credit Strategy */}
          <Section number="10" title="Credit Strategy">
            <SubSection title="Phase 1">
              <BulletList items={[
                "No credit",
                "Secure payment model"
              ]} />
            </SubSection>

            <SubSection title="Phase 2">
              <BulletList items={[
                "Limited credit for trusted clients"
              ]} />
            </SubSection>

            <SubSection title="Phase 3">
              <BulletList items={[
                "Structured credit system",
                "Financial integrations"
              ]} />
            </SubSection>
          </Section>

          {/* Section 11: Revenue Model */}
          <Section number="11" title="Revenue Model (Investor-Optimized)">
            <SubSection title="Phase 1">
              <BulletList items={[
                "1% commission",
                "Minimum 50 SAR per trip"
              ]} />
            </SubSection>

            <SubSection title="Phase 2">
              <BulletList items={[
                "2% – 3%"
              ]} />
            </SubSection>

            <SubSection title="Phase 3">
              <BulletList items={[
                "3% – 5% through:",
                "  - Enterprise contracts",
                "  - Priority allocation",
                "  - Premium services"
              ]} />
            </SubSection>

            <HighlightBox text="Ensures: Fast market entry, Long-term profitability" />
          </Section>

          {/* Section 12: Pricing Strategy */}
          <Section number="12" title="Pricing Strategy">
            <BulletList items={[
              "Penetration pricing initially",
              "Value-based pricing over time",
              "Flexible pricing based on: Route, Urgency, Volume"
            ]} />
          </Section>

          {/* Section 13: Market Opportunity */}
          <Section number="13" title="Market Opportunity">
            <BulletList items={[
              "Logistics target: 10% of GDP by 2030",
              "Investment: ~1 trillion SAR",
              "Freight market: ~100 billion SAR"
            ]} />
            <HighlightBox text="Strong government backing + infrastructure growth" />
          </Section>

          {/* Section 14: Strategic Developments */}
          <Section number="14" title="Strategic Developments">
            <BulletList items={[
              "Expansion of Jeddah Islamic Port",
              "Development of logistics zones",
              "Growth of logistics corridors",
              "Saudi–GCC trade expansion"
            ]} />
          </Section>

          {/* Section 15: Local Compliance */}
          <Section number="15" title="Local Compliance & Integration">
            <BulletList items={[
              "Integration with Bayan system",
              "Integration with ELM services",
              "Compliance with transport regulations"
            ]} />
          </Section>

          {/* Section 16: Investment Requirement */}
          <Section number="16" title="Investment Requirement">
            <HighlightBox text="2.5M – 3M SAR" />
            <p className="mt-6 mb-3">Used for:</p>
            <BulletList items={[
              "Product development",
              "Team hiring",
              "Operations",
              "Marketing"
            ]} />
          </Section>

          {/* Section 17: Comprehensive Financial Plan */}
          <Section number="17" title="Comprehensive Financial Plan (Full Breakdown)">
            <SubSection title="Team Costs (~1.1M SAR)">
              <SubHeading>Saudi Team:</SubHeading>
              <BulletList items={[
                "Operations Manager: 144,000 SAR",
                "Sales (2): 192,000 SAR",
                "Customer Support: 60,000 SAR",
                "Business Development: 120,000 SAR"
              ]} />

              <SubHeading className="mt-4">Saudi Tech Team:</SubHeading>
              <BulletList items={[
                "Technical Lead: 144,000 SAR",
                "Project Manager: 120,000 SAR",
                "Senior Developer: 120,000 SAR"
              ]} />

              <SubHeading className="mt-4">India Tech Team:</SubHeading>
              <BulletList items={[
                "Backend Developers (2): 72,000 SAR",
                "Frontend Developer: 36,000 SAR",
                "QA: 24,000 SAR"
              ]} />

              <SubHeading className="mt-4">Design:</SubHeading>
              <BulletList items={[
                "UI/UX Designer: 42,000 SAR"
              ]} />
            </SubSection>

            <SubSection title="Other Costs">
              <BulletList items={[
                "Office & Infrastructure: ~235,000 SAR",
                "Technology: ~400K – 500K SAR",
                "Marketing: ~200,000 SAR",
                "Travel: ~96,000 SAR",
                "Miscellaneous: ~250,000 SAR"
              ]} />
            </SubSection>

            <HighlightBox text="Total Investment: 2.5M – 3M SAR" />
          </Section>

          {/* Section 18: Monthly Burn */}
          <Section number="18" title="Monthly Burn">
            <HighlightBox text="~100K – 110K SAR" />
          </Section>

          {/* Section 19: Revenue Projection */}
          <Section number="19" title="Revenue Projection">
            <SubSection title="Year 1">
              <BulletList items={[
                "40–50 trips/day",
                "~800K SAR"
              ]} />
            </SubSection>

            <SubSection title="Year 2">
              <BulletList items={[
                "120 trips/day",
                "~3.4M SAR"
              ]} />
            </SubSection>

            <SubSection title="Year 3">
              <BulletList items={[
                "250 trips/day",
                "~10M+ SAR"
              ]} />
            </SubSection>
          </Section>

          {/* Section 20: Break-Even */}
          <Section number="20" title="Break-Even">
            <BulletList items={[
              "~70 trips/day",
              "12–16 months"
            ]} />
          </Section>

          {/* Section 21: ROI */}
          <Section number="21" title="ROI">
            <HighlightBox text="2x–3x within 3 years" />
          </Section>

          {/* Section 22: Unit Economics */}
          <Section number="22" title="Unit Economics">
            <BulletList items={[
              "Low customer acquisition cost",
              "High retention rate",
              "Increasing margins over time",
              "Scalable with volume"
            ]} />
          </Section>

          {/* Section 23: Exit Strategy */}
          <Section number="23" title="Exit Strategy">
            <BulletList items={[
              "Acquisition by logistics companies (Aramex, DHL)",
              "Acquisition by tech platforms",
              "Strategic buyout"
            ]} />
          </Section>

          {/* Section 24: Key Advantages */}
          <Section number="24" title="Key Advantages">
            <BulletList items={[
              "Asset-light model",
              "AI-driven efficiency",
              "Strong market demand",
              "Scalable operations",
              "Cost-efficient team structure"
            ]} />
          </Section>

          {/* Section 25: Risks & Mitigation */}
          <Section number="25" title="Risks & Mitigation">
            <SubSection title="Risks">
              <BulletList items={[
                "Cash flow challenges",
                "Operational complexity",
                "Legal exposure"
              ]} />
            </SubSection>

            <SubSection title="Mitigation">
              <BulletList items={[
                "No-credit initial model",
                "Strong contracts",
                "Controlled scaling"
              ]} />
            </SubSection>
          </Section>

          {/* Section 26: Future Expansion */}
          <Section number="26" title="Future Expansion">
            <BulletList items={[
              "Full TMS platform",
              "GPS tracking integration",
              "Advanced analytics",
              "GCC expansion"
            ]} />
          </Section>

          {/* Section 27: Conclusion */}
          <Section number="27" title="Conclusion">
            <p>
              This platform represents a scalable, high-growth opportunity that combines real logistics demand, operational depth, and technology-driven efficiency.
            </p>
            <p className="mt-4">
              Aligned with Saudi Arabia's Vision 2030, it is positioned to become a key player in the transformation of the logistics ecosystem.
            </p>
          </Section>

          {/* Final Note */}
          <div className="mt-12 pt-8 border-t-2 border-gray-300 bg-blue-50 p-6 rounded">
            <p className="text-center font-bold text-lg text-blue-900 mb-2">
              ✓ Ultra-Detailed | ✓ Nothing Missing | ✓ Investor-Grade | ✓ Ready for Word/PDF
            </p>
            <p className="text-center text-sm text-gray-600 mt-4">
              © 2026 Accurate Management Systems. All Rights Reserved.<br/>
              Official Odoo Silver Partner | Saudi Arabia
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

// Helper Components
function Section({ number, title, children }: { number: string; title: string; children: React.ReactNode }) {
  return (
    <div className="mb-10 page-break-inside-avoid">
      <div className="flex items-start gap-4 mb-4">
        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-lg">
          {number}
        </div>
        <h2 className="text-2xl font-bold text-blue-900">{title}</h2>
      </div>
      <div className="ml-14">{children}</div>
    </div>
  );
}

function SubSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-6 pl-0">
      <h3 className="text-lg font-semibold text-gray-800 mb-3">{title}</h3>
      <div>{children}</div>
    </div>
  );
}

function SubHeading({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`font-semibold text-gray-900 mb-2 ${className}`}>{children}</p>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="list-disc list-inside space-y-2 text-gray-800">
      {items.map((item, idx) => (
        <li key={idx} className="ml-4">
          {item}
        </li>
      ))}
    </ul>
  );
}

function OrderedList({ items }: { items: string[] }) {
  return (
    <ol className="list-decimal list-inside space-y-3 text-gray-800">
      {items.map((item, idx) => (
        <li key={idx} className="ml-4">
          {item}
        </li>
      ))}
    </ol>
  );
}

function HighlightBox({ text }: { text: string }) {
  return (
    <div className="bg-blue-100 border-l-4 border-blue-600 p-4 my-6 rounded">
      <p className="text-blue-900 font-semibold text-center">→ {text}</p>
    </div>
  );
}
