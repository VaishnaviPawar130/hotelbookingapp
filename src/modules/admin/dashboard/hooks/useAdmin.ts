import { useNavigate } from "react-router-dom";
import { logoutUser } from "../../../../shared/utils/authStorage";
import { getAdminProfile } from "../services/adminService";

export function useAdmin() {
    const navigate = useNavigate();

    const admin = getAdminProfile();

    function handleLogout() {
        logoutUser();
        navigate("/login");
    }

    return {
        admin,
        handleLogout,
    };
}