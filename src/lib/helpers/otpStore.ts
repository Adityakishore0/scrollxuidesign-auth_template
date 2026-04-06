interface OtpData {
  email?: string;
  hashedPassword?: string;
  expiresAt: number;
}

export const otpStore = new Map<number, OtpData>();
