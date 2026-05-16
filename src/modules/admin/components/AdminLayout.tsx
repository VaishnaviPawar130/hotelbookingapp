

import type { ReactNode } from "react";
import AdminSidebar from "./AdminSidebar";
import AdminTopbar from "./AdminTopbar";

interface AdminLayoutProps {
    title: string;
    children: ReactNode;
}

export default function AdminLayout({ title, children }: AdminLayoutProps) {
    return (
        <div className="flex h-screen overflow-hidden bg-gray-100">
            <AdminSidebar />

            <main className="flex h-screen flex-1 flex-col overflow-hidden">
                <AdminTopbar title={title} />

                <section className="flex-1 overflow-y-auto p-8">
                    {children}
                </section>
            </main>
        </div>
    );
}