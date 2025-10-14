<script setup lang="ts">
import type { Tournament } from "#shared/types/api";

const userStore = useUserStore();

const dayjs = useDayjs();
const toast = useToast();

const props = defineProps<{
	item: Tournament;
}>();

const { joinTournament } = useEvents();

const handleCardClick = async (event: Event) => {
	if (!userStore.isAuthenticated) {
		await navigateTo("/auth");
		return;
	}

	const response = await joinTournament(props.item.id);

	if (!response.success) {
		toast.add({
			title: "Failed",
			description: response?.message,
			color: "error",
		});
		return;
	}

	if (!response.data?.join_url) {
		toast.add({
			title: "Failed",
			description: "Failed to retrieve url",
			color: "error",
		});
		return;
	}

	window.open(response.data?.join_url, "_blank");
};

// Function untuk mendapatkan label status
const getStatusLabel = (status: string) => {
	switch (status) {
		case "0":
			return "Scheduled";
		case "1":
			return "Started";
		case "2":
			return "Finished";
		case "3":
			return "Closed";
		case "4":
			return "Cancelled";
		default:
			return status;
	}
};

// Function untuk mendapatkan label status
const getGameType = (status: string) => {
	switch (status) {
		case "0":
			return "Umum";
		case "1":
			return "VIP";
		case "2":
			return "Tier 1";
		default:
			return "Unknown";
	}
};

const getGameTypeColor = (status: string) => {
	switch (status) {
		case "0":
			return "bg-primary-500";
		case "1":
			return "bg-warning-500";
		case "2":
			return "bg-success-500";
		default:
			return "bg-neutral-500";
	}
};

// interval for updating tournament status
const { pause, resume, isActive } = useIntervalFn(() => {
	const now = dayjs();
	const openTime = dayjs(props.item.open_register);
	const closeTime = dayjs(props.item.close_register);
	const startTime = dayjs(props.item.start_time);

	// Don't update if tournament is cancelled
	if (props.item.status === "4") {
		return;
	}

	// Before open registration time
	if (now.isBefore(openTime)) {
		props.item.status = "0"; // Scheduled
		return;
	}

	// Between open and close registration time
	if (now.isBetween(openTime, closeTime)) {
		props.item.status = "1"; // Open
		return;
	}

	// After close registration but before start time
	if (now.isBetween(closeTime, startTime)) {
		props.item.status = "2"; // Closed
		return;
	}

	// After start time
	if (now.isAfter(startTime)) {
		props.item.status = "3"; // Started
		return;
	}
}, 5000);
</script>

<template>
	<div
		:to="`/tournaments/${item.id}`"
		target="_blank"
		@click.prevent="handleCardClick"
		class="w-full flex flex-col items-center justify-center gap-2 bg-white shadow-lg border-t-6 border-t-primary cursor-pointer"
	>
		<div class="w-full flex flex-col items-center justify-center gap-2 bg-white px-2 py-2">
			<div class="w-full flex items-center justify-between gap-2">
				<div class="w-full flex items-center justify-start gap-2">
					<NuxtImg
						v-if="item.game_type === '2'"
						src="https://assets.garudaku.com/platform/img/featured-icon.2ce1cfc.svg"
						class="size-6"
					/>

					<span
						class="w-auto h-auto px-2 py-1 text-xs text-white font-bold rounded-full shrink-0"
						:class="getGameTypeColor(item.game_type)"
					>
						{{ getGameType(item.game_type) }}
					</span>
				</div>

				<span
					class="w-auto h-auto px-2 py-1 text-xs text-white font-bold rounded-full shrink-0"
					:class="{
						'bg-neutral-500': item.status === '0', // 'Scheduled'
						'bg-warning-500': item.status === '1', // 'Open'
						'bg-error-500': item.status === '2', // 'Closed'
						'bg-primary-500': item.status === '3', // 'Started'
						'bg-error-800': item.status === '4', // 'Cancelled'
					}"
				>
					{{ getStatusLabel(item.status) }}
				</span>
			</div>
			<div class="w-full flex items-center justify-start gap-2">
				<NuxtImg :src="item.game_icon ?? 'https://assets.garudaku.com/game/66c44df00e30d_default.png'" class="size-8 rounded-lg" />

				<div class="flex flex-col items-start justify-center">
					<div class="text-sm text-black font-bold">{{ item.room_name }}</div>
					<div class="text-xs text-dimmed">Server {{ item.server }}</div>
				</div>
			</div>
		</div>
		<div class="w-full flex items-center justify-between gap-2 bg-[#f3f3f3] px-2 py-2">
			<div class="flex flex-col items-start justify-center shrink-0">
				<div class="text-xs text-dimmed uppercase">Start Date</div>
				<div class="text-xs text-black font-bold">{{ dayjs(item.start_time).format("DD MMM YYYY") }}</div>
			</div>
			<div class="flex flex-col items-start justify-center shrink-0">
				<div class="text-xs text-dimmed uppercase">Start Time</div>
				<div class="text-xs text-black font-bold">{{ dayjs(item.start_time).format("HH:mm") }}</div>
			</div>
			<div class="flex flex-col items-start justify-center">
				<div class="text-xs text-dimmed uppercase">Open Register</div>
				<div class="text-xs text-black font-bold">{{ dayjs(item.open_register).format("HH:mm") }}</div>
			</div>
			<div class="flex flex-col items-start justify-center">
				<div class="text-xs text-dimmed uppercase">Close Register</div>
				<div class="text-xs text-black font-bold">{{ dayjs(item.close_register).format("HH:mm") }}</div>
			</div>
		</div>
	</div>
</template>
