export default defineEventHandler(async (event) => {
	const config = useRuntimeConfig();
	
	try {
		// Get the API token from environment variables
		const apiToken = 'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiI0IiwianRpIjoiZTk5YjU5YjE5ZDMyN2ZkNzA5YWNjYmU0OTg0N2ZkNmQyOTQ2MjBkNDc4MWE2Yjg0MTIyMThlMmI3ZGZkODQyOWQ2ZTdkMGE2NTkxZTFjN2MiLCJpYXQiOjE3NjAwOTk5ODguOTMwNjMsIm5iZiI6MTc2MDA5OTk4OC45MzA2MzEsImV4cCI6MTc5MTYzNTk4OC45MjcyMDksInN1YiI6IjUiLCJzY29wZXMiOltdfQ.ff02sodVo8tS_SlXk_rvsfTcUDITNDd1LNjMFoXUhtip8udQAX_8cJenfKjr0xXM1WI-YyJGtmuT4DaR-HEOznRHAFQTTyqbBpYQeRCvKRFSrh7pWYt7C7zCntzjOekhCRld7xA0YjoRvI_9otQLbQ5lqFI_2bREbG3MMVksbrgqanlyARIfnr8q3S8MxAMNh0WkawHcgVgaOTz3uB8exY4pBwgX5Jcwwdqy_CQOoinPpnH5TXw-QcxJ4deY_YXUGKzS30sBJrYXyr7rHl2QcqhsQDC65CUgX1hWDKtaln2XEVRN3iFLEwiKAkvinyzyTGcX17C59g08L5721GaAH7FFGtYB1QXWIPuTDFhVwV8Y3_uSlsJotnF_uD0o0SA5aa5HQQOjK2EBH7R0zCmYnDraIQ1q9-LQFwKJ0R6Aqu2ttELeFLbkYh-fAzJDCLfUresZ-Eb9wld3FBm0dj6ahk88M8zPMx_j7GHiApOszpvk0xZD8cRn_R1uC8ZIE1pPmUNu7wU0fFiGz3hMauNDUDYaiCZcf6Ts9Oajz1T1jO0zcOE82E0ZKx9anDA5NgC5KXDTB5BQFA2W2trNb3BhMyoofCFa_zR6QIQSefN7RIGkEbIfc9vDNTVNl_raa3Ke5-bi8SYJcvX2GrrJagz61N4OFJWemokek3TK7iD4Xe4';
		
		if (!apiToken) {
			throw createError({
				statusCode: 500,
				statusMessage: "API Token is not configured. Please set FRONT_API_TOKEN environment variable."
			});
		}

		// Make request to external API
		const response = await $fetch(`https://${config.public.apiBaseUrl}/api/v1/tournament/list`, {
			method: "GET",
			headers: {
				"Authorization": `Bearer ${apiToken}`,
				"Content-Type": "application/json",
			},
		});

		// Return the response data
		return {
			success: true,
			data: response.data.list
		};
	} catch (error: any) {
		console.error("Error fetching tournaments from external API:", error);
		
		throw createError({
			statusCode: error.statusCode || 500,
			statusMessage: error.message || "Failed to fetch tournaments from external API"
		});
	}
});