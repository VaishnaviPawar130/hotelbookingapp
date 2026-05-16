import axios from "axios";

export interface AddHotelPayload {
    name: string;
    city: string;
    address: string;
    pricePerNight: string;
    totalRooms: string;
    imageUrl: string;
    description: string;
}

export interface Hotel {
    _id: string;
    name: string;
    city: string;
    address: string;
    pricePerNight: number;
    totalRooms: number;
    availableRooms: number;
    imageUrl: string;
    description: string;
    status: "active" | "inactive";
    createdAt: string;
    updatedAt: string;
}

interface AddHotelApiResponse {
    success: boolean;
    message: string;
    data: Hotel;
}

interface GetHotelsApiResponse {
    success: boolean;
    data: Hotel[];
}

interface GetHotelApiResponse {
    success: boolean;
    data: Hotel;
}

interface UpdateHotelApiResponse {
    success: boolean;
    message: string;
    data: Hotel;
}

interface DeleteHotelApiResponse {
    success: boolean;
    message: string;
}

const API_BASE_URL =
    import.meta.env.VITE_API_URL?.trim() || "http://localhost:5000/api";

export async function addHotelService(
    payload: AddHotelPayload
): Promise<AddHotelApiResponse> {
    const response = await axios.post(`${API_BASE_URL}/hotels`, payload);
    return response.data as AddHotelApiResponse;
}

export async function getHotelsService(): Promise<GetHotelsApiResponse> {
    const response = await axios.get(`${API_BASE_URL}/hotels`);
    return response.data as GetHotelsApiResponse;
}

export async function getHotelByIdService(
    hotelId: string
): Promise<GetHotelApiResponse> {
    const response = await axios.get(`${API_BASE_URL}/hotels/${hotelId}`);
    return response.data as GetHotelApiResponse;
}

export async function updateHotelService(
    hotelId: string,
    payload: AddHotelPayload
): Promise<UpdateHotelApiResponse> {
    const response = await axios.put(`${API_BASE_URL}/hotels/${hotelId}`, payload);
    return response.data as UpdateHotelApiResponse;
}

export async function deleteHotelService(
    hotelId: string
): Promise<DeleteHotelApiResponse> {
    const response = await axios.delete(`${API_BASE_URL}/hotels/${hotelId}`);
    return response.data as DeleteHotelApiResponse;
}
