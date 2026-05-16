import AdminLayout from "../components/AdminLayout";
import { useHotels } from "../hooks/useHotels";

export default function ManageHotelsPage() {
    const {
        hotels,
        searchText,
        isLoading,
        errorMessage,
        selectedHotel,
        editingHotel,
        editForm,
        handleSearchChange,
        handleView,
        closeView,
        handleEditStart,
        handleEditChange,
        handleEditSave,
        closeEdit,
        handleDelete,
    } = useHotels();

    return (
        <AdminLayout title="Manage Hotels">
            <div className="space-y-4">
                <div className="rounded-2xl bg-white p-4 shadow-sm">
                    <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                        <h2 className="text-lg font-extrabold text-gray-900">
                            Hotels
                        </h2>

                        <input
                            type="text"
                            value={searchText}
                            onChange={handleSearchChange}
                            placeholder="Search by hotel name or city"
                            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-600 md:w-72"
                        />
                    </div>
                </div>

                <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
                    <div className="overflow-x-auto">
                        <table className="w-full border-collapse text-xs">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-3 py-2 text-left font-bold text-gray-600">
                                        Hotel Name
                                    </th>
                                    <th className="px-3 py-2 text-left font-bold text-gray-600">
                                        City
                                    </th>
                                    <th className="px-3 py-2 text-left font-bold text-gray-600">
                                        Price/Night
                                    </th>
                                    <th className="px-3 py-2 text-left font-bold text-gray-600">
                                        Total Rooms
                                    </th>
                                    <th className="px-3 py-2 text-left font-bold text-gray-600">
                                        Available Rooms
                                    </th>
                                    <th className="px-3 py-2 text-left font-bold text-gray-600">
                                        Status
                                    </th>
                                    <th className="px-3 py-2 text-left font-bold text-gray-600">
                                        Actions
                                    </th>
                                </tr>
                            </thead>

                            <tbody>
                                {isLoading ? (
                                    <tr>
                                        <td
                                            colSpan={7}
                                            className="px-3 py-5 text-center text-sm text-gray-500"
                                        >
                                            Loading hotels...
                                        </td>
                                    </tr>
                                ) : errorMessage ? (
                                    <tr>
                                        <td
                                            colSpan={7}
                                            className="px-3 py-5 text-center text-sm text-red-600"
                                        >
                                            {errorMessage}
                                        </td>
                                    </tr>
                                ) : hotels.length === 0 ? (
                                    <tr>
                                        <td
                                            colSpan={7}
                                            className="px-3 py-5 text-center text-sm text-gray-400"
                                        >
                                            No hotels found.
                                        </td>
                                    </tr>
                                ) : (
                                    hotels.map((hotel) => (
                                        <tr
                                            key={hotel._id}
                                            className="border-t border-gray-200"
                                        >
                                            <td className="px-3 py-2 font-semibold text-gray-800">
                                                {hotel.name}
                                            </td>
                                            <td className="px-3 py-2 text-gray-600">
                                                {hotel.city}
                                            </td>
                                            <td className="px-3 py-2 font-semibold text-gray-800">
                                                INR {hotel.pricePerNight}
                                            </td>
                                            <td className="px-3 py-2 text-gray-600">
                                                {hotel.totalRooms}
                                            </td>
                                            <td className="px-3 py-2 text-gray-600">
                                                {hotel.availableRooms}
                                            </td>
                                            <td className="px-3 py-2">
                                                <span className="rounded-full bg-green-100 px-2 py-1 text-[11px] font-bold text-green-700">
                                                    {hotel.status}
                                                </span>
                                            </td>
                                            <td className="px-3 py-2">
                                                <div className="flex gap-2">
                                                    <button
                                                        type="button"
                                                        onClick={() => handleView(hotel._id)}
                                                        className="rounded-md border border-blue-200 px-2 py-1 text-[11px] font-bold text-blue-700 hover:bg-blue-50"
                                                    >
                                                        View
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={() => handleEditStart(hotel)}
                                                        className="rounded-md border border-amber-200 px-2 py-1 text-[11px] font-bold text-amber-700 hover:bg-amber-50"
                                                    >
                                                        Edit
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={() => handleDelete(hotel._id)}
                                                        className="rounded-md border border-red-200 px-2 py-1 text-[11px] font-bold text-red-700 hover:bg-red-50"
                                                    >
                                                        Delete
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {selectedHotel ? (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
                    <div className="w-full max-w-xl rounded-2xl bg-white p-5 shadow-xl">
                        <div className="mb-3 flex items-center justify-between">
                            <h3 className="text-base font-extrabold text-gray-900">
                                Hotel Details
                            </h3>
                            <button
                                type="button"
                                onClick={closeView}
                                className="rounded-md bg-gray-100 px-3 py-1 text-xs font-bold text-gray-700"
                            >
                                Close
                            </button>
                        </div>

                        <div className="grid grid-cols-1 gap-2 text-sm text-gray-700 md:grid-cols-2">
                            <p><span className="font-bold">Name:</span> {selectedHotel.name}</p>
                            <p><span className="font-bold">City:</span> {selectedHotel.city}</p>
                            <p><span className="font-bold">Address:</span> {selectedHotel.address}</p>
                            <p><span className="font-bold">Price:</span> INR {selectedHotel.pricePerNight}</p>
                            <p><span className="font-bold">Total Rooms:</span> {selectedHotel.totalRooms}</p>
                            <p><span className="font-bold">Available:</span> {selectedHotel.availableRooms}</p>
                            <p><span className="font-bold">Status:</span> {selectedHotel.status}</p>
                        </div>
                    </div>
                </div>
            ) : null}

            {editingHotel ? (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
                    <div className="w-full max-w-2xl rounded-2xl bg-white p-5 shadow-xl">
                        <div className="mb-3 flex items-center justify-between">
                            <h3 className="text-base font-extrabold text-gray-900">
                                Edit Hotel
                            </h3>
                            <button
                                type="button"
                                onClick={closeEdit}
                                className="rounded-md bg-gray-100 px-3 py-1 text-xs font-bold text-gray-700"
                            >
                                Cancel
                            </button>
                        </div>

                        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                            <input name="name" value={editForm.name} onChange={handleEditChange} placeholder="Hotel Name" className="rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-600" />
                            <input name="city" value={editForm.city} onChange={handleEditChange} placeholder="City" className="rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-600" />
                            <input name="address" value={editForm.address} onChange={handleEditChange} placeholder="Address" className="rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-600 md:col-span-2" />
                            <input name="pricePerNight" type="number" value={editForm.pricePerNight} onChange={handleEditChange} placeholder="Price Per Night" className="rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-600" />
                            <input name="totalRooms" type="number" value={editForm.totalRooms} onChange={handleEditChange} placeholder="Total Rooms" className="rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-600" />
                            <input name="imageUrl" value={editForm.imageUrl} onChange={handleEditChange} placeholder="Image URL" className="rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-600 md:col-span-2" />
                            <textarea name="description" value={editForm.description} onChange={handleEditChange} placeholder="Description" rows={3} className="rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-600 md:col-span-2" />
                        </div>

                        <div className="mt-4 flex justify-end">
                            <button
                                type="button"
                                onClick={() => void handleEditSave()}
                                className="rounded-md bg-blue-600 px-4 py-2 text-xs font-bold text-white hover:bg-blue-700"
                            >
                                Save Changes
                            </button>
                        </div>
                    </div>
                </div>
            ) : null}
        </AdminLayout>
    );
}
