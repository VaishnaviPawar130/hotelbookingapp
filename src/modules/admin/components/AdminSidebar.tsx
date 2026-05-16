import { Link, useLocation } from "react-router-dom";

export default function AdminSidebar() {
    const location = useLocation();

    function getLinkClass(path: string) {
        const isActive = location.pathname === path;

        return isActive
            ? "rounded-xl bg-blue-600 px-4 py-3 text-sm font-bold text-white"
            : "rounded-xl px-4 py-3 text-sm font-semibold text-gray-300 hover:bg-gray-800 hover:text-white";
    }

    return (
        <aside className="flex h-screen w-64 shrink-0 flex-col bg-gray-950 px-4 py-6 text-white">
            <div className="mb-8 px-2">
                <h2 className="text-2xl font-extrabold">Admin Pannel</h2>
                <p className="mt-1 text-sm text-gray-400">Hotel Booking Management</p>
            </div>

            <nav className="flex flex-col gap-2">
                <Link to="/admin" className={getLinkClass("/admin")}>
                    Dashboard
                </Link>

                <Link to="/admin/hotels" className={getLinkClass("/admin/hotels")}>
                    Manage Hotels
                </Link>

                <Link
                    to="/admin/hotels/add"
                    className={getLinkClass("/admin/hotels/add")}
                >
                    Add Hotel
                </Link>

                <Link to="/admin/bookings" className={getLinkClass("/admin/bookings")}>
                    Bookings
                </Link>
            </nav>
        </aside>
    );
}