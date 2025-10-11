<script setup lang="ts">
import { LazyAlertModal } from "#components";

useHead({
	title: "Menu | Garudaku",
});

definePageMeta({
	middleware: ["auth"],
});

const userStore = useUserStore();
const authStore = useAuthStore();

const overlay = useOverlay();
const modal = overlay.create(LazyAlertModal);

const showNotAvailableAlert = () => {
	modal.open({
		title: "Not Available",
		description: "This feature is not available yet.",
	});
};

const handleLogout = async () => {
	await authStore.logout();

	reloadNuxtApp({ force: true, path: "/auth", persistState: true });
};
</script>

<template>
	<div class="w-full h-full flex flex-1 flex-col items-center justify-start gap-5 bg-[#f6f6f6] px-4 pt-4 pb-20">
		<!-- User Information -->
		<div class="w-full flex items-center justify-between">
			<div class="flex items-center justify-center gap-2">
				<div class="size-12 flex flex-col items-center justify-center bg-[#f5f5f5] rounded-lg shadow-lg border border-gray-100">
					<NuxtImg v-if="userStore.avatar" :src="userStore.avatar" class="size-full aspect-square object-cover rounded-lg" />

					<UIcon v-else name="i-lucide-user" size="24" class="text-dimmed" />
				</div>

				<div class="flex flex-col items-start justify-center">
					<div class="text-[14px] text-neutral font-bold">{{ userStore.fullname }}</div>
					<div class="text-[12px] text-neutral">{{ userStore.username }}</div>
				</div>
			</div>

			<ULink to="/profile" class="flex items-center justify-center py-2.5 text-info">
				<div class="text-[12px] text-neutral font-medium">Edit Profile</div>
				<UIcon name="i-lucide-chevron-right" class="text-[20px] text-neutral" />
			</ULink>
		</div>

		<!-- MyPoints -->
		<div class="w-full flex items-center justify-between bg-white rounded-lg px-4 py-2">
			<div class="flex flex-col items-start justify-center">
				<div class="text-[12px] text-muted">Poin Saya</div>
				<div class="flex items-center justify-start gap-1">
					<div class="text-[16px] font-bold">{{ userStore.balance }}</div>
					<NuxtImg src="https://assets.garudaku.com/platform/img/garudaku-poin.008359a.svg" class="size-[16px]" />
				</div>
			</div>

			<ULink @click="showNotAvailableAlert" class="flex flex-col items-center justify-center border-l border-l-gray-100 pl-3">
				<UIcon name="i-lucide-history" class="text-[18px] text-muted" />
				<div class="text-[12px] text-muted">Riwayat</div>
			</ULink>
		</div>

		<!-- Menu List -->
		<div class="w-full flex flex-col items-center justify-center divide-y divide-gray-100 bg-white rounded-lg px-3.5 py-1">
			<ULink @click="showNotAvailableAlert" class="w-full flex items-center justify-between py-2.5 text-neutral">
				<div class="flex items-center justify-start gap-2">
					<UIcon name="i-lucide-credit-card" class="text-[20px] text-neutral" />
					<div class="text-[16px] text-neutral">Kartu Esports Indonesia</div>
				</div>

				<UIcon name="i-lucide-chevron-right" class="text-[24px] text-neutral" />
			</ULink>
			<ULink @click="showNotAvailableAlert" class="w-full flex items-center justify-between py-2.5 text-neutral">
				<div class="flex items-center justify-start gap-2">
					<UIcon name="i-lucide-gift" class="text-[20px] text-neutral" />
					<div class="text-[16px] text-neutral">Penukaran Kode</div>
				</div>

				<UIcon name="i-lucide-chevron-right" class="text-[24px] text-neutral" />
			</ULink>
			<ULink @click="showNotAvailableAlert" class="w-full flex items-center justify-between py-2.5 text-neutral">
				<div class="flex items-center justify-start gap-2">
					<UIcon name="i-lucide-store" class="text-[20px] text-neutral" />
					<div class="text-[16px] text-neutral">Store</div>
				</div>

				<UIcon name="i-lucide-chevron-right" class="text-[24px] text-neutral" />
			</ULink>
			<ULink @click="showNotAvailableAlert" class="w-full flex items-center justify-between py-2.5 text-neutral">
				<div class="flex items-center justify-start gap-2">
					<UIcon name="i-lucide-qr-code" class="text-[20px] text-neutral" />
					<div class="text-[16px] text-neutral">Scan QR Code</div>
				</div>

				<UIcon name="i-lucide-chevron-right" class="text-[24px] text-neutral" />
			</ULink>
			<ULink @click="showNotAvailableAlert" class="w-full flex items-center justify-between py-2.5 text-neutral">
				<div class="flex items-center justify-start gap-2">
					<UIcon name="i-lucide-package" class="text-[20px] text-neutral" />
					<div class="text-[16px] text-neutral">Status Pesanan</div>
				</div>

				<UIcon name="i-lucide-chevron-right" class="text-[24px] text-neutral" />
			</ULink>
		</div>

		<!-- Misc -->
		<div class="w-full flex flex-col items-center justify-center divide-y divide-gray-100 bg-white rounded-lg px-3.5 py-1">
			<ULink @click="showNotAvailableAlert" class="w-full flex items-center justify-between py-2.5 text-neutral">
				<div class="flex items-center justify-start gap-2">
					<UIcon name="i-lucide-settings" class="text-[20px] text-neutral" />
					<div class="text-[16px] text-neutral">Pengaturan</div>
				</div>

				<UIcon name="i-lucide-chevron-right" class="text-[24px] text-neutral" />
			</ULink>
			<ULink @click="showNotAvailableAlert" class="w-full flex items-center justify-between py-2.5 text-neutral">
				<div class="flex items-center justify-start gap-2">
					<UIcon name="i-lucide-help-circle" class="text-[20px] text-neutral" />
					<div class="text-[16px] text-neutral">Bantuan</div>
				</div>

				<UIcon name="i-lucide-chevron-right" class="text-[24px] text-neutral" />
			</ULink>
		</div>

		<!-- Logout -->
		<div class="w-full flex flex-col items-center justify-center divide-y divide-gray-100 bg-white rounded-lg px-3.5 py-1">
			<ULink @click="handleLogout" class="w-full flex items-center justify-between py-2.5 text-neutral">
				<div class="flex items-center justify-start gap-2">
					<UIcon name="i-lucide-log-out" class="text-[20px] text-neutral" />
					<div class="text-[16px] text-neutral">Keluar</div>
				</div>

				<UIcon name="i-lucide-chevron-right" class="text-[24px] text-neutral" />
			</ULink>
		</div>
	</div>
</template>
