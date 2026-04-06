import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import { connectDB } from "@/lib/db";
import User from "@/lib/models/userModel";

export async function GET(req: Request) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    if (!token) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || "your_secret_key") as any;
    const userId = decoded.id;

    await connectDB();
    const user = await User.findById(userId).select("-password -resetPasswordToken -resetPasswordExpires");

    if (!user) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    return NextResponse.json({
      user: {
        _id: user._id,
        email: user.email,
        fullName: user.fullName,
        avatar: user.avatar,
        isVerified: user.isVerified,
      },
    });
  } catch (err) {
    console.error("User fetch error:", err);
    return NextResponse.json({ message: "An error occurred." }, { status: 500 });
  }
}
