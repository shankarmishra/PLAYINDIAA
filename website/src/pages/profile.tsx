import { useEffect } from 'react';
import { useRouter } from 'next/router';

// Old standalone /profile page redirects to the canonical role panel.
// Signed-in users land on /player/profile by default; the dashboards
// for other roles live under /coach, /store, /delivery, /admin.
const ProfileRedirect = () => {
  const router = useRouter();

  useEffect(() => {
    if (typeof window === 'undefined') return;
    let role: string | null = null;
    try {
      const raw = localStorage.getItem('user');
      if (raw) role = JSON.parse(raw)?.role || null;
    } catch { /* ignore */ }

    const dest =
      role === 'coach'    ? '/coach' :
      role === 'seller'   ? '/store' :
      role === 'delivery' ? '/delivery' :
      role === 'admin'    ? '/admin' :
      '/player/profile';

    router.replace(dest);
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-base text-floodlight">
      <div className="text-center">
        <div className="inline-block w-10 h-10 rounded-full border-2 border-line border-t-saffron animate-spin" />
        <p className="mt-4 font-mono text-xs uppercase tracking-[0.22em] text-muted">Routing you to your panel…</p>
      </div>
    </div>
  );
};

export default ProfileRedirect;
