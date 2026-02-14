// Authentication utilities

export function login(email: string, password: string) {
    // Fake token generation
    const token = btoa(`${email}:${Date.now()}`);

    // Store in localStorage
    if (typeof window !== 'undefined') {
        localStorage.setItem('auth_token', token);
        localStorage.setItem('user_email', email);
    }

    return { success: true, token };
}

export function logout() {
    if (typeof window !== 'undefined') {
        localStorage.removeItem('auth_token');
        localStorage.removeItem('user_email');
    }
}

export function isAuthenticated(): boolean {
    if (typeof window === 'undefined') return false;
    return !!localStorage.getItem('auth_token');
}

export function getUserEmail(): string | null {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem('user_email');
}

export function getToken(): string | null {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem('auth_token');
}
