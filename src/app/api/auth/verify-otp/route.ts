import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import User from "@/lib/models/userModel";
import OtpModel from "@/lib/models/otpModel";
import { generateToken } from "@/lib/helpers/generateToken";
import { verifyOtpSchema } from "@/lib/validation";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const validation = verifyOtpSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { message: "Invalid input", errors: validation.error.issues },
        { status: 400 }
      );
    }

    const { otp } = validation.data;
    const otpInt = parseInt(otp);

    await connectDB();
    const stored = await OtpModel.findOne({ otp: otpInt });

    if (!stored)
      return NextResponse.json({ message: "OTP not found or expired" }, { status: 400 });
    if (new Date() > stored.expiresAt)
      return NextResponse.json({ message: "OTP expired" }, { status: 400 });

    const user = await new User({
      email:      stored.email,
      fullName:   stored.fullName,
      password:   stored.hashedPassword,
      isVerified: true,
    }).save();

    await OtpModel.deleteOne({ otp: otpInt });

    const token = generateToken(user);

    const response = NextResponse.json({ 
      message: "Email verified!", 
      token 
    });
    response.cookies.set("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60,
      path: "/",
    });
    response.cookies.set("isAuthed", "true", {
      httpOnly: false,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60,
      path: "/",
    });

    return response;
  } catch (err) {
    console.error("OTP verification error:", err);
    return NextResponse.json({ message: "An error occurred during OTP verification." }, { status: 500 });
  }
}
