<script setup lang="ts">
const userStore = useUserStore();
const navbarItems = [
	{
		label: "Home",
		link: "/",
		icon: "i-lucide-home",
		active: true,
	},
	{
		label: "Events",
		link: "/events",
		icon: "i-lucide-calendar",
		active: true,
	},
	{
		label: "Top Up Game",
		link: "/topup",
		icon: "i-lucide-gamepad-2",
		active: false,
	},
	{
		label: "Tim Saya",
		link: "/team",
		icon: "i-lucide-users",
		active: false,
	},
	{
		label: "Lainnya",
		link: "/menu",
		icon: "i-lucide-menu",
		active: userStore.isAuthenticated,
	},
];
</script>

<template>
	<div class="w-full max-w-(--ui-container) h-20 flex justify-between gap-2 sm:px-2 bg-white shadow-lg fixed bottom-0 z-10 isolate">
		<ULink
			v-for="item in navbarItems.filter(item => item.active)"
			:to="item.link"
			class="flex flex-1 flex-col items-center justify-center gap-1 group"
		>
			<UIcon :name="item.icon" class="text-sm sm:text-lg text-neutral/70 group-hover:text-primary" />
			<div class="text-xs sm:text-sm text-neutral/70 font-medium group-hover:text-primary">{{ item.label }}</div>
		</ULink>
	</div>
</template>
