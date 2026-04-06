import mongoose, { Schema } from "mongoose";

const otpSchema = new Schema({
  otp:            { type: Number, required: true, unique: true },
  email:          { type: String },
  fullName:       { type: String },
  hashedPassword: { type: String },
  expiresAt:      { type: Date, required: true },
  createdAt:      { type: Date, default: Date.now, expires: 300 },
});

export default mongoose.models.Otp || mongoose.model("Otp", otpSchema);
