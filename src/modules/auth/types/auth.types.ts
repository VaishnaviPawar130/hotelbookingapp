export type UserRole = "admin" | "user";

export interface RegisterForm {
    name: string;
    email: string;
    password: string;
    role: UserRole;
}

export interface LoginForm {
    email: string;
    password: string;
}

export interface RegisteredUser {
    id: string | number;
    name: string;
    email: string;
    password: string;
    role: UserRole;
}

export interface LoggedInUser {
    id: string | number;
    name: string;
    email: string;
    role: UserRole;
}
