<script setup lang="ts">
const navbarItems = [
	{
		label: "Home",
		link: "/",
		icon: "i-lucide-home",
	},
	{
		label: "Events",
		link: "/events",
		icon: "i-lucide-calendar",
	},
	{
		label: "Top Up Game",
		link: "/topup",
		icon: "i-lucide-gamepad-2",
	},
	{
		label: "Tim Saya",
		link: "/team",
		icon: "i-lucide-users",
	},
	{
		label: "Lainnya",
		link: "/menu",
		icon: "i-lucide-menu",
	},
];
</script>

<template>
	<div class="w-full max-w-(--ui-container) h-20 grid grid-cols-5 gap-2 bg-white shadow-lg fixed bottom-0 z-10 isolate">
		<ULink v-for="item in navbarItems" :to="item.link" class="flex flex-col items-center justify-center gap-1 group">
			<UIcon :name="item.icon" class="text-[18px] text-neutral/70 group-hover:text-primary" />
			<div class="text-[14px] text-neutral/70 font-medium group-hover:text-primary">{{ item.label }}</div>
		</ULink>
	</div>
</template>
