<script setup lang="ts">
import type { Tournament } from "#shared/types/api";

const dayjs = useDayjs();
const toast = useToast();

const props = defineProps<{
	item: Tournament;
}>();

// console.log(item);

const { joinTournament, tournamentsUrl } = useEvents();

const handleCardClick = async (event: Event) => {
	const response = await joinTournament(props.item.Id);

	if (!response.success) {
		toast.add({
			title: "Error",
			description: response?.message,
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
			return "Schedule";
		case "1":
			return "Berlangsung";
		case "2":
			return "Selesai";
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
			return status;
	}
};
</script>

<template>
	<div
		:to="`/tournaments/${item.Id}`"
		target="_blank"
		@click.prevent="handleCardClick"
		class="w-full flex flex-col items-center justify-center gap-2 bg-white shadow-lg border-t-6 border-t-primary"
	>
		<div class="w-full flex flex-col items-center justify-center gap-2 bg-white px-2 py-2">
			<div class="w-full flex items-center justify-between gap-2">
				<div class="w-full flex items-center justify-start gap-2">
					<NuxtImg
						v-if="item.Status === '0'"
						src="https://assets.garudaku.com/platform/img/featured-icon.2ce1cfc.svg"
						class="size-6"
					/>

					<span class="w-auto h-auto px-2 py-1 text-xs text-white font-bold rounded-full shrink-0 bg-warning-500">
						Game Tipe {{ item.GameType }}
					</span>
				</div>

				<span
					class="w-auto h-auto px-2 py-1 text-xs text-white font-bold rounded-full shrink-0"
					:class="{
						'bg-success-500': item.Status === '0', // 'Schedule'
						'bg-primary-500': item.Status === '1', // 'Berlangsung'
						'bg-[#626262]': item.Status === '2', // 'Selesai'
					}"
				>
					{{ getStatusLabel(item.Status) }}
				</span>
			</div>
			<div class="w-full flex items-center justify-start gap-2">
				<NuxtImg :src="item.game_icon ?? 'https://assets.garudaku.com/game/66c44df00e30d_default.png'" class="size-8 rounded-lg" />
				<div class="text-sm text-black font-bold">{{ item.RoomName }}</div>
			</div>
		</div>
		<div class="w-full flex items-center justify-between gap-2 bg-[#f3f3f3] px-2 py-2">
			<div class="w-[30%] flex flex-col items-start justify-center shrink-0">
				<div class="text-xs text-dimmed uppercase">Server</div>
				<div class="text-xs text-black font-bold">{{ item.server ?? 0 }}</div>
			</div>
			<div class="flex flex-col items-start justify-center">
				<div class="text-xs text-dimmed uppercase">Cut of Time</div>
				<div class="text-xs text-black font-bold">{{ item.MinReady ?? 0 }}</div>
			</div>
			<div class="flex flex-col items-start justify-center">
				<div class="text-xs text-dimmed uppercase">Date</div>
				<div class="text-xs text-black font-bold">{{ dayjs(item.StartTime).format("DD MMMM YYYY") }}</div>
			</div>
			<div class="w-[10%] flex flex-col items-start justify-center">
				<div class="text-xs text-dimmed uppercase">Time</div>
				<div class="text-xs text-black font-bold">{{ dayjs(item.StartTime).format("HH:mm") }}</div>
			</div>
		</div>
	</div>
</template>
