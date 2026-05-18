'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/lib/auth-context';
import { useRouter, usePathname } from 'next/navigation';
import { Toaster } from 'sonner';
import { AuthProvider } from '@/lib/auth-context';
import LoadingAnimation from '@/components/LoadingAnimation';

const PUBLIC_ROUTES = ['/login', '/signup'];

function LayoutContentInner({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [showLoading, setShowLoading] = useState(true);

  useEffect(() => {
    // Hide loading animation after a short delay
    const timer = setTimeout(() => {
      setShowLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Redirect to login if not authenticated and not on public routes
    if (!isLoading && !user && !PUBLIC_ROUTES.includes(pathname)) {
      router.push('/login');
    }
  }, [user, isLoading, pathname, router]);

  if (isLoading) {
    return <LoadingAnimation />;
  }

  // Show loading animation on initial mount
  if (showLoading && !pathname?.startsWith('/login') && !pathname?.startsWith('/signup')) {
    return <LoadingAnimation onComplete={() => setShowLoading(false)} />;
  }

  return <>{children}</>;
}

export default function RootLayoutContent({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthProvider>
      <LayoutContentInner>
        {children}
      </LayoutContentInner>
      <Toaster />
    </AuthProvider>
  );
}
