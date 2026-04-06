import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import User from "@/lib/models/userModel";
import OtpModel from "@/lib/models/otpModel";
import { transporter, otpEmailHtml } from "@/lib/helpers/mailer";
import { forgotPasswordSchema } from "@/lib/validation";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";

export async function POST(req: Request) {
  try {
    const ip = getClientIp(req);
    if (!checkRateLimit(ip, 5, 15 * 60 * 1000)) {
      return NextResponse.json(
        { message: "Too many password reset requests. Try again later." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const validation = forgotPasswordSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { message: "Invalid input", errors: validation.error.issues },
        { status: 400 }
      );
    }

    const { email } = validation.data;

    await connectDB();
    const user = await User.findOne({ email });
    if (!user)
      return NextResponse.json({ message: "No user found with that email" }, { status: 400 });

    const otp = Math.floor(100000 + Math.random() * 900000);
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000);

    await OtpModel.create({ otp, email, expiresAt });

    await transporter.sendMail({
      from: '"Startupname" <companyname@gmail.com>',
      to: email,
      subject: "Password Reset - Your OTP Code",
      html: otpEmailHtml(otp, "password reset", user.fullName),
    });

    return NextResponse.json({ message: "OTP sent to your email." });
  } catch (err) {
    console.error("Forgot password error:", err);
    return NextResponse.json({ message: "An error occurred." }, { status: 500 });
  }
}
