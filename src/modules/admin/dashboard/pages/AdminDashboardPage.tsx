import { useEffect, useMemo, useState } from "react";
import AdminLayout from "../../components/AdminLayout";
import StatCard from "../../components/StatCard";
import {
    getHotelsService,
    type Hotel,
} from "../../services/adminHotelService";

export default function AdminDashboardPage() {
    const [hotels, setHotels] = useState<Hotel[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [errorMessage, setErrorMessage] = useState("");

    useEffect(() => {
        async function loadDashboardData() {
            try {
                setIsLoading(true);
                setErrorMessage("");
                const response = await getHotelsService();
                setHotels(response.data);
            } catch (error) {
                setErrorMessage(
                    error instanceof Error
                        ? error.message
                        : "Unable to load dashboard data"
                );
            } finally {
                setIsLoading(false);
            }
        }

        void loadDashboardData();
    }, []);

    const dashboardStats = useMemo(() => {
        const totalHotels = hotels.length;
        const totalRooms = hotels.reduce((sum, hotel) => sum + hotel.totalRooms, 0);
        const availableRooms = hotels.reduce(
            (sum, hotel) => sum + hotel.availableRooms,
            0
        );
        const activeHotels = hotels.filter((hotel) => hotel.status === "active").length;

        return {
            totalHotels,
            totalRooms,
            availableRooms,
            activeHotels,
        };
    }, [hotels]);

    const occupancy =
        dashboardStats.totalRooms > 0
            ? `${Math.round(
                  ((dashboardStats.totalRooms - dashboardStats.availableRooms) /
                      dashboardStats.totalRooms) *
                      100
              )}%`
            : "0%";

    const recentHotels = useMemo(() => hotels.slice(0, 6), [hotels]);

    return (
        <AdminLayout title="Dashboard">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
                <StatCard
                    title="Total Hotels"
                    value={String(dashboardStats.totalHotels)}
                    subtitle={`${dashboardStats.activeHotels} active properties`}
                />
                <StatCard
                    title="Total Rooms"
                    value={String(dashboardStats.totalRooms)}
                    subtitle="Across all hotels"
                />
                <StatCard
                    title="Available Rooms"
                    value={String(dashboardStats.availableRooms)}
                    subtitle="Ready for booking"
                />
                <StatCard
                    title="Occupancy"
                    value={occupancy}
                    subtitle="Based on room inventory"
                />
            </div>

            <div className="mt-8 rounded-2xl bg-white p-6 shadow-sm">
                <div className="mb-5 flex items-center justify-between">
                    <div>
                        <h2 className="text-xl font-extrabold text-gray-900">
                            Recent Activity
                        </h2>
                        <p className="mt-1 text-sm text-gray-500">
                            Latest hotel records from your database.
                        </p>
                    </div>
                </div>

                <div className="overflow-hidden rounded-xl border border-gray-200">
                    <table className="w-full border-collapse">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-4 py-3 text-left text-sm font-bold text-gray-600">
                                    Hotel
                                </th>
                                <th className="px-4 py-3 text-left text-sm font-bold text-gray-600">
                                    Status
                                </th>
                                <th className="px-4 py-3 text-left text-sm font-bold text-gray-600">
                                    Added On
                                </th>
                            </tr>
                        </thead>

                        <tbody>
                            {isLoading ? (
                                <tr className="border-t border-gray-200">
                                    <td
                                        colSpan={3}
                                        className="px-4 py-4 text-center text-sm text-gray-500"
                                    >
                                        Loading records...
                                    </td>
                                </tr>
                            ) : errorMessage ? (
                                <tr className="border-t border-gray-200">
                                    <td
                                        colSpan={3}
                                        className="px-4 py-4 text-center text-sm text-red-600"
                                    >
                                        {errorMessage}
                                    </td>
                                </tr>
                            ) : recentHotels.length === 0 ? (
                                <tr className="border-t border-gray-200">
                                    <td
                                        colSpan={3}
                                        className="px-4 py-4 text-center text-sm text-gray-500"
                                    >
                                        No hotel records found.
                                    </td>
                                </tr>
                            ) : (
                                recentHotels.map((hotel) => (
                                    <tr
                                        key={hotel._id}
                                        className="border-t border-gray-200"
                                    >
                                        <td className="px-4 py-4 text-sm text-gray-700">
                                            {hotel.name} ({hotel.city})
                                        </td>
                                        <td className="px-4 py-4">
                                            <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-700">
                                                {hotel.status}
                                            </span>
                                        </td>
                                        <td className="px-4 py-4 text-sm text-gray-500">
                                            {new Date(hotel.createdAt).toLocaleDateString()}
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </AdminLayout>
    );
}
