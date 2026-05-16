import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../services/authService";
import type { RegisterForm } from "../types/auth.types";

export function useRegister() {
    const navigate = useNavigate();

    const [form, setForm] = useState<RegisterForm>({
        name: "",
        email: "",
        password: "",
        role: "user",
    });

    function handleChange(
        e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ): void {
        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    }

    async function handleRegister(e: FormEvent<HTMLFormElement>): Promise<void> {
        e.preventDefault();

        try {
            await registerUser(form);
            alert("Registration successful. Please login.");
            navigate("/login");
        } catch (error) {
            if (axios.isAxiosError(error)) {
                alert(error.response?.data?.message ?? "Registration failed");
            } else if (error instanceof Error) {
                alert(error.message);
            } else {
                alert("Registration failed");
            }
        }
    }

    return {
        form,
        handleChange,
        handleRegister,
    };
}
