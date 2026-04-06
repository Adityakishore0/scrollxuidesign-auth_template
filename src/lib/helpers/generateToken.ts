import jwt from "jsonwebtoken";
import { IUser } from "@/lib/models/userModel";

export function generateToken(user: IUser): string {
  return jwt.sign(
    { id: (user as any)._id?.toString(), email: user.email },
    process.env.JWT_SECRET!,
    { expiresIn: "1h" }
  );
}

export function generateResetToken(email: string): string {
  return jwt.sign(
    { email },
    process.env.JWT_SECRET!,
    { expiresIn: "10m" }
  );
}
