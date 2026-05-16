import type { ChangeEvent, FormEvent } from "react";
import { useEffect, useState } from "react";
import axios from "axios";
import {
    addHotelService,
    getHotelsService,
    type Hotel,
} from "../services/adminHotelService";
export interface AddHotelPayload {
    name: string;
    city: string;
    address: string;
    pricePerNight: string;
    totalRooms: string;
    imageUrl: string;
    description: string;
}

export interface RecentHotel extends AddHotelPayload {
    id: string;
    status: "Active";
}

const initialForm: AddHotelPayload = {
    name: "",
    city: "",
    address: "",
    pricePerNight: "",
    totalRooms: "",
    imageUrl: "",
    description: "",
};

export function useAddHotel() {
    const [form, setForm] = useState<AddHotelPayload>(initialForm);
    const [recentHotels, setRecentHotels] = useState<RecentHotel[]>([]);

    useEffect(() => {
        async function loadHotels() {
            try {
                const response = await getHotelsService();
                const mappedHotels = response.data.map((hotel: Hotel) => ({
                    id: hotel._id,
                    name: hotel.name,
                    city: hotel.city,
                    address: hotel.address,
                    pricePerNight: String(hotel.pricePerNight),
                    totalRooms: String(hotel.totalRooms),
                    imageUrl: hotel.imageUrl ?? "",
                    description: hotel.description ?? "",
                    status: "Active" as const,
                }));

                setRecentHotels(mappedHotels);
            } catch (error) {
                console.error("Failed to fetch hotels:", error);
            }
        }

        void loadHotels();
    }, []);

    function handleChange(
        e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ): void {
        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    }

    async function handleSubmit(e: FormEvent<HTMLFormElement>): Promise<void> {
        e.preventDefault();

        try {
            const response = await addHotelService(form);
            const createdHotel = response.data;

            const newHotel: RecentHotel = {
                id: createdHotel._id,
                name: createdHotel.name,
                city: createdHotel.city,
                address: createdHotel.address,
                pricePerNight: String(createdHotel.pricePerNight),
                totalRooms: String(createdHotel.totalRooms),
                imageUrl: createdHotel.imageUrl ?? "",
                description: createdHotel.description ?? "",
                status: "Active",
            };

            setRecentHotels((prev) => [newHotel, ...prev]);

            alert(response.message ?? "Hotel added successfully");
            setForm(initialForm);
        } catch (error) {
            if (axios.isAxiosError(error)) {
                alert(error.response?.data?.message ?? "Unable to add hotel");
            } else if (error instanceof Error) {
                alert(error.message);
            } else {
                alert("Unable to add hotel");
            }
        }
    }

    return {
        form,
        recentHotels,
        handleChange,
        handleSubmit,
    };
}
