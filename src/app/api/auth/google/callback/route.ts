import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import User from "@/lib/models/userModel";
import { generateToken } from "@/lib/helpers/generateToken";

export async function GET(req: Request) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const code = searchParams.get("code");

    if (!code)
      return NextResponse.json({ message: "No code provided" }, { status: 400 });

    const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        code,
        client_id:     process.env.GOOGLE_CLIENT_ID!,
        client_secret: process.env.GOOGLE_CLIENT_SECRET!,
        redirect_uri:  `${process.env.NEXT_PUBLIC_APP_URL}/api/auth/google/callback`,
        grant_type:    "authorization_code",
      }),
    });

    const tokenData = await tokenRes.json();
    
    if (!tokenData.access_token) {
      throw new Error("Failed to get access token from Google");
    }

    const { access_token } = tokenData;

    const profileRes = await fetch("https://www.googleapis.com/oauth2/v2/userinfo", {
      headers: { Authorization: `Bearer ${access_token}` },
    });
    const profile = await profileRes.json();

    let user = await User.findOne({ googleId: profile.id });
    if (!user) {
      user = await User.findOne({ email: profile.email });
      if (user) {
        user.googleId = profile.id;
        if (!user.fullName) {
          user.fullName = profile.name || profile.email.split("@")[0];
        }
        await user.save();
      } else {
        user = await User.create({
          googleId:   profile.id,
          email:      profile.email,
          fullName:   profile.name || profile.email.split("@")[0], 
          isVerified: true,
        });
      }
    }

    const token = generateToken(user);

    if (!token) {
      throw new Error("Token generation failed");
    }

    const response = NextResponse.redirect(`${process.env.NEXT_PUBLIC_APP_URL}/dashboard`);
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
    return NextResponse.redirect(
      `${process.env.NEXT_PUBLIC_APP_URL}/?error=google_auth_failed`
    );
  }
}
