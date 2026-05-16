import { useAdmin } from "../dashboard/hooks/useAdmin";

interface AdminTopbarProps {
    title: string;
}

export default function AdminTopbar({ title }: AdminTopbarProps) {
    const { admin, handleLogout } = useAdmin();

    return (
        <header className="flex h-20 items-center justify-between border-b border-gray-200 bg-white px-8">
            <div>
                <h1 className="text-2xl font-extrabold text-gray-900">{title}</h1>
                <p className="mt-1 text-sm text-gray-500">
                    Manage hotel booking operations
                </p>
            </div>

            <div className="flex items-center gap-4">
                <div className="text-right">
                    <p className="text-sm font-bold text-gray-900">
                        {admin?.name || "Admin"}
                    </p>
                    <p className="text-xs text-gray-500">{admin?.email}</p>
                </div>

                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-600 text-lg font-extrabold text-white">
                    {admin?.name?.charAt(0).toUpperCase() || "A"}
                </div>

                <button
                    onClick={handleLogout}
                    className="rounded-xl bg-red-600 px-4 py-2 text-sm font-bold text-white hover:bg-red-700"
                >
                    Logout
                </button>
            </div>
        </header>
    );
}