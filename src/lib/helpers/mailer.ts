import nodemailer from "nodemailer";

export const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export function otpEmailHtml(otp: number, action: string, fullName?: string): string {
  const name = fullName || 'User';
  return `
    <div style="background-color:black;padding:40px;color:white;font-family:sans-serif;text-align:center;">
      <h1 style="color:white;">Startupname</h1>
      <h4 style="color:rgb(34,255,0);">Hello ${name},</h4>
      <p>Complete your ${action} by using the following OTP:</p>
      <p style="background:#2A5C95;padding:15px;border-radius:10px;font-size:20px;font-weight:bold;display:inline-block;">${otp}</p>
      <p><i>(Tap and hold or double-click to copy)</i></p>
    </div>
  `;
}
