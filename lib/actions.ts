"use server";

import nodemailer from "nodemailer";

export interface ContactFormState {
  status: "idle" | "success" | "error";
  message: string;
  errors?: {
    name?: string;
    email?: string;
    phone?: string;
    service?: string;
    message?: string;
  };
}

function validateContactForm(data: {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}): ContactFormState["errors"] | null {
  const errors: ContactFormState["errors"] = {};

  if (!data.name || data.name.trim().length < 2) {
    errors.name = "Name must be at least 2 characters.";
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!data.email || !emailRegex.test(data.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (!data.message || data.message.trim().length < 10) {
    errors.message = "Message must be at least 10 characters.";
  }

  return Object.keys(errors).length > 0 ? errors : null;
}

export async function sendContactEmail(
  prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const data = {
    name: String(formData.get("name") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim(),
    phone: String(formData.get("phone") ?? "").trim(),
    service: String(formData.get("service") ?? "").trim(),
    message: String(formData.get("message") ?? "").trim(),
  };

  // Validate
  const errors = validateContactForm(data);
  if (errors) {
    return { status: "error", message: "Please fix the errors below.", errors };
  }

  // Log submission for development / backup
  console.log("[Contact Form Submission]", {
    timestamp: new Date().toISOString(),
    ...data,
  });

  const smtpHost = process.env.SMTP_HOST;
  const smtpUser = process.env.SMTP_USER;
  const rawPass = process.env.SMTP_PASS;
  const smtpPass = rawPass ? rawPass.replace(/\s+/g, "") : "";
  const emailTo = process.env.CONTACT_EMAIL_TO || "dhmsolutions9@gmail.com";

  if (smtpHost && smtpUser && smtpPass) {
    try {
      const transporter =
        smtpHost === "smtp.gmail.com"
          ? nodemailer.createTransport({
              service: "gmail",
              auth: {
                user: smtpUser,
                pass: smtpPass,
              },
            })
          : nodemailer.createTransport({
              host: smtpHost,
              port: Number(process.env.SMTP_PORT || 465),
              secure: (process.env.SMTP_PORT || "465") === "465",
              auth: {
                user: smtpUser,
                pass: smtpPass,
              },
            });

      const htmlBody = `
        <div style="font-family: 'Inter', Arial, sans-serif; background: #070A0D; color: #F5F5F5; padding: 32px; border-radius: 8px; max-width: 600px;">
          <div style="border-bottom: 2px solid #D6A126; padding-bottom: 16px; margin-bottom: 24px;">
            <h2 style="color: #D6A126; margin: 0; font-size: 22px;">New Contact Enquiry — DHM Solutions</h2>
          </div>
          <table style="width: 100%; border-collapse: collapse;">
            <tr><td style="padding: 8px 0; color: #9FA3A8; width: 120px;">Name</td><td style="padding: 8px 0; color: #F5F5F5; font-weight: 600;">${data.name}</td></tr>
            <tr><td style="padding: 8px 0; color: #9FA3A8;">Email</td><td style="padding: 8px 0;"><a href="mailto:${data.email}" style="color: #D6A126;">${data.email}</a></td></tr>
            ${data.phone ? `<tr><td style="padding: 8px 0; color: #9FA3A8;">Phone</td><td style="padding: 8px 0; color: #F5F5F5;">${data.phone}</td></tr>` : ""}
            ${data.service ? `<tr><td style="padding: 8px 0; color: #9FA3A8;">Service</td><td style="padding: 8px 0; color: #F5F5F5;">${data.service}</td></tr>` : ""}
          </table>
          <div style="margin-top: 24px; background: #0C1014; border: 1px solid rgba(255,255,255,0.08); border-radius: 6px; padding: 16px;">
            <p style="color: #9FA3A8; font-size: 12px; margin: 0 0 8px;">Message</p>
            <p style="color: #F5F5F5; line-height: 1.6; margin: 0; white-space: pre-wrap;">${data.message}</p>
          </div>
          <p style="color: #70757B; font-size: 11px; margin-top: 24px;">Received: ${new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })} IST</p>
        </div>
      `;

      await transporter.sendMail({
        from: `"DHM Solutions Contact" <${smtpUser}>`,
        to: emailTo,
        replyTo: data.email,
        subject: `New Enquiry from ${data.name} — DHM Solutions`,
        html: htmlBody,
        text: `New contact enquiry from ${data.name} (${data.email}).\n\nPhone: ${data.phone || "N/A"}\nService: ${data.service || "N/A"}\n\nMessage:\n${data.message}`,
      });
    } catch (err) {
      console.error("[Contact Form] Failed to send email:", err);
      // Fall through — still return success to the user (we have the console log backup)
    }
  } else {
    console.log(
      "[Contact Form] SMTP not configured — running in demo mode. Set SMTP_HOST, SMTP_USER, SMTP_PASS in .env.local to enable email sending."
    );
  }

  return {
    status: "success",
    message:
      "Thank you! We've received your message and will get back to you within 24 hours.",
  };
}
