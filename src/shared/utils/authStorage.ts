import type {
    LoggedInUser,
} from "../../modules/auth/types/auth.types";

const LOGGED_IN_USER_KEY = "loggedInUser";
const AUTH_TOKEN_KEY = "authToken";

export function saveLoggedInUser(user: LoggedInUser): void {
    localStorage.setItem(LOGGED_IN_USER_KEY, JSON.stringify(user));
}

export function getLoggedInUser(): LoggedInUser | null {
    const user = localStorage.getItem(LOGGED_IN_USER_KEY);
    return user ? JSON.parse(user) : null;
}

export function logoutUser(): void {
    localStorage.removeItem(LOGGED_IN_USER_KEY);
    localStorage.removeItem(AUTH_TOKEN_KEY);
}

export function saveAuthToken(token: string): void {
    localStorage.setItem(AUTH_TOKEN_KEY, token);
}

export function getAuthToken(): string | null {
    return localStorage.getItem(AUTH_TOKEN_KEY);
}
