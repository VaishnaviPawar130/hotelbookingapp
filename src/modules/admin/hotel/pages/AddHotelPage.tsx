import AdminLayout from "../../components/AdminLayout";
import { useAddHotel } from "../hooks/useAddHotel";

export default function AddHotelPage() {
    const { form, recentHotels, handleChange, handleSubmit } = useAddHotel();

    return (
        <AdminLayout title="Add Hotel">
            <div className="max-w-5xl rounded-2xl bg-white p-6 shadow-sm">
                <div className="mb-6">
                    <h2 className="text-2xl font-extrabold text-gray-900">
                        Add New Hotel
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Enter hotel details to create a new property.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                        <div>
                            <label className="mb-2 block text-sm font-bold text-gray-700">
                                Hotel Name
                            </label>
                            <input
                                type="text"
                                name="name"
                                value={form.name}
                                onChange={handleChange}
                                placeholder="Example: Grand Palace Hotel"
                                required
                                className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-600"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-bold text-gray-700">
                                City
                            </label>
                            <input
                                type="text"
                                name="city"
                                value={form.city}
                                onChange={handleChange}
                                placeholder="Example: Pune"
                                required
                                className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-600"
                            />
                        </div>

                        <div className="md:col-span-2">
                            <label className="mb-2 block text-sm font-bold text-gray-700">
                                Address
                            </label>
                            <input
                                type="text"
                                name="address"
                                value={form.address}
                                onChange={handleChange}
                                placeholder="Enter full hotel address"
                                required
                                className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-600"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-bold text-gray-700">
                                Price Per Night
                            </label>
                            <input
                                type="number"
                                name="pricePerNight"
                                value={form.pricePerNight}
                                onChange={handleChange}
                                placeholder="Example: 3500"
                                required
                                className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-600"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-bold text-gray-700">
                                Total Rooms
                            </label>
                            <input
                                type="number"
                                name="totalRooms"
                                value={form.totalRooms}
                                onChange={handleChange}
                                placeholder="Example: 20"
                                required
                                className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-600"
                            />
                        </div>

                        <div className="md:col-span-2">
                            <label className="mb-2 block text-sm font-bold text-gray-700">
                                Image URL
                            </label>
                            <input
                                type="text"
                                name="imageUrl"
                                value={form.imageUrl}
                                onChange={handleChange}
                                placeholder="Paste hotel image URL"
                                className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-600"
                            />
                        </div>

                        <div className="md:col-span-2">
                            <label className="mb-2 block text-sm font-bold text-gray-700">
                                Description
                            </label>
                            <textarea
                                name="description"
                                value={form.description}
                                onChange={handleChange}
                                placeholder="Write short hotel description"
                                rows={4}
                                className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-600"
                            />
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <button
                            type="submit"
                            className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white hover:bg-blue-700"
                        >
                            Save Hotel
                        </button>

                        <button
                            type="button"
                            onClick={() => window.history.back()}
                            className="rounded-xl bg-gray-200 px-6 py-3 text-sm font-bold text-gray-700 hover:bg-gray-300"
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </div>

            <div className="mt-6 max-w-5xl rounded-2xl bg-white p-5 shadow-sm">
                <div className="mb-4 flex items-center justify-between">
                    <div>
                        <h3 className="text-lg font-extrabold text-gray-900">
                            Recently Added Hotels
                        </h3>
                        <p className="mt-1 text-xs text-gray-500">
                            Latest hotels added from this form.
                        </p>
                    </div>

                    <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-700">
                        {recentHotels.length} Hotels
                    </span>
                </div>

                <div className="overflow-hidden rounded-xl border border-gray-200">
                    <table className="w-full border-collapse text-xs">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-3 py-2 text-left font-bold text-gray-600">
                                    Hotel
                                </th>
                                <th className="px-3 py-2 text-left font-bold text-gray-600">
                                    City
                                </th>
                                <th className="px-3 py-2 text-left font-bold text-gray-600">
                                    Price
                                </th>
                                <th className="px-3 py-2 text-left font-bold text-gray-600">
                                    Rooms
                                </th>
                                <th className="px-3 py-2 text-left font-bold text-gray-600">
                                    Status
                                </th>
                            </tr>
                        </thead>

                        <tbody>
                            {recentHotels.length === 0 ? (
                                <tr>
                                    <td
                                        colSpan={5}
                                        className="px-3 py-5 text-center text-sm text-gray-400"
                                    >
                                        No hotels added yet.
                                    </td>
                                </tr>
                            ) : (
                                recentHotels.map((hotel) => (
                                    <tr
                                        key={hotel.id}
                                        className="border-t border-gray-200"
                                    >
                                        <td className="px-3 py-2 font-semibold text-gray-800">
                                            {hotel.name}
                                        </td>

                                        <td className="px-3 py-2 text-gray-600">
                                            {hotel.city}
                                        </td>

                                        <td className="px-3 py-2 font-bold text-gray-800">
                                            ₹{hotel.pricePerNight}
                                        </td>

                                        <td className="px-3 py-2 text-gray-600">
                                            {hotel.totalRooms}
                                        </td>

                                        <td className="px-3 py-2">
                                            <span className="rounded-full bg-green-100 px-2 py-1 text-[11px] font-bold text-green-700">
                                                {hotel.status}
                                            </span>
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