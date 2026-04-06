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

export function SignupForm({ className, ...props }: React.ComponentProps<'form'>) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [step, setStep] = useState<'signup' | 'otp'>('signup');
  const [email, setEmail] = useState('');
  const [fullName, setFullName] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const setErrorWithTimeout = (message: string) => {
    setError(message);
    setTimeout(() => {
      setError('');
    }, 5000);
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, fullName, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        setErrorWithTimeout(data.message || 'Signup failed');
        return;
      }

      setStep('otp');
    } catch (err) {
      setErrorWithTimeout('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ otp }),
        credentials: 'include',
      });

      const data = await response.json();

      if (!response.ok) {
        setErrorWithTimeout(data.message || 'OTP verification failed');
        return;
      }

      router.push('/dashboard');
    } catch (err) {
      setErrorWithTimeout('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignup = () => {
    window.location.href = '/api/auth/google';
  };

  if (step === 'otp') {
    return (
      <form className={cn('flex flex-col gap-6', className)} {...props} data-form-type={step} onSubmit={handleVerifyOtp}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className='flex flex-col gap-5'
        >
          <div className='flex flex-col gap-1'>
            <h1 className='text-3xl font-bold tracking-tight text-foreground'>
              Verify your email
            </h1>
            <p className='text-sm text-muted-foreground'>
              We sent an OTP to {email}
            </p>
          </div>

          <motion.div
            animate={{ opacity: error ? 1 : 0, height: error ? 'auto' : 0 }}
            transition={{ duration: 0.3 }}
          >
            {error && (
              <div className='p-3 bg-red-100 border border-red-400 text-red-700 rounded-md text-sm'>
                {error}
              </div>
            )}
          </motion.div>

          <div className='space-y-2'>
            <Label>Enter OTP</Label>
            <div className='flex justify-center'>
              <InputOTP
                maxLength={6}
                onComplete={async (value) => {
                  setOtp(value);
                  setTimeout(() => {
                    const form = document.querySelector('form[data-form-type="otp"]') as HTMLFormElement;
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

          <button
            type='button'
            onClick={() => setStep('signup')}
            className='text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground'
            disabled={loading}
          >
            Back
          </button>
        </motion.div>
      </form>
    );
  }

  return (
    <form className={cn('flex flex-col gap-6', className)} {...props} onSubmit={handleSignup}>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className='flex flex-col gap-5'
      >
        <div className='flex flex-col gap-1'>
          <h1 className='text-3xl font-bold tracking-tight text-foreground'>
            Create your account
          </h1>
          <p className='text-sm text-muted-foreground'>
            Fill in the form below to get started
          </p>
        </div>

        {error && (
          <div className='p-3 bg-red-100 border border-red-400 text-red-700 rounded-md text-sm'>
            {error}
          </div>
        )}

        <Button
          variant='outline'
          type='button'
          className='w-full h-11 font-medium'
          onClick={handleGoogleSignup}
          disabled={loading}
        >
          <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' className='w-4 h-4 mr-2'>
            <path d='M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z' fill='currentColor' />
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
            <Label htmlFor='fullName'>Full Name</Label>
            <Input
              id='fullName'
              type='text'
              placeholder='John Doe'
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
              disabled={loading}
            />
          </div>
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
            <Label htmlFor='password'>Password</Label>
            <PasswordInput
              id='password'
              placeholder='At least 8 characters'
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
          {loading ? 'Creating account...' : 'Create Account'}
        </Button>

        <p className='text-sm text-muted-foreground text-center'>
          Already have an account?{' '}
          <a href='/login' className='font-semibold text-foreground underline underline-offset-4'>
            Sign in
          </a>
        </p>
      </motion.div>
    </form>
  );
}