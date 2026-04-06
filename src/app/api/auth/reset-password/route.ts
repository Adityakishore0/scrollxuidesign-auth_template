import { NextResponse } from "next/server";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { connectDB } from "@/lib/db";
import User from "@/lib/models/userModel";
import { resetPasswordSchema } from "@/lib/validation";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const validation = resetPasswordSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { message: "Invalid input", errors: validation.error.issues },
        { status: 400 }
      );
    }

    const { email, newPassword, resetToken } = validation.data;

    try {
      const decoded = jwt.verify(resetToken, process.env.JWT_SECRET!) as { email: string };
      if (decoded.email !== email) {
        return NextResponse.json(
          { message: "Invalid reset token" },
          { status: 401 }
        );
      }
    } catch (err) {
      return NextResponse.json(
        { message: "Reset token expired or invalid" },
        { status: 401 }
      );
    }

    await connectDB();
    const user = await User.findOne({ email });
    if (!user)
      return NextResponse.json({ message: "User not found" }, { status: 404 });

    user.password = await bcrypt.hash(newPassword, 10);
    await user.save();

    return NextResponse.json({ success: true, message: "Password reset successfully" });
  } catch (err) {
    console.error("Reset password error:", err);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}
