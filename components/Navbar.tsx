'use client';

import { useAuth } from '@/lib/auth-context';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function Navbar() {
  const { user, logout } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  return (
    <nav className="border-b border-gray-200 bg-gradient-to-r from-white via-blue-50 to-white backdrop-blur-xl shadow-sm">
      <div className="mx-auto max-w-6xl px-6 py-4 sm:px-8">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-4 hover:opacity-80 transition-opacity">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 p-0.5 shadow-lg shadow-blue-500/30">
              <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-white">
                <span className="text-xs font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-cyan-500">BA</span>
              </div>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">BrainAnalyze</h1>
              <p className="text-sm text-gray-600">SEED-IV Analysis</p>
            </div>
          </Link>

          {user && (
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-700 font-medium">
                Welcome, <span className="font-bold">{user.name}</span>
              </span>
              <Button
                onClick={handleLogout}
                className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
              >
                Sign Out
              </Button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
