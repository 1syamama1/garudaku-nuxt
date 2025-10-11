import { FrontApiResponse } from "~~/server/types/api-response";

export default defineEventHandler(async event => {
    try {
        const config = useRuntimeConfig(event);

        // Untuk POST request, ambil dari body
        const body = await readBody(event);
        
        // Extract profile data from request body
        const fullname = body.fullname;
        const birthDate = body.birth_date;
        const gender = body.gender;
        const telephone = body.telephone;
        const province = body.province;
        const city = body.city;
        const address = body.address;
        const enableNotification = body.enable_notification;

        const authHeader = getRequestHeader(event, "Authorization");
        if (!authHeader) {
            setResponseStatus(event, 401);

            return {
                success: false,
                message: "Unauthorized",
            };
        }
        console.log(body);
        
        // Make request to external API
        const response = await $fetch<FrontApiResponse>(`${config.api.baseURL}/api/v1/users/profile/update`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: authHeader,
                Secret: "anothersupersecret",
            },
            body: {
                fullname: fullname,
                birth_date: birthDate,
                gender: gender,
                telephone: telephone,
                province: province,
                city: city,
                address: address,
                enable_notification: enableNotification
            },
        });

        if (!response.success) {
            setResponseStatus(event, 400);

            return {
                success: false,
                message: response.message,
            };
        }

        // Return the response data
        return {
            success: true,
            data: response.data,
        };
    } catch (error: any) {
        console.error("API Error: update profile: ", error.data);

        throw createError({
            statusCode: error.statusCode || 500,
            statusMessage: error.message || "API Failed update profile",
        });
    }
});
