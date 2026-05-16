import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import LoginPage from "./modules/auth/pages/LoginPage";
import RegisterPage from "./modules/auth/pages/RegisterPage";
import AdminDashboardPage from "./modules/admin/dashboard/pages/AdminDashboardPage";
import RoleRoute from "./shared/components/RoleRoute";
import { getLoggedInUser, logoutUser } from "./shared/utils/authStorage";
import AddHotelPage from "./modules/admin/hotel/pages/AddHotelPage";
import ManageHotelsPage from "./modules/admin/pages/ManageHotelsPage";

function UserPage() {
    const user = getLoggedInUser();

    function handleLogout() {
        logoutUser();
        window.location.href = "/login";
    }

    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <div className="max-w-md rounded-2xl bg-white p-6 shadow-lg">
                <h1 className="text-3xl font-bold text-gray-900">User Page</h1>

                <div className="mt-5 space-y-2 text-gray-700">
                    <p>
                        <span className="font-bold">Name:</span> {user?.name}
                    </p>
                    <p>
                        <span className="font-bold">Email:</span> {user?.email}
                    </p>
                    <p>
                        <span className="font-bold">Role:</span> {user?.role}
                    </p>
                </div>

                <button
                    onClick={handleLogout}
                    className="mt-6 rounded-xl bg-red-600 px-5 py-3 text-sm font-bold text-white hover:bg-red-700"
                >
                    Logout
                </button>
            </div>
        </div>
    );
}

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Navigate to="/login" replace />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/login" element={<LoginPage />} />

                <Route
                    path="/admin"
                    element={
                        <RoleRoute allowedRole="admin">
                            <AdminDashboardPage />
                        </RoleRoute>
                    }
                />

                <Route
                    path="/user"
                    element={
                        <RoleRoute allowedRole="user">
                            <UserPage />
                        </RoleRoute>
                    }
                />

                <Route
                    path="/admin/hotels"
                    element={
                        <RoleRoute allowedRole="admin">
                            <ManageHotelsPage />
                        </RoleRoute>
                    }
                />

                <Route
                    path="/admin/hotels/add"
                    element={
                        <RoleRoute allowedRole="admin">
                            <AddHotelPage />
                        </RoleRoute>
                    }
                />
            </Routes>
        </BrowserRouter>
    );
}
