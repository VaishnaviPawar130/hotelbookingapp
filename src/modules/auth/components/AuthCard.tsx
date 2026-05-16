import type { ReactNode } from "react";

interface AuthCardProps {
    title: string;
    subtitle: string;
    children: ReactNode;
}

export default function AuthCard({ title, subtitle, children }: AuthCardProps) {
    return (
        <div className="min-h-screen bg-slate-100 px-4 py-10">
            <div className="mx-auto w-full max-w-md rounded-xl bg-white p-6 shadow-lg">
                <h2 className="text-2xl font-bold text-slate-900">{title}</h2>
                <p className="mt-1 text-sm text-slate-600">{subtitle}</p>
                {children}
            </div>
        </div>
    );
}
