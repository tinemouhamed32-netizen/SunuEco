export type Role = 'citizen' | 'agent' | 'admin';
export interface AuthUser {
    id: string;
    name: string;
    email: string;
    role: Role;
}
interface RegisterDto {
    name: string;
    email: string;
    password: string;
    role?: Role;
}
interface LoginDto {
    email: string;
    password: string;
}
export declare class AuthService {
    register({ name, email, password, role }: RegisterDto): Promise<{
        user: {
            id: string;
            name: string;
            email: string;
            role: Role;
        };
        token: string;
    }>;
    login({ email, password }: LoginDto): Promise<{
        user: {
            id: string;
            name: string;
            email: string;
            role: Role;
        };
        token: string;
    }>;
    getDemoUsers(): {
        id: string;
        name: string;
        email: string;
        role: Role;
    }[];
}
export {};
