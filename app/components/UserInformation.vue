<script setup lang="ts">
useHead({
	title: "Menu | Garudaku",
});

const userStore = useUserStore();
</script>

<template>
	<div
		class="w-full flex flex-col items-center justify-center bg-white divide-y divide-dashed divide-gray-100 border-t border-x border-gray-100 rounded-lg shadow-lg"
	>
		<!-- User Information -->
		<div class="w-full flex items-center justify-between px-4 py-2">
			<div class="flex items-center justify-center gap-2">
				<div class="size-12 flex flex-col items-center justify-center bg-[#f5f5f5] rounded-lg">
					<NuxtImg v-if="userStore.avatar" :src="userStore.avatar" class="size-full aspect-square object-cover rounded-lg" />

					<UIcon v-else name="i-lucide-user" size="24" class="text-dimmed" />
				</div>

				<div class="flex flex-col items-start justify-center">
					<div class="text-[14px] text-neutral font-bold">{{ userStore.fullname }}</div>
					<div class="text-[12px] text-neutral">{{ userStore.username }}</div>
				</div>
			</div>

			<ULink to="/exchange" class="flex items-center justify-center gap-1 py-2.5 text-neutral">
				<div class="flex flex-col items-end justify-center">
					<div class="text-[8px] text-neutral font-bold uppercase">GARUDAKU POIN</div>
					<div class="flex items-center justify-start gap-1">
						<div class="text-[16px] font-bold">{{ userStore.balance }}</div>
						<NuxtImg src="https://assets.garudaku.com/platform/img/garudaku-poin.008359a.svg" class="size-[16px]" />
					</div>
				</div>
				<UIcon name="i-lucide-chevron-right" class="text-[20px] text-neutral" />
			</ULink>
		</div>

		<!-- KEI Information -->
		<div class="w-full flex items-center justify-between px-4 py-2">
			<div class="flex items-center justify-center gap-2">
				<div class="flex flex-col items-start justify-center">
					<div class="text-[12px] text-muted">Status KEI</div>
					<div class="text-[14px] text-neutral font-bold">Belum terdaftar</div>
				</div>
			</div>

			<UButton variant="solid" color="primary" size="lg" to="/team/create" icon="i-lucide-user-star" label="Buat tim" />
		</div>
		<ULink
			to="/profile/kei/create"
			class="w-full flex items-center justify-between px-4 py-3 bg-[#e2e2e2] rounded-b-lg hover:bg-[#d9d9d9]"
		>
			<div class="text-[12px] text-primary font-bold">Daftar KEI baru disini</div>

			<UIcon name="i-lucide-chevron-right" class="text-[20px] text-primary" />
		</ULink>
	</div>
</template>
