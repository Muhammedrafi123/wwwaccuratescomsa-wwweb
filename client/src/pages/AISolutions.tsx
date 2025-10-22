import { useEffect, useState } from "react";
import { Link } from "wouter";
import { Shield, Eye, Truck, Play, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AISolutions() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = (x / rect.width) * 100;
    setSliderPosition(Math.max(0, Math.min(100, percentage)));
  };

  const handleMouseDown = () => setIsDragging(true);
  const handleMouseUp = () => setIsDragging(false);

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.touches[0].clientX - rect.left;
    const percentage = (x / rect.width) * 100;
    setSliderPosition(Math.max(0, Math.min(100, percentage)));
  };

  const handleTouchStart = () => setIsDragging(true);
  const handleTouchEnd = () => setIsDragging(false);

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-cyan-700 text-white py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Transforming Workplace Safety with AI Solutions
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto">
              At Accurates AI, we redefine safety with intelligent tools that monitor, detect,
              and enhance compliance in real time.
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Link href="/contact">
                <Button size="lg" className="bg-white text-blue-900 hover:bg-blue-50">
                  Know More
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                <Play className="mr-2 h-5 w-5" />
                Watch Demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-4xl md:text-5xl font-black mb-6 text-left">
            ABOUT<br />
            ACCURATES AI
          </h2>
          <p className="text-lg text-gray-700 mb-8 max-w-3xl">
            Accurates AI is a leader in AI-driven safety solutions,
            empowering industries to prevent risks and ensure compliance.
            Our innovative technology enables smarter, safer workplaces.
          </p>
          <Link href="/about">
            <Button variant="default" size="lg">
              More about us
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-3 gap-8">
            {/* PPE Detection */}
            <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                <Shield className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold mb-4">PPE Detection</h3>
              <p className="text-gray-600 mb-6">
                Our system identifies missing helmets, masks, and other protective
                gear, helping you maintain compliance and protect workers.
              </p>
              <Link href="/contact">
                <Button variant="link" className="p-0 text-blue-600">
                  Know More <ArrowRight className="ml-1 h-4 w-4" />
                </Button>
              </Link>
            </div>

            {/* Facial Recognition */}
            <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-cyan-100 rounded-full flex items-center justify-center mb-6">
                <Eye className="h-8 w-8 text-cyan-600" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Facial Recognition</h3>
              <p className="text-gray-600 mb-6">
                Ensure workplace security with facial recognition technology that
                tracks access and attendance seamlessly.
              </p>
              <Link href="/contact">
                <Button variant="link" className="p-0 text-blue-600">
                  Know More <ArrowRight className="ml-1 h-4 w-4" />
                </Button>
              </Link>
            </div>

            {/* Fleet Management */}
            <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                <Truck className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Fleet Management</h3>
              <p className="text-gray-600 mb-6">
                Monitor and manage on-site vehicles to improve safety and
                operational efficiency.
              </p>
              <Link href="/contact">
                <Button variant="link" className="p-0 text-blue-600">
                  Know More <ArrowRight className="ml-1 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* AI Safety Demo Section */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto max-w-5xl text-center">
          <h2 className="text-4xl font-bold mb-6">See AI Safety in Action</h2>
          <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
            Experience how our AI technology transforms workplace safety monitoring with real-time detection and intelligent zone management.
          </p>
          
          {/* Before/After Placeholder */}
          <div className="relative bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl overflow-hidden shadow-2xl aspect-video max-w-4xl mx-auto">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <Play className="h-20 w-20 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500 text-lg">Interactive Demo Coming Soon</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-blue-900 to-cyan-700 text-white">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Try our Product for{' '}
            <span className="bg-gradient-to-r from-cyan-300 to-blue-300 bg-clip-text text-transparent">
              FREE
            </span>
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Experience a 14-day trial of our AI-powered workplace safety
            solutions, designed for seamless construction monitoring.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/contact">
              <Button size="lg" className="bg-white text-blue-900 hover:bg-blue-50">
                Know More
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
              <Play className="mr-2 h-5 w-5" />
              Watch Demo
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
