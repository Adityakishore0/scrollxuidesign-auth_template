import mongoose, { Schema, Document } from "mongoose";

export interface IUser extends Document {
  email: string;
  fullName?: string;
  avatar?: string;
  password?: string;
  googleId?: string;
  isVerified: boolean;
  resetPasswordToken?: string;
  resetPasswordExpires?: Date;
}

const userSchema = new Schema<IUser>(
  {
    email:                { type: String, required: true },
    fullName:             { type: String, default: null },
    avatar:               { type: String, default: null },
    password:             { type: String, required: function () { return !this.googleId; } },
    googleId:             { type: String, default: null },
    isVerified:           { type: Boolean, default: false },
    resetPasswordToken:   { type: String, default: null },
    resetPasswordExpires: { type: Date, default: null },
  },
  { collection: process.env.COLLECTION_NAME }
);

export default mongoose.models.User || mongoose.model<IUser>("User", userSchema);