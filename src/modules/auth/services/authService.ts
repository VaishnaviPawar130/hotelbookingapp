import axios from "axios";
import {
    saveAuthToken,
    saveLoggedInUser,
} from "../../../shared/utils/authStorage";

import type {
    LoggedInUser,
    LoginForm,
    RegisterForm,
} from "../types/auth.types";

const API_BASE_URL =
    import.meta.env.VITE_API_URL?.trim() || "http://localhost:5000/api";

interface RegisterResponse {
    success: boolean;
    message: string;
}

interface LoginResponse {
    success: boolean;
    message: string;
    user: LoggedInUser;
    token?: string;
}

export async function registerUser(
    formData: RegisterForm
): Promise<RegisterResponse> {
    const response = await axios.post(`${API_BASE_URL}/auth/register`, formData);

    return {
        success: response.data.success,
        message: response.data.message ?? "Registration successful",
    };
}

export async function loginUser(formData: LoginForm): Promise<LoginResponse> {
    const response = await axios.post(`${API_BASE_URL}/auth/login`, formData);

    const loggedInUser = response.data.user as LoggedInUser;
    const token = response.data.token as string | undefined;

    saveLoggedInUser(loggedInUser);

    if (token) {
        saveAuthToken(token);
    }

    return {
        success: response.data.success,
        message: response.data.message ?? "Login successful",
        user: loggedInUser,
        token,
    };
}