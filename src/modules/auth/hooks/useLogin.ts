import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../services/authService";
import type { LoginForm } from "../types/auth.types";

export function useLogin() {
    const navigate = useNavigate();

    const [form, setForm] = useState<LoginForm>({
        email: "",
        password: "",
    });

    function handleChange(e: ChangeEvent<HTMLInputElement>): void {
        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    }

    async function handleLogin(e: FormEvent<HTMLFormElement>): Promise<void> {
        e.preventDefault();

        try {
            const data = await loginUser(form);

            alert(`Login successful as ${data.user.role}`);

            if (data.user.role === "admin") {
                navigate("/admin");
            } else {
                navigate("/user");
            }
        } catch (error) {
            if (axios.isAxiosError(error)) {
                alert(error.response?.data?.message ?? "Login failed");
            } else if (error instanceof Error) {
                alert(error.message);
            } else {
                alert("Login failed");
            }
        }
    }

    return {
        form,
        handleChange,
        handleLogin,
    };
}
