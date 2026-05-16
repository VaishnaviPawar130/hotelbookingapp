import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { getAuthToken, getLoggedInUser } from "../utils/authStorage";

type UserRole = "admin" | "user";

interface RoleRouteProps {
    children: ReactNode;
    allowedRole: UserRole;
}

export default function RoleRoute({ children, allowedRole }: RoleRouteProps) {
    const token = getAuthToken();
    const user = getLoggedInUser();

    if (!token || !user) {
        return <Navigate to="/login" replace />;
    }

    if (user.role !== allowedRole) {
        return <Navigate to="/login" replace />;
    }

    return children;
}