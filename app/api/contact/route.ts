import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, service, message } = body;

    // Validation
    if (!name || String(name).trim().length < 2) {
      return NextResponse.json(
        { error: "Name must be at least 2 characters." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(String(email).trim())) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (!message || String(message).trim().length < 10) {
      return NextResponse.json(
        { error: "Message must be at least 10 characters." },
        { status: 400 }
      );
    }

    console.log("[Contact Submission]", {
      timestamp: new Date().toISOString(),
      name,
      email,
      phone,
      service,
      message,
    });

    const smtpHost = process.env.SMTP_HOST || "smtp.gmail.com";
    const smtpUser = process.env.SMTP_USER || "dhmsolutions9@gmail.com";
    const rawPass = process.env.SMTP_PASS || "";
    const smtpPass = rawPass.replace(/\s+/g, "");
    const emailTo = process.env.CONTACT_EMAIL_TO || "dhmsolutions9@gmail.com";

    if (smtpHost && smtpUser && smtpPass) {
      const transporter =
        smtpHost === "smtp.gmail.com"
          ? nodemailer.createTransport({
              service: "gmail",
              auth: { user: smtpUser, pass: smtpPass },
            })
          : nodemailer.createTransport({
              host: smtpHost,
              port: Number(process.env.SMTP_PORT || 465),
              secure: (process.env.SMTP_PORT || "465") === "465",
              auth: { user: smtpUser, pass: smtpPass },
            });

      const htmlBody = `
        <div style="font-family: 'Inter', Arial, sans-serif; background: #070A0D; color: #F5F5F5; padding: 32px; border-radius: 12px; max-width: 600px; border: 1px solid rgba(214,161,38,0.25);">
          <div style="border-bottom: 2px solid #D6A126; padding-bottom: 16px; margin-bottom: 24px;">
            <h2 style="color: #D6A126; margin: 0; font-size: 22px;">New Contact Enquiry — DHM Solutions</h2>
            <p style="color: #9FA3A8; font-size: 12px; margin: 6px 0 0;">Received from the DHM Solutions website contact form</p>
          </div>
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
            <tr>
              <td style="padding: 10px 0; color: #9FA3A8; width: 140px; font-size: 13px;">Full Name:</td>
              <td style="padding: 10px 0; color: #F5F5F5; font-weight: 600; font-size: 14px;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; color: #9FA3A8; font-size: 13px;">Email Address:</td>
              <td style="padding: 10px 0; font-size: 14px;"><a href="mailto:${email}" style="color: #D6A126; text-decoration: none; font-weight: 600;">${email}</a></td>
            </tr>
            ${
              phone
                ? `<tr>
                    <td style="padding: 10px 0; color: #9FA3A8; font-size: 13px;">Phone Number:</td>
                    <td style="padding: 10px 0; color: #F5F5F5; font-size: 14px;">${phone}</td>
                  </tr>`
                : ""
            }
            ${
              service
                ? `<tr>
                    <td style="padding: 10px 0; color: #9FA3A8; font-size: 13px;">Interested Service:</td>
                    <td style="padding: 10px 0; color: #D6A126; font-size: 14px; font-weight: 600;">${service}</td>
                  </tr>`
                : ""
            }
          </table>
          <div style="background: #0C1014; border: 1px solid rgba(255,255,255,0.08); border-radius: 8px; padding: 20px;">
            <p style="color: #9FA3A8; font-size: 11px; text-transform: uppercase; letter-spacing: 0.1em; margin: 0 0 10px; font-weight: 700;">Client Message</p>
            <p style="color: #F5F5F5; line-height: 1.7; margin: 0; font-size: 14px; white-space: pre-wrap;">${message}</p>
          </div>
          <div style="margin-top: 24px; padding-top: 16px; border-top: 1px solid rgba(255,255,255,0.06); display: flex; justify-content: space-between; align-items: center;">
            <span style="color: #70757B; font-size: 11px;">Timestamp: ${new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })} IST</span>
            <span style="color: #D6A126; font-size: 11px; font-weight: 600;">DHM Solutions</span>
          </div>
        </div>
      `;

      await transporter.sendMail({
        from: `"DHM Solutions Contact" <${smtpUser}>`,
        to: emailTo,
        replyTo: email,
        subject: `New Project Enquiry from ${name} [${service || "General"}] — DHM Solutions`,
        html: htmlBody,
        text: `New Enquiry from ${name} (${email})\n\nPhone: ${phone || "N/A"}\nService: ${service || "N/A"}\n\nMessage:\n${message}`,
      });
    }

    return NextResponse.json({
      success: true,
      message:
        "Thank you! We've received your message and will get back to you within 24 hours.",
    });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : String(err);
    console.error("[API /contact] Error:", errorMsg);
    return NextResponse.json(
      { error: "Failed to send message. Please try again or email us directly." },
      { status: 500 }
    );
  }
}
