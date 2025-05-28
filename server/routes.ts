import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import fs from "fs";
import path from "path";

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact form submission endpoint
  app.post("/api/contact", async (req, res) => {
    try {
      const { name, email, phone, company, message } = req.body;
      
      // Validate required fields
      if (!name || !email || !phone || !message) {
        return res.status(400).json({ 
          message: "Missing required fields. Please provide name, email, phone and message." 
        });
      }
      
      // In a production environment, this would:
      // 1. Store the contact submission in a database
      // 2. Send an email notification to the admin
      // 3. Send a confirmation email to the user
      
      // For now, we'll just log the submission and return success
      console.log("Contact form submission received:", {
        name,
        email,
        phone,
        company: company || "Not provided",
        message,
        timestamp: new Date().toISOString()
      });
      
      return res.status(200).json({ 
        message: "Thank you for contacting us. We'll get back to you soon!" 
      });
    } catch (error) {
      console.error("Error processing contact form:", error);
      return res.status(500).json({ 
        message: "An error occurred while processing your request. Please try again later." 
      });
    }
  });

  // Newsletter subscription endpoint
  app.post("/api/subscribe", async (req, res) => {
    try {
      const { email } = req.body;
      
      if (!email) {
        return res.status(400).json({ 
          message: "Email address is required." 
        });
      }
      
      // In a production environment, this would:
      // 1. Validate the email format
      // 2. Check if the email is already subscribed
      // 3. Add the email to a newsletter service like Mailchimp
      
      console.log("Newsletter subscription:", {
        email,
        timestamp: new Date().toISOString()
      });
      
      return res.status(200).json({ 
        message: "Thank you for subscribing to our newsletter!" 
      });
    } catch (error) {
      console.error("Error processing subscription:", error);
      return res.status(500).json({ 
        message: "An error occurred while processing your subscription. Please try again later." 
      });
    }
  });

  // Example endpoint for demo request
  app.post("/api/schedule-demo", async (req, res) => {
    try {
      const { name, email, phone, company, preferredDate, message } = req.body;
      
      if (!name || !email || !phone || !preferredDate) {
        return res.status(400).json({ 
          message: "Missing required fields. Please provide name, email, phone and preferred date." 
        });
      }
      
      console.log("Demo request received:", {
        name,
        email,
        phone,
        company: company || "Not provided",
        preferredDate,
        message: message || "No additional message",
        timestamp: new Date().toISOString()
      });
      
      return res.status(200).json({ 
        message: "Thank you for your interest! We'll contact you to confirm your demo appointment." 
      });
    } catch (error) {
      console.error("Error processing demo request:", error);
      return res.status(500).json({ 
        message: "An error occurred while scheduling your demo. Please try again later." 
      });
    }
  });

  // Auto-update routing endpoint
  app.post("/api/update-route", async (req, res) => {
    try {
      const { oldPath, newPath, component } = req.body;
      
      // Read the current App.tsx file
      const appTsxPath = path.join(process.cwd(), "client/src/App.tsx");
      let content = fs.readFileSync(appTsxPath, "utf8");
      
      // Update the English route
      const oldRoutePattern = `<Route path="${oldPath}" component={${component}} />`;
      const newRoutePattern = `<Route path="${newPath}" component={${component}} />`;
      content = content.replace(oldRoutePattern, newRoutePattern);
      
      // Update the Arabic route
      const oldArRoutePattern = `<Route path="/ar${oldPath}" component={${component}} />`;
      const newArRoutePattern = `<Route path="/ar${newPath}" component={${component}} />`;
      content = content.replace(oldArRoutePattern, newArRoutePattern);
      
      // Write the updated file
      fs.writeFileSync(appTsxPath, content, "utf8");
      
      res.json({ success: true, message: "Routes updated successfully" });
    } catch (error) {
      console.error("Error updating routes:", error);
      res.status(500).json({ success: false, error: "Failed to update routes" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
