import { NextResponse } from "next/server";
import bcrypt from "bcrypt";
import { connectDB } from "@/lib/db";
import User from "@/lib/models/userModel";
import OtpModel from "@/lib/models/otpModel";
import { transporter, otpEmailHtml } from "@/lib/helpers/mailer";
import { signupSchema } from "@/lib/validation";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";

export async function POST(req: Request) {
  try {
    const ip = getClientIp(req);
    if (!checkRateLimit(ip, 5, 10 * 60 * 1000)) {
      return NextResponse.json(
        { message: "Too many signup attempts. Try again later." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const validation = signupSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { message: "Invalid input", errors: validation.error.issues },
        { status: 400 }
      );
    }

    const { email, password, fullName } = validation.data;

    await connectDB();
    const existing = await User.findOne({ email });
    if (existing)
      return NextResponse.json({ message: "Email already registered" }, { status: 400 });

    const hashedPassword = await bcrypt.hash(password, 10);
    const otp = Math.floor(100000 + Math.random() * 900000);
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000);

    await OtpModel.create({ otp, email, fullName, hashedPassword, expiresAt });

    await transporter.sendMail({
      from: '"Startupname" <companyname@gmail.com>',
      to: email,
      subject: "Email Verification - Your OTP Code",
      html: otpEmailHtml(otp, "email verification", fullName),
    });

    return NextResponse.json({ message: "OTP sent to your email." });
  } catch (err) {
    console.error("Signup error:", err);
    return NextResponse.json({ message: "An error occurred during signup." }, { status: 500 });
  }
}
