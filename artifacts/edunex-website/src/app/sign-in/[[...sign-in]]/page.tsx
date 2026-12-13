import type { Metadata } from 'next';
import { SignIn } from '@clerk/nextjs';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Sign In',
  description: 'Sign in to your EduNex account.',
  path: '/sign-in',
  noIndex: true,
});

export default function SignInPage() {
  const hasClerk = Boolean(
    process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY ||
    process.env.CLERK_PUBLISHABLE_KEY
  );

  return (
    <main className="auth-page flex min-h-screen items-center justify-center p-4">
      {hasClerk ? (
        <SignIn path="/sign-in" routing="path" signUpUrl="/sign-up" fallbackRedirectUrl="/admin/courses" />
      ) : (
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-md max-w-md text-center">
          <h2 className="text-xl font-bold mb-2">Authentication Setup</h2>
          <p className="text-slate-600 mb-4 text-sm">
            Sign-in requires Clerk credentials. To enable authentication, configure <code>NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY</code> and <code>CLERK_SECRET_KEY</code>.
          </p>
          <a href="/" className="inline-block px-4 py-2 bg-[#f87915] text-white rounded-lg font-medium text-sm hover:opacity-90">
            Back to Home
          </a>
        </div>
      )}
    </main>
  );
}