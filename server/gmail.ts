import nodemailer from 'nodemailer';

if (!process.env.WEBMAIL_EMAIL || !process.env.WEBMAIL_PASSWORD) {
  throw new Error("WEBMAIL_EMAIL and WEBMAIL_PASSWORD environment variables must be set");
}

// Create webmail SMTP transporter for domain mail server
const transporter = nodemailer.createTransport({
  host: 'mail.amzsys.com',
  port: 465,
  secure: true,
  auth: {
    user: process.env.WEBMAIL_EMAIL,
    pass: process.env.WEBMAIL_PASSWORD,
  },
  tls: {
    rejectUnauthorized: false
  }
});

interface EmailParams {
  to: string;
  cc?: string[];
  from: string;
  subject: string;
  text: string;
  html: string;
}

export async function sendEmail(params: EmailParams): Promise<boolean> {
  try {
    await transporter.sendMail({
      from: params.from,
      to: params.to,
      cc: params.cc,
      subject: params.subject,
      text: params.text,
      html: params.html,
    });
    return true;
  } catch (error) {
    console.error('Webmail email error:', error);
    return false;
  }
}

// Function to send contact form emails
export async function sendContactFormEmail(data: {
  name: string;
  email: string;
  phone?: string;
  whatsapp?: string;
  company?: string;
  service?: string;
  message: string;
}) {
  const { name, email, phone, whatsapp, company, service, message } = data;
  
  const emailHtml = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
      <h2 style="color: #1ea18c; border-bottom: 2px solid #1ea18c; padding-bottom: 10px;">
        New Contact Form Submission
      </h2>
      
      <div style="background-color: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
        <h3 style="color: #333; margin-top: 0;">Contact Details</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        ${phone ? `<p><strong>Phone:</strong> ${phone}</p>` : ''}
        ${whatsapp ? `<p><strong>WhatsApp:</strong> ${whatsapp}</p>` : ''}
        ${company ? `<p><strong>Company:</strong> ${company}</p>` : ''}
        ${service ? `<p><strong>Service Interested:</strong> ${service}</p>` : ''}
      </div>
      
      <div style="background-color: #fff; padding: 20px; border: 1px solid #ddd; border-radius: 8px;">
        <h3 style="color: #333; margin-top: 0;">Message</h3>
        <p style="line-height: 1.6; color: #555;">${message.replace(/\n/g, '<br>')}</p>
      </div>
      
      <div style="margin-top: 20px; padding: 15px; background-color: #e8f5f3; border-radius: 8px; text-align: center;">
        <p style="margin: 0; color: #1ea18c; font-weight: bold;">
          Accurate Management System - Odoo ERP Solutions
        </p>
        <p style="margin: 5px 0 0 0; color: #666; font-size: 14px;">
          accurates.com.sa | +966536326303
        </p>
      </div>
    </div>
  `;

  const emailText = `
New Contact Form Submission

Contact Details:
Name: ${name}
Email: ${email}
${phone ? `Phone: ${phone}` : ''}
${whatsapp ? `WhatsApp: ${whatsapp}` : ''}
${company ? `Company: ${company}` : ''}
${service ? `Service Interested: ${service}` : ''}

Message:
${message}

---
Accurate Management System - Odoo ERP Solutions
accurates.com.sa | +966536326303
  `;

  return await sendEmail({
    to: 'info@accurates.com.sa',
    cc: ['roshan@accurates.com.sa'],
    from: process.env.WEBMAIL_EMAIL!,
    subject: `New Contact Form Submission from ${name}`,
    text: emailText,
    html: emailHtml,
  });
}

// Function to send auto-reply to customer
export async function sendAutoReply(customerEmail: string, customerName: string) {
  const emailHtml = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
      <div style="text-align: center; margin-bottom: 30px;">
        <h1 style="color: #1ea18c; margin: 0;">Accurate Management System</h1>
        <p style="color: #666; margin: 5px 0 0 0;">Official Odoo Partner in Saudi Arabia</p>
      </div>
      
      <h2 style="color: #333;">Thank you for contacting us!</h2>
      
      <p style="font-size: 16px; line-height: 1.6; color: #555;">
        Dear ${customerName},
      </p>
      
      <p style="font-size: 16px; line-height: 1.6; color: #555;">
        We have received your inquiry and appreciate your interest in our Odoo ERP solutions. 
        Our team will review your message and get back to you within 24 hours.
      </p>
      
      <div style="background-color: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
        <h3 style="color: #1ea18c; margin-top: 0;">How can we help you today?</h3>
        <p style="margin: 10px 0; font-size: 18px;">
          📞 Call/WhatsApp: +966536326303<br>
          📧 Email: roshan@accurates.com.sa
        </p>
        <p style="margin: 0; opacity: 0.9;">
          Visit our website: accurates.com.sa
        </p>
      </div>
      
      <p style="color: #666; font-size: 14px; text-align: center; margin-top: 30px;">
        This is an automated response. Please do not reply to this email.
      </p>
    </div>
  `;

  const emailText = `
Thank you for contacting Accurate Management System!

Dear ${customerName},

We have received your inquiry and appreciate your interest in our Odoo ERP solutions. Our team will review your message and get back to you within 24 hours.

How can we help you today?
Call/WhatsApp: +966536326303
Email: roshan@accurates.com.sa
Website: accurates.com.sa

---
This is an automated response. Please do not reply to this email.
  `;

  return await sendEmail({
    to: customerEmail,
    from: 'roshan@accurates.com.sa',
    subject: 'Thank you for contacting Accurate Management System',
    text: emailText,
    html: emailHtml,
  });
}