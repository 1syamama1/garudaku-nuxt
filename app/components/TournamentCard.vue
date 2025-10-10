<script setup lang="ts">
import type { Tournament } from "#shared/types/api";

const props = defineProps<{
	item: Tournament;
}>();
</script>

<template>
	<ULink
		:to="`/tournaments/${item.link}`"
		class="w-full flex flex-col items-center justify-center gap-2 bg-white shadow-lg border-t-6 border-t-primary"
	>
		<div class="w-full flex flex-col items-center justify-center gap-2 bg-white px-2 py-2">
			<div class="w-full flex items-center justify-between gap-2">
				<div class="w-full flex items-center justify-start gap-2">
					<NuxtImg
						v-if="item.is_featured"
						src="https://assets.garudaku.com/platform/img/featured-icon.2ce1cfc.svg"
						class="size-[24px]"
					/>

					<span class="w-auto h-auto px-2 py-1 text-[12px] text-white font-bold rounded-full shrink-0 bg-warning-500">
						{{ item.category }}
					</span>
				</div>

				<span
					class="w-auto h-auto px-2 py-1 text-[12px] text-white font-bold rounded-full shrink-0"
					:class="{
						'bg-success-500': item.status === 'Daftar',
						'bg-primary-500': item.status === 'Sedang berlangsung',
						'bg-[#626262]': item.status === 'Turnamen Selesai',
					}"
				>
					{{ item.status }}
				</span>
			</div>
			<div class="w-full flex items-center justify-start gap-2">
				<NuxtImg :src="item.game_icon" class="size-[30px] rounded-lg" />
				<div class="text-[14px] text-black font-bold">{{ item.title }}</div>
			</div>
		</div>
		<div class="w-full flex items-center justify-between gap-2 bg-[#f3f3f3] px-2 py-2">
			<div class="w-[30%] flex flex-col items-start justify-center shrink-0">
				<div class="text-[12px] text-dimmed uppercase">Prizepool</div>
				<div class="text-[12px] text-black font-bold">{{ item.prizepool }}</div>
			</div>
			<div class="flex flex-col items-start justify-center">
				<div class="text-[12px] text-dimmed uppercase">Slots</div>
				<div class="text-[12px] text-black font-bold">{{ item.slots_current }}/{{ item.slots_total }}</div>
			</div>
			<div class="flex flex-col items-start justify-center">
				<div class="text-[12px] text-dimmed uppercase">Date</div>
				<div class="text-[12px] text-black font-bold">{{ item.date }}</div>
			</div>
			<div class="w-[10%] flex flex-col items-start justify-center">
				<div class="text-[12px] text-dimmed uppercase">Time</div>
				<div class="text-[12px] text-black font-bold">{{ item.time }}</div>
			</div>
		</div>
	</ULink>
</template>
