<script setup lang="ts">
const userStore = useUserStore();
const { isDesktop } = useDevice();
</script>

<template>
	<div
		class="w-full flex flex-col items-center justify-center bg-white divide-y divide-dashed divide-gray-100 border-t border-x border-gray-100 rounded-lg shadow-lg"
	>
		<!-- User Information -->
		<div class="w-full flex items-center justify-between px-4 py-2">
			<div class="flex items-center justify-center gap-2">
				<div class="size-12 flex flex-col items-center justify-center bg-[#f5f5f5] rounded-lg shadow-lg border border-gray-100">
					<NuxtImg v-if="userStore.avatar" :src="userStore.avatar" class="size-full aspect-square object-cover rounded-lg" />

					<UIcon v-else name="i-lucide-user" size="24" class="text-dimmed" />
				</div>

				<div class="flex flex-col items-start justify-center">
					<div class="text-sm text-neutral font-bold">{{ userStore.fullname }}</div>
					<div class="text-xs text-neutral">{{ userStore.username }}</div>
				</div>
			</div>

			<ULink to="/exchange" class="flex items-center justify-center gap-1 py-2.5 text-neutral">
				<div class="flex flex-col items-end justify-center">
					<div class="text-3xs text-neutral font-bold uppercase">ORADO POIN</div>
					<div class="flex items-center justify-start gap-1">
						<div class="text-sm sm:text-base font-bold">{{ userStore.balance }}</div>
						<NuxtImg src="https://assets.garudaku.com/platform/img/garudaku-poin.008359a.svg" class="size-4" />
					</div>
				</div>
				<UIcon name="i-lucide-chevron-right" class="text-xl text-neutral" />
			</ULink>
		</div>

		<!-- KEI Information -->
		<div v-if="false" class="w-full flex items-center justify-between px-4 py-2">
			<div class="flex items-center justify-center gap-2">
				<div class="flex flex-col items-start justify-center">
					<div class="text-2xs sm:text-xs text-muted">Status KEI</div>
					<div class="text-xs sm:text-sm text-neutral font-bold">Belum terdaftar</div>
				</div>
			</div>

			<UButton
				variant="solid"
				color="primary"
				:size="isDesktop ? 'lg' : 'sm'"
				to="/team/create"
				icon="i-lucide-user-star"
				label="Buat tim"
			/>
		</div>
		<ULink
			v-if="false"
			to="/profile/kei/create"
			class="w-full flex items-center justify-between px-4 py-2 sm:px-4 sm:py-3 bg-[#e2e2e2] rounded-b-lg hover:bg-[#d9d9d9]"
		>
			<div class="text-2xs sm:text-xs text-primary font-bold">Daftar KEI baru disini</div>

			<UIcon name="i-lucide-chevron-right" class="text-lg sm:text-xl text-primary" />
		</ULink>
	</div>
</template>
