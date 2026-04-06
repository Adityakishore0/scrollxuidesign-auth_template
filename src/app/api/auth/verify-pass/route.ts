import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import OtpModel from "@/lib/models/otpModel";
import { generateResetToken } from "@/lib/helpers/generateToken";
import { verifyPassSchema } from "@/lib/validation";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const validation = verifyPassSchema.safeParse(body);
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

    const resetToken = generateResetToken(stored.email!);

    await OtpModel.deleteOne({ otp: otpInt });

    return NextResponse.json({ 
      success: true, 
      message: "OTP verified. Reset your password now.",
      resetToken 
    });
  } catch (err) {
    console.error("Verify pass error:", err);
    return NextResponse.json({ message: "An error occurred." }, { status: 500 });
  }
}
