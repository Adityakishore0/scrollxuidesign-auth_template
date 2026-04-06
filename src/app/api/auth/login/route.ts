import { NextResponse } from "next/server";
import bcrypt from "bcrypt";
import { connectDB } from "@/lib/db";
import User from "@/lib/models/userModel";
import { generateToken } from "@/lib/helpers/generateToken";
import { loginSchema } from "@/lib/validation";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";

export async function POST(req: Request) {
  try {
    const ip = getClientIp(req);
    if (!checkRateLimit(ip, 5, 10 * 60 * 1000)) {
      return NextResponse.json(
        { message: "Too many login attempts. Try again later." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const validation = loginSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { message: "Invalid input", errors: validation.error.issues },
        { status: 400 }
      );
    }

    const { email, password } = validation.data;

    await connectDB();
    const user = await User.findOne({ email });
    if (!user || !(await bcrypt.compare(password, user.password!)))
      return NextResponse.json({ message: "Invalid email or password" }, { status: 401 });

    if (!user.isVerified)
      return NextResponse.json({ message: "Please verify your email first." }, { status: 401 });

    const token = generateToken(user);

    const response = NextResponse.json({ message: "Logged in", token });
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
    console.error("Login error:", err);
    return NextResponse.json({ message: "An error occurred during login." }, { status: 500 });
  }
}
