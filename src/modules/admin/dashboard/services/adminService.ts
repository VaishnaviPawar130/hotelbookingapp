import { getLoggedInUser } from "../../../../shared/utils/authStorage";
export function getAdminProfile() {
    return getLoggedInUser();
}