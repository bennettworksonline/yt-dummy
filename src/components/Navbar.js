'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { getCurrentUser, logoutUser } from '@/utils/auth';

export default function Navbar() {
    const [user, setUser] = useState(null);
    const router = useRouter();
    const pathname = usePathname();

    useEffect(() => {
        // Check auth on mount
        setUser(getCurrentUser());
    }, [pathname]); // Re-check on route change

    const handleLogout = () => {
        logoutUser();
        setUser(null);
        router.push('/login');
    };

    // Don't show navbar on login/signup pages
    if (pathname === '/login' || pathname === '/signup') return null;

    return (
        <nav className="glass" style={{
            position: 'sticky',
            top: 0,
            zIndex: 100,
            padding: '12px 24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '24px'
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Link href="/dashboard" style={{ fontSize: '1.5rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{ width: '32px', height: '22px', background: 'var(--accent-color)', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <div style={{ width: 0, height: 0, borderTop: '4px solid transparent', borderBottom: '4px solid transparent', borderLeft: '6px solid white' }}></div>
                    </div>
                    <span>YouTube <span style={{ fontSize: '0.8rem', opacity: 0.6, fontWeight: 'normal' }}>Clone</span></span>
                </Link>
            </div>

            <div style={{ flex: 1, maxWidth: '600px', margin: '0 24px' }}>
                <div style={{ position: 'relative' }}>
                    <input
                        type="text"
                        className="input-field"
                        placeholder="Search"
                        style={{ borderRadius: '20px', paddingLeft: '40px' }}
                    />
                    <span style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', opacity: 0.5 }}>🔍</span>
                </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                {user ? (
                    <>
                        <Link href="/upload" className="btn btn-ghost" style={{ fontSize: '1.2rem' }}>
                            +
                        </Link>
                        <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'linear-gradient(45deg, #ff3b30, #ff9500)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                            {user.name ? user.name[0].toUpperCase() : user.email[0].toUpperCase()}
                        </div>
                        <button onClick={handleLogout} className="btn btn-ghost" style={{ fontSize: '0.9rem' }}>
                            Logout
                        </button>
                    </>
                ) : (
                    <Link href="/login" className="btn btn-primary">
                        Sign In
                    </Link>
                )}
            </div>
        </nav>
    );
}
