import { MailService } from '@sendgrid/mail';

if (!process.env.SENDGRID_API_KEY) {
  throw new Error("SENDGRID_API_KEY environment variable must be set");
}

const mailService = new MailService();
mailService.setApiKey(process.env.SENDGRID_API_KEY);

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
    const emailData: any = {
      to: params.to,
      from: params.from,
      subject: params.subject,
      text: params.text,
      html: params.html,
    };
    
    if (params.cc && params.cc.length > 0) {
      emailData.cc = params.cc;
    }
    
    await mailService.send(emailData);
    return true;
  } catch (error) {
    console.error('SendGrid email error:', error);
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
    from: 'roshan@accurates.com.sa',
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
        <p style="color: #666; margin: 5px 0;">Official Odoo Partner in Saudi Arabia</p>
      </div>
      
      <h2 style="color: #333;">Thank you for contacting us, ${customerName}!</h2>
      
      <p style="line-height: 1.6; color: #555;">
        We have received your inquiry and appreciate your interest in our Odoo ERP solutions. 
        Our team will review your message and get back to you within 24 hours.
      </p>
      
      <div style="background-color: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
        <h3 style="color: #1ea18c; margin-top: 0;">Why Choose Accurate?</h3>
        <ul style="color: #555; line-height: 1.6;">
          <li>Official Odoo Partner</li>
          <li>120+ Successful Odoo Projects</li>
          <li>Serving 14+ regions across Saudi Arabia</li>
          <li>Specialized in local compliance (ZATCA, Aramco)</li>
          <li>Dedicated support team</li>
        </ul>
      </div>
      
      <div style="background-color: #1ea18c; color: white; padding: 20px; border-radius: 8px; text-align: center;">
        <h3 style="margin-top: 0; color: white;">Need Immediate Assistance?</h3>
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

Why Choose Accurate?
- Official Odoo Partner
- 120+ Successful Odoo Projects  
- Serving 14+ regions across Saudi Arabia
- Specialized in local compliance (ZATCA, Aramco)
- Dedicated support team

Need Immediate Assistance?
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