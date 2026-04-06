'use client';
import * as React from 'react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { motion } from 'motion/react';
import { InputOTP, InputOTPGroup, InputOTPSlot } from '@/components/ui/input-otp';
import { Eye, EyeOff } from 'lucide-react';

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<'input'>>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          'flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm',
          className,
        )}
        ref={ref}
        {...props}
      />
    );
  },
);
Input.displayName = 'Input';

const PasswordInput = React.forwardRef<HTMLInputElement, React.ComponentProps<'input'> & { showPassword?: boolean; onToggle?: () => void }>(
  ({ className, showPassword = false, onToggle, ...props }, ref) => {
    return (
      <div className='relative'>
        <input
          type={showPassword ? 'text' : 'password'}
          className={cn(
            'flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 pr-10 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm',
            className,
          )}
          ref={ref}
          {...props}
        />
        <button
          type='button'
          onClick={onToggle}
          className='absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors'
        >
          {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>
    );
  },
);
PasswordInput.displayName = 'PasswordInput';

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<'form'>) {
  const router = useRouter();
  const [step, setStep] = useState<'login' | 'forgot-email' | 'forgot-otp' | 'reset'>('login');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [resetToken, setResetToken] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const setErrorWithTimeout = (message: string) => {
    setError(message);
    setTimeout(() => {
      setError('');
    }, 5000);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
        credentials: 'include',
      });

      const data = await response.json();

      if (!response.ok) {
        setErrorWithTimeout(data.message || 'Login failed');
        return;
      }

      router.push('/dashboard');
    } catch (err) {
      setErrorWithTimeout('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    window.location.href = '/api/auth/google';
  };

  const handleForgotEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (!response.ok) {
        setErrorWithTimeout(data.message || 'Failed to send OTP');
        return;
      }

      setStep('forgot-otp');
    } catch (err) {
      setErrorWithTimeout('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleForgotOtpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/auth/verify-pass', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp }),
      });

      const data = await response.json();

      if (!response.ok) {
        setErrorWithTimeout(data.message || 'Invalid OTP');
        return;
      }

      setResetToken(data.resetToken);
      setStep('reset');
    } catch (err) {
      setErrorWithTimeout('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleResetSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (newPassword !== confirmPassword) {
      setErrorWithTimeout('Passwords do not match');
      setLoading(false);
      return;
    }

    if (newPassword.length < 8) {
      setErrorWithTimeout('Password must be at least 8 characters');
      setLoading(false);
      return;
    }

    try {
      const response = await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, resetToken, newPassword }),
      });

      const data = await response.json();

      if (!response.ok) {
        setErrorWithTimeout(data.message || 'Failed to reset password');
        return;
      }

      setStep('login');
      setEmail('');
      setPassword('');
      setOtp('');
      setNewPassword('');
      setConfirmPassword('');
      setErrorWithTimeout('Password reset successful! Please log in with your new password.');
    } catch (err) {
      setErrorWithTimeout('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className={cn('flex flex-col gap-6', className)} {...props} data-form-type={step} onSubmit={step === 'login' ? handleLogin : step === 'forgot-email' ? handleForgotEmailSubmit : step === 'forgot-otp' ? handleForgotOtpSubmit : handleResetSubmit}>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className='flex flex-col gap-5'
      >
        <div className='flex flex-col gap-1'>
          <h1 className='text-3xl font-bold tracking-tight text-foreground'>
            {step === 'login' && 'Welcome back'}
            {step === 'forgot-email' && 'Reset your password'}
            {step === 'forgot-otp' && 'Verify your email'}
            {step === 'reset' && 'Create new password'}
          </h1>
          <p className='text-sm text-muted-foreground'>
            {step === 'login' && 'Log in to your account to continue'}
            {step === 'forgot-email' && 'Enter your email to receive a password reset code'}
            {step === 'forgot-otp' && 'Enter the OTP sent to your email'}
            {step === 'reset' && 'Create a new password for your account'}
          </p>
        </div>

        <motion.div
          animate={{ opacity: error ? 1 : 0, height: error ? 'auto' : 0 }}
          transition={{ duration: 0.3 }}
        >
          {error && (
            <div className={`p-3 border rounded-md text-sm ${error.includes('successful') ? 'bg-green-100 border-green-400 text-green-700' : 'bg-red-100 border-red-400 text-red-700'}`}>
              {error}
            </div>
          )}
        </motion.div>

        {step === 'login' && (
          <>
            <Button
              variant='outline'
              type='button'
              className='w-full h-11 font-medium'
              onClick={handleGoogleLogin}
              disabled={loading}
            >
              <svg
                xmlns='http://www.w3.org/2000/svg'
                viewBox='0 0 24 24'
                className='w-4 h-4 mr-2'
              >
                <path
                  d='M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z'
                  fill='currentColor'
                />
              </svg>
              Continue with Google
            </Button>

            <div className='relative'>
              <div className='absolute inset-0 flex items-center'>
                <span className='w-full border-t' />
              </div>
              <div className='relative flex justify-center text-xs uppercase'>
                <span className='bg-background px-2 text-muted-foreground'>or</span>
              </div>
            </div>

            <div className='grid gap-3'>
              <div className='space-y-1.5'>
                <Label htmlFor='email'>Email</Label>
                <Input
                  id='email'
                  type='email'
                  placeholder='m@example.com'
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={loading}
                />
              </div>
              <div className='space-y-1.5'>
                <div className='flex items-center justify-between'>
                  <Label htmlFor='password'>Password</Label>
                  <button
                    type='button'
                    onClick={() => {
                      setStep('forgot-email');
                      setEmail('');
                      setError('');
                    }}
                    className='text-xs text-muted-foreground underline-offset-4 hover:underline'
                  >
                    Forgot password?
                  </button>
                </div>
                <PasswordInput
                  id='password'
                  placeholder='Enter your password'
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  disabled={loading}
                  showPassword={showPassword}
                  onToggle={() => setShowPassword(!showPassword)}
                />
              </div>
            </div>

            <Button type='submit' className='w-full h-11 font-semibold' disabled={loading}>
              {loading ? 'Signing in...' : 'Sign In'}
            </Button>

            <p className='text-sm text-muted-foreground text-center'>
              Don&apos;t have an account?{' '}
              <a href='/signup' className='font-semibold text-foreground underline underline-offset-4'>
                Sign up
              </a>
            </p>
          </>
        )}

        {step === 'forgot-email' && (
          <>
            <div className='space-y-4'>
              <div className='space-y-1.5'>
                <Label htmlFor='forgot-email'>Email</Label>
                <Input
                  id='forgot-email'
                  type='email'
                  placeholder='m@example.com'
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={loading}
                />
              </div>
              <Button type='submit' className='w-full h-11 font-semibold' disabled={loading}>
                {loading ? 'Sending OTP...' : 'Send OTP'}
              </Button>
              <Button
                type='button'
                variant='outline'
                className='w-full h-11 font-semibold'
                onClick={() => {
                  setStep('login');
                  setEmail('');
                  setError('');
                }}
                disabled={loading}
              >
                Back to Login
              </Button>
            </div>
          </>
        )}

        {step === 'forgot-otp' && (
          <>
            <div className='p-3 bg-blue-50 border border-blue-200 text-blue-700 rounded-md text-sm'>
              OTP sent to <strong>{email}</strong>
            </div>
            <div className='space-y-4'>
              <div className='space-y-2'>
                <Label>OTP Code</Label>
                <div className='flex justify-center'>
                  <InputOTP
                    maxLength={6}
                    onComplete={async (value) => {
                      setOtp(value);
                      setTimeout(() => {
                        const form = document.querySelector('form[data-form-type="forgot-otp"]') as HTMLFormElement;
                        if (form) form.dispatchEvent(new Event('submit', { bubbles: true }));
                      }, 100);
                    }}
                    containerClassName='gap-2'
                  >
                    <InputOTPGroup>
                      {[0, 1, 2, 3, 4, 5].map((index) => (
                        <InputOTPSlot key={index} index={index} />
                      ))}
                    </InputOTPGroup>
                  </InputOTP>
                </div>
              </div>
              <Button type='submit' className='w-full h-11 font-semibold' disabled={loading}>
                {loading ? 'Verifying...' : 'Verify OTP'}
              </Button>
              <Button
                type='button'
                variant='outline'
                className='w-full h-11 font-semibold'
                onClick={() => {
                  setStep('forgot-email');
                  setOtp('');
                  setError('');
                }}
                disabled={loading}
              >
                Back
              </Button>
            </div>
          </>
        )}

        {step === 'reset' && (
          <>
            <div className='space-y-4'>
              <div className='space-y-1.5'>
                <Label htmlFor='newPassword'>New Password</Label>
                <PasswordInput
                  id='newPassword'
                  placeholder='Enter new password'
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                  disabled={loading}
                  showPassword={showNewPassword}
                  onToggle={() => setShowNewPassword(!showNewPassword)}
                />
                <p className='text-xs text-muted-foreground'>
                  Password must be at least 8 characters
                </p>
              </div>
              <div className='space-y-1.5'>
                <Label htmlFor='confirmPassword'>Confirm Password</Label>
                <PasswordInput
                  id='confirmPassword'
                  placeholder='Confirm password'
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  disabled={loading}
                  showPassword={showConfirmPassword}
                  onToggle={() => setShowConfirmPassword(!showConfirmPassword)}
                />
              </div>
              <Button type='submit' className='w-full h-11 font-semibold' disabled={loading}>
                {loading ? 'Resetting...' : 'Reset Password'}
              </Button>
              <Button
                type='button'
                variant='outline'
                className='w-full h-11 font-semibold'
                onClick={() => {
                  setStep('forgot-email');
                  setEmail('');
                  setOtp('');
                  setNewPassword('');
                  setConfirmPassword('');
                  setResetToken('');
                  setError('');
                }}
                disabled={loading}
              >
                Back
              </Button>
            </div>
          </>
        )}
      </motion.div>
    </form>
  );
}