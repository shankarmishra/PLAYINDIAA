import React, { useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';

interface StoreErrorDisplayProps {
  error: string;
  onRetry?: () => void;
}

const StoreErrorDisplay: React.FC<StoreErrorDisplayProps> = ({ error, onRetry }) => {
  const router = useRouter();
  const isProfileNotFound = error.includes('not found') || error.includes('Store profile not found');

  useEffect(() => {
    if (isProfileNotFound) {
      const timer = setTimeout(() => {
        router.push('/store/register');
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [isProfileNotFound, router]);

  return (
    <div className="min-h-[60vh] flex items-center justify-center px-5">
      <div className="max-w-xl w-full card p-8 lg:p-10 relative overflow-hidden">
        <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">
          / store · error
        </div>
        <h2 className="display text-floodlight text-3xl lg:text-4xl mb-4">
          {isProfileNotFound ? 'Profile missing.' : 'Something went sideways.'}
        </h2>
        <div className="mb-6 rounded-lg border border-saffron/40 bg-saffron/10 px-4 py-3 text-sm text-floodlight/90">
          {error}
        </div>

        {isProfileNotFound ? (
          <div className="space-y-4">
            <p className="text-floodlight/70 text-sm">
              Finish your store registration to unlock the dashboard.
            </p>
            <Link href="/store/register" className="btn-lime">
              Complete registration
              <span aria-hidden>→</span>
            </Link>
            <p className="text-xs font-mono uppercase tracking-[0.18em] text-muted">
              Auto-redirecting in 2s…
            </p>
          </div>
        ) : (
          <div className="flex flex-wrap gap-3">
            {onRetry && (
              <button onClick={onRetry} className="btn-lime">
                Try again
                <span aria-hidden>↺</span>
              </button>
            )}
            <Link href="/store" className="btn-ghost">
              Dashboard
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default StoreErrorDisplay;
