import type { ApiResponse, Event, EventCategory } from "#shared/types/api";
import ProfileForm from "~/components/auth/ProfileForm.vue";

export const useUsers = () => {
    const authStore = useAuthStore();

    const updateProfile = async (profileData: {
        fullname: string;
        birth_date: string;
        gender: string;
        telephone: string;
        province: string;
        city: string;
        address: string;
        enable_notification: number;
    }) => {        
        
        const { data, error } = await useFetch<any>("/api/user/profile/update", {
            method: "POST",
            headers: {
                Authorization: `Bearer ${authStore.accessToken}`,
            },
            body: profileData,
        });
        

        if (error.value) {
            console.error("Error updating profile:", error.value);
        }

        if (data.value?.success) {
            console.log("Profile updated successfully:", data.value.data);
        } else {
            console.error("Failed to update profile:", data.value?.message);
        }

        console.log("Update profile response:", data?.value);
        
        return {
            success: data.value?.success || false,
            data: data.value?.data || null,
            message: data.value?.message || "Unknown error"
        };
    };

    return {
        updateProfile,
    };
};
