import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AlertCircle, Home, ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import { SEO } from "@/components/shared/SEO";

export default function NotFound() {
  return (
    <>
      <SEO
        title="Page Not Found - Accurate Management System"
        description="The page you are looking for could not be found. Return to our main site to explore Odoo solutions for Saudi businesses."
        noIndex={true}
      />
      <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-r from-[#eef1ff] to-[#e8f9ee]">
        <Card className="w-full max-w-md mx-4 shadow-lg">
          <CardContent className="pt-8 pb-8">
            <div className="flex flex-col items-center text-center">
              <div className="bg-red-100 p-4 rounded-full mb-4">
                <AlertCircle className="h-10 w-10 text-red-500" />
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">404 - Page Not Found</h1>
              <p className="text-gray-600 mb-8">
                The page you are looking for doesn't exist or has been moved.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
                <Button asChild className="gap-2">
                  <Link to="/">
                    <Home className="h-4 w-4" />
                    Back to Home
                  </Link>
                </Button>
                <Button variant="outline" asChild className="gap-2">
                  <Link to="/">
                    <ArrowLeft className="h-4 w-4" />
                    Go Back
                  </Link>
                </Button>
              </div>
              
              <div className="mt-8 bg-purple-50 p-4 rounded-lg">
                <p className="text-sm text-purple-700">
                  Looking for Odoo solutions? Visit our services page to learn how our certified Odoo Silver Partner team can help your Saudi business.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
