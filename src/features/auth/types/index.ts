export interface User {
    id: string;
    email: string;
    username: string;
    avatarUrl?: string;
}

export interface AuthResponse {
    user: User;
    token: string;
}

export interface LoginDTO {
    email: string;
    password?: string;
}

export interface RegisterDTO {
    email: string;
    username: string;
    password?: string;
}
