// Auth types

export interface AuthState {
    isAuthenticated: boolean;
    email: string | null;
    token: string | null;
}

export interface LoginCredentials {
    email: string;
    password: string;
}

export interface SignupData extends LoginCredentials {
    name: string;
    confirmPassword: string;
}
