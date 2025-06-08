import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CalendarDays, Mail, Phone, Building, MessageSquare, User, Lock } from "lucide-react";
import { format } from "date-fns";
import { useState } from "react";

interface ContactSubmission {
  id: number;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  service?: string;
  message: string;
  timestamp: string;
}

export default function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === "admin" && password === "Acc#786") {
      setIsAuthenticated(true);
      setError("");
    } else {
      setError("Invalid credentials");
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <Lock className="h-12 w-12 text-gray-400" />
            </div>
            <CardTitle>Admin Access</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <Input
                  type="text"
                  placeholder="Username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>
              <div>
                <Input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              {error && (
                <div className="text-red-600 text-sm text-center">{error}</div>
              )}
              <Button type="submit" className="w-full">
                Login
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  const { data: submissions, isLoading } = useQuery<ContactSubmission[]>({
    queryKey: ["/api/admin/contacts"],
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-6xl mx-auto">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-300 rounded w-1/4 mb-6"></div>
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-32 bg-gray-300 rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Contact Submissions</h1>
          <p className="text-gray-600">
            All contact form submissions from the website
          </p>
          <div className="mt-4 flex items-center gap-4">
            <Badge variant="secondary" className="text-sm">
              Total: {submissions?.length || 0} submissions
            </Badge>
            <Badge variant="outline" className="text-sm">
              Latest: {submissions?.[0] && submissions[0].timestamp ? format(new Date(submissions[0].timestamp), 'MMM d, yyyy') : 'None'}
            </Badge>
          </div>
        </div>

        <div className="space-y-6">
          {submissions?.length === 0 ? (
            <Card>
              <CardContent className="p-12 text-center">
                <MessageSquare className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No submissions yet</h3>
                <p className="text-gray-500">
                  Contact form submissions will appear here when customers reach out.
                </p>
              </CardContent>
            </Card>
          ) : (
            submissions?.map((submission) => (
              <Card key={submission.id} className="shadow-sm hover:shadow-md transition-shadow">
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 bg-[#1ea18c] text-white rounded-full flex items-center justify-center">
                        <User className="h-5 w-5" />
                      </div>
                      <div>
                        <CardTitle className="text-lg font-semibold text-gray-900">
                          {submission.name}
                        </CardTitle>
                        <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                          <CalendarDays className="h-4 w-4" />
                          {submission.timestamp ? format(new Date(submission.timestamp), 'MMM d, yyyy at h:mm a') : 'Date not available'}
                        </div>
                      </div>
                    </div>
                    <Badge variant="outline">ID #{submission.id}</Badge>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center gap-3">
                      <Mail className="h-4 w-4 text-gray-400" />
                      <div>
                        <p className="text-sm font-medium text-gray-700">Email</p>
                        <p className="text-sm text-gray-600">{submission.email}</p>
                      </div>
                    </div>
                    
                    {submission.phone && (
                      <div className="flex items-center gap-3">
                        <Phone className="h-4 w-4 text-gray-400" />
                        <div>
                          <p className="text-sm font-medium text-gray-700">Phone</p>
                          <p className="text-sm text-gray-600">{submission.phone}</p>
                        </div>
                      </div>
                    )}
                    
                    {submission.company && (
                      <div className="flex items-center gap-3">
                        <Building className="h-4 w-4 text-gray-400" />
                        <div>
                          <p className="text-sm font-medium text-gray-700">Company</p>
                          <p className="text-sm text-gray-600">{submission.company}</p>
                        </div>
                      </div>
                    )}
                    
                    {submission.service && (
                      <div className="flex items-center gap-3">
                        <MessageSquare className="h-4 w-4 text-gray-400" />
                        <div>
                          <p className="text-sm font-medium text-gray-700">Service Interest</p>
                          <p className="text-sm text-gray-600">{submission.service}</p>
                        </div>
                      </div>
                    )}
                  </div>
                  
                  <Separator />
                  
                  <div>
                    <p className="text-sm font-medium text-gray-700 mb-2">Message</p>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">
                        {submission.message}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex gap-2 pt-2">
                    <a
                      href={`mailto:${submission.email}?subject=Re: Your inquiry to Accurate Management System`}
                      className="inline-flex items-center gap-2 px-3 py-2 bg-[#1ea18c] text-white text-sm rounded-lg hover:bg-[#178e7a] transition-colors"
                    >
                      <Mail className="h-4 w-4" />
                      Reply via Email
                    </a>
                    {submission.phone && (
                      <a
                        href={`https://wa.me/966536326303?text=Hello ${submission.name}, thank you for contacting Accurate Management System. I'm responding to your inquiry about ${submission.service || 'our services'}.`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-3 py-2 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 transition-colors"
                      >
                        <Phone className="h-4 w-4" />
                        WhatsApp Reply
                      </a>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
}