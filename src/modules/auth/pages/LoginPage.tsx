import { Link } from "react-router-dom";
import AuthCard from "../components/AuthCard";
import { useLogin } from "../hooks/useLogin";

export default function LoginPage() {
    const { form, handleChange, handleLogin } = useLogin();

    return (
        <AuthCard title="Login" subtitle="Login to continue">
            <form onSubmit={handleLogin} className="mt-6 space-y-4">
                <input
                    type="email"
                    name="email"
                    placeholder="Enter email"
                    value={form.email}
                    onChange={handleChange}
                    className="w-full rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                    required
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Enter password"
                    value={form.password}
                    onChange={handleChange}
                    className="w-full rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                    required
                />

                <button
                    type="submit"
                    className="w-full rounded-md bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700"
                >
                    Login
                </button>
            </form>

            <p className="mt-4 text-sm text-slate-600">
                New user?{" "}
                <Link to="/register" className="font-medium text-blue-600 hover:underline">
                    Register
                </Link>
            </p>
        </AuthCard>
    );
}
