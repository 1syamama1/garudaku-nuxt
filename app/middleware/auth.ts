export default defineNuxtRouteMiddleware(async (to, from) => {
	const user = useUserStore();

	if (!user.isAuthenticated) {
		return navigateTo("/auth");
	}

	if (!user.id) {
		await user.fetchUser();
	}

	if (!user.id) {
		return navigateTo("/auth");
	}
});
