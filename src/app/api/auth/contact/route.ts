import { NextResponse } from "next/server";
import { transporter } from "@/lib/helpers/mailer";
import { contactSchema } from "@/lib/validation";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";

export async function POST(req: Request) {
  try {
    const ip = getClientIp(req);
    if (!checkRateLimit(ip, 5, 60 * 60 * 1000)) {
      return NextResponse.json(
        { message: "Too many contact requests. Try again later." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const validation = contactSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { message: "Invalid input", errors: validation.error.issues },
        { status: 400 }
      );
    }

    const { name, email, message } = validation.data;

    await transporter.sendMail({
      from: email,
      to: "companyname@gmail.com",
      subject: "Contact Form Message",
      text: `From ${name} (${email}):\n\n${message}`,
    });

    return NextResponse.json({ message: "Message sent successfully" });
  } catch (err) {
    console.error("Contact error:", err);
    return NextResponse.json({ message: "Error sending message" }, { status: 500 });
  }
}
