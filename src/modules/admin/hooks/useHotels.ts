import { useEffect, useMemo, useState } from "react";
import type { ChangeEvent } from "react";
import {
    deleteHotelService,
    getHotelByIdService,
    getHotelsService,
    updateHotelService,
    type AddHotelPayload,
    type Hotel,
} from "../services/adminHotelService";

export function useHotels() {
    const [hotels, setHotels] = useState<Hotel[]>([]);
    const [searchText, setSearchText] = useState("");
    const [isLoading, setIsLoading] = useState(true);
    const [errorMessage, setErrorMessage] = useState("");
    const [selectedHotel, setSelectedHotel] = useState<Hotel | null>(null);
    const [editingHotel, setEditingHotel] = useState<Hotel | null>(null);
    const [editForm, setEditForm] = useState<AddHotelPayload>({
        name: "",
        city: "",
        address: "",
        pricePerNight: "",
        totalRooms: "",
        imageUrl: "",
        description: "",
    });

    useEffect(() => {
        async function loadHotels() {
            try {
                setIsLoading(true);
                setErrorMessage("");
                const response = await getHotelsService();
                setHotels(response.data);
            } catch (error) {
                setErrorMessage(
                    error instanceof Error
                        ? error.message
                        : "Unable to load hotels"
                );
            } finally {
                setIsLoading(false);
            }
        }

        void loadHotels();
    }, []);

    function handleSearchChange(e: ChangeEvent<HTMLInputElement>) {
        setSearchText(e.target.value);
    }

    async function handleView(hotelId: string) {
        try {
            const response = await getHotelByIdService(hotelId);
            setSelectedHotel(response.data);
        } catch (error) {
            alert(error instanceof Error ? error.message : "Unable to view hotel");
        }
    }

    function closeView() {
        setSelectedHotel(null);
    }

    function handleEditStart(hotel: Hotel) {
        setEditingHotel(hotel);
        setEditForm({
            name: hotel.name,
            city: hotel.city,
            address: hotel.address,
            pricePerNight: String(hotel.pricePerNight),
            totalRooms: String(hotel.totalRooms),
            imageUrl: hotel.imageUrl ?? "",
            description: hotel.description ?? "",
        });
    }

    function handleEditChange(
        e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) {
        const { name, value } = e.target;
        setEditForm((prev) => ({ ...prev, [name]: value }));
    }

    async function handleEditSave() {
        if (!editingHotel) return;

        try {
            const response = await updateHotelService(editingHotel._id, editForm);
            const updatedHotel = response.data;

            setHotels((prev) =>
                prev.map((hotel) =>
                    hotel._id === updatedHotel._id ? updatedHotel : hotel
                )
            );

            setEditingHotel(null);
            alert(response.message ?? "Hotel updated successfully");
        } catch (error) {
            alert(error instanceof Error ? error.message : "Unable to update hotel");
        }
    }

    function closeEdit() {
        setEditingHotel(null);
    }

    async function handleDelete(hotelId: string) {
        const confirmed = window.confirm("Are you sure you want to delete this hotel?");
        if (!confirmed) return;

        try {
            const response = await deleteHotelService(hotelId);
            setHotels((prev) => prev.filter((hotel) => hotel._id !== hotelId));
            alert(response.message ?? "Hotel deleted successfully");
        } catch (error) {
            alert(error instanceof Error ? error.message : "Unable to delete hotel");
        }
    }

    const filteredHotels = useMemo(() => {
        const keyword = searchText.trim().toLowerCase();
        if (!keyword) return hotels;

        return hotels.filter((hotel) => {
            const name = hotel.name.toLowerCase();
            const city = hotel.city.toLowerCase();
            return name.includes(keyword) || city.includes(keyword);
        });
    }, [hotels, searchText]);

    return {
        hotels: filteredHotels,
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
    };
}
