'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { isAuthenticated, getUserEmail, logout } from '@/lib/auth';

export function useAuth() {
    const router = useRouter();
    const [email, setEmail] = useState<string | null>(null);

    useEffect(() => {
        if (isAuthenticated()) {
            setEmail(getUserEmail());
        }
    }, []);

    const handleLogout = () => {
        logout();
        router.push('/login');
    };

    return {
        isAuthenticated: isAuthenticated(),
        email,
        logout: handleLogout,
    };
}
