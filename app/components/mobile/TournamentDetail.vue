<script setup lang="ts">
import type { AccordionItem } from "@nuxt/ui";
import HeaderNav from "./ui/HeaderNav.vue";

const userStore = useUserStore();

const toast = useToast();
const route = useRoute();
const tournamentID = computed(() => String(route.params.id));

const activeTab = ref("review");
const navbarItems = [
	{
		label: "Ulasan",
		value: "review",
		icon: "i-lucide-star",
	},
	{
		label: "Brackets",
		value: "brackets",
		icon: "i-lucide-calendar",
	},
	{
		label: "Tutorial",
		value: "tutorial",
		icon: "i-lucide-circle-question-mark",
	},
	{
		label: "Aturan",
		value: "rules",
		icon: "i-lucide-check-check",
	},
	{
		label: "Pertandingan",
		value: "matches",
		icon: "i-lucide-book-open",
	},
];

const activeAccordion = ref("0");
const items: AccordionItem[] = [
	{
		label: "Detail Turnamen",
		slot: "detail" as const,
	},
	{
		label: "Deskripsi Turnamen",
		slot: "description" as const,
	},
	{
		label: "Juara",
		slot: "winners" as const,
	},
];

const tournament = ref<Tournament | null>(null);
const { joinTournament, fetchTournamentDetail } = useEvents();

onMounted(async () => {
	const response = await fetchTournamentDetail(tournamentID.value);
	if (!response?.success) {
		toast.add({
			title: "Failed",
			description: response?.message,
			color: "error",
		});
		return;
	}

	if (!response?.data) {
		toast.add({
			title: "Failed",
			description: "Failed to retrieve tournament",
			color: "error",
		});
		return;
	}

	tournament.value = response.data;
});

const handleCardClick = async (event: Event) => {
	if (!userStore.isAuthenticated) {
		await navigateTo("/auth");
		return;
	}

	const response = await joinTournament(tournamentID.value);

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
</script>

<template>
	<div class="w-full flex flex-1 flex-col items-center justify-center relative">
		<HeaderNav back-to="/events" title="Informasi Tournamen" />

		<div class="w-full flex flex-1 flex-col items-center justify-start py-2 gap-2 pb-16">
			<div class="w-full flex items-center justify-between px-2">
				<!-- Rating -->
				<div class="flex items-center justify-center">
					<UIcon
						v-for="index in 5"
						:key="index"
						name="i-heroicons-star-solid"
						class="text-lg"
						:class="index <= 0 ? 'text-yellow-500' : 'text-gray-300'"
					/>
				</div>

				<span class="w-auto h-auto px-2 py-1 text-xs text-white font-bold rounded-full shrink-0 bg-warning-500">
					{{ "Umum" }}
				</span>
			</div>

			<div class="w-full text-lg sm:text-xl text-black text-left font-bold leading-none px-2">{{ tournament?.room_name }}</div>

			<!-- Tabs Button -->
			<!-- <div class="w-full flex flex-1 items-center justify-center gap-1 py-2">
			<div
				v-for="item in navbarItems"
				@click="activeTab = item.value"
				class="flex flex-1 flex-col items-center justify-center gap-1 cursor-pointer group"
			>
				<div class="flex items-center justify-center bg-[#f5f5f5] border border-gray-200 rounded-full p-1.5"
					:class="{'bg-primary border-primary': activeTab === item.value}">
					<UIcon :name="item.icon" class="text-lg text-primary group-hover:text-primary" :class="{'text-white group-hover:text-white': activeTab === item.value}" />
				</div>
				<div class="text-xs text-dimmed font-medium group-hover:text-primary" :class="{'text-primary': activeTab === item.value}">{{ item.label }}</div>
			</div>
		</div> -->

			<template v-if="activeTab === 'review'">
				<div class="w-full flex flex-col items-center justify-center gap-2">
					<div class="w-full flex flex-col items-center justify-center">
						<NuxtImg src="https://assets.garudaku.com/tournaments/68e5e0c4e4b23_default.png" class="w-full object-cover" />
						<div class="w-full flex items-center justify-start gap-4 px-4 py-4 bg-warning-500/50">
							<NuxtImg src="https://assets.garudaku.com/platform/img/warning-red.665f55b.svg" class="size-6 object-contain" />
							<div class="text-sm text-black font-medium">Turnamen Sedang Berlangsung</div>
						</div>
					</div>

					<div class="w-full flex flex-col items-start justify-center gap-1 px-4">
						<div class="text-xs text-dimmed">Pendaftaran Dibuka</div>
						<div class="text-sm sm:text-lg text-black font-bold leading-none">
							Dari {{ $dayjs(tournament?.open_register).format("DD MMM YYYY HH:mm") }} WIB <br />
							Hingga {{ $dayjs(tournament?.close_register).format("DD MMM YYYY HH:mm") }} WIB
						</div>
					</div>
					<div class="w-full flex flex-col items-start justify-center gap-1 px-4">
						<div class="text-xs text-dimmed">Turnamen Dimulai</div>
						<div class="text-sm sm:text-lg text-black font-bold leading-none">
							{{ $dayjs(tournament?.start_time).format("DD MMM YYYY HH:mm") }} WIB
						</div>
					</div>
					<div class="w-full flex items-end justify-between px-4">
						<div class="w-full flex flex-col items-start justify-center gap-1">
							<div class="text-xs text-dimmed">Tim yang Terdaftar</div>
							<div class="text-sm sm:text-lg text-black font-bold leading-none">
								{{ tournament?.onlinex_active || 0 }}/{{ tournament?.onlinex_sum || 32 }}
							</div>
						</div>

						<UButton
							variant="outline"
							color="neutral"
							size="xs"
							label="Semua Peserta"
							trailing-icon="i-heroicons-arrow-right"
							class="text-xs rounded-full"
						/>
					</div>
					<div class="w-full flex flex-col items-start justify-center gap-1 px-4">
						<div class="text-xs text-dimmed">Total Hadiah</div>
						<div class="text-xl sm:text-3xl text-black font-bold leading-none">Rp 1.000.000,-</div>
					</div>

					<UAccordion v-model="activeAccordion" :items="items" :collapsible="false" class="px-4" :ui="{ content: 'pb-4' }">
						<template #detail>
							<!-- <div class="w-full text-xs text-dimmed text-center">Detail will be announced soon</div> -->
							<div class="w-full flex items-center justify-between">
								<div class="text-sm text-dimmed">Permainan</div>
								<div class="text-sm text-black font-medium">Gaple Tournament</div>
							</div>
							<div class="w-full flex items-center justify-between">
								<div class="text-sm text-dimmed">Mode Permainan</div>
								<div class="text-sm text-black font-medium">1 vs 1</div>
							</div>
							<div class="w-full flex items-center justify-between">
								<div class="text-sm text-dimmed">Mode Turnamen</div>
								<div class="text-sm text-black font-medium">Single Elimination</div>
							</div>
						</template>
						<template #description>
							<div class="w-full text-sm text-balance">
								<p>TURNAMEN MLBB BY GSTORE</p>
								<p>Buktikan kalau kamu dan tim adalah penguasa Land of Dawn!</p>
								<p>Ikuti Turnamen Mobile Legends by GStore dan menangkan hadiahnya.</p>
								<p><br /></p>
								<p>Pendaftaran Dibuka</p>
								<p>Dari Rabu, 08 Okt 2025 20:00 WIB</p>
								<p>Hingga Sabtu, 11 Okt 2025 13:00 WIB</p>
								<p><br /></p>
								<p>Turnamen Dimulai</p>
								<p>Sabtu, 11 Okt 2025 14:00 WIB</p>
								<p>komunitas GStore</p>
								<p><br /></p>
								<p>Hadiah</p>
								<p>Juara 1 – Rp300.000</p>
								<p>Juara 2 – Rp200.000</p>
								<p>Juara 3 – Skin Random ×5</p>
								<p><br /></p>
								<p>Info lengkapnya di link di Bawah ini:</p>
								<p>
									<a href="https://discord.gg/qx623k7X" rel="noopener noreferrer" target="_blank"
										>https://discord.gg/qx623k7X</a
									>
								</p>
								<p><br /></p>
								<p>TUTORIAL TURNAMEN di Discord:</p>
								<p>Masuk ke link di Bawah ini</p>
								<p>
									<a href="https://discord.gg/qx623k7X" rel="noopener noreferrer" target="_blank"
										>https://discord.gg/qx623k7X</a
									>
								</p>
								<p>Step by step Join Discord GStore:</p>
								<p>—</p>
								<p>Cara Gampang Join Discord GStore: Auto Jadi Member Resmi!</p>
								<p>Langkah 1: Masuk ke Server dan Mulai</p>
								<p>Langkah 2: Jawab Pertanyaan Kustomisasi (4 Pertanyaan)</p>
								<p>Langkah 3: Baca dan Setujui Aturan Server (Read &amp; Agree to Server Rules) (Wajib!)</p>
								<p>Langkah 4: Eksplorasi Server GStore!</p>
								<p>Setelah melewati 4 Langkah di atas, kamu sekarang sudah menjadi member resmi GStore!</p>
								<p>
									- Penting: Selalu perhatikan (channel) #i-pick-game-favorite, untuk mendapatkan peran (Mobile
									Legend)&nbsp;dan game lain tambahan jika Anda mau.
								</p>
								<p>- Jelajahi (channel) penting lainnya:</p>
								<p>#announcement: untuk mengetahui detail informasi (TURNAMEN MLBB BY GSTORE!)</p>
							</div>
						</template>
						<template #winners>
							<div class="w-full text-xs text-dimmed text-center">Winners will be announced soon</div>
						</template>
					</UAccordion>
				</div>
			</template>

			<template v-else>
				<div class="size-full flex items-center justify-center p-4">
					<div class="text-base text-dimmed">Not Available Yet</div>
				</div>
			</template>
		</div>

		<div class="w-full px-4 absolute bottom-0 py-2 bg-white">
			<UButton @click.prevent="handleCardClick" block size="xl" label="Daftar Sekarang" />
		</div>
	</div>
</template>
