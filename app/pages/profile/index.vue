<script setup lang="ts">
import type { TabsItem } from "@nuxt/ui";
import HeaderNav from "~/components/HeaderNav.vue";

definePageMeta({
	layout: "clean",
});

const items = [
	{
		label: "Aktivitas",
		slot: "activitas" as const,
	},
	{
		label: "Profile",
		slot: "profile" as const,
	},
] satisfies TabsItem[];

const userStore = useUserStore();
</script>
<template>
	<div class="w-full flex flex-1 flex-col items-center justify-center relative">
		<HeaderNav back-to="/menu" title="Profile" />

		<div class="w-full flex flex-1 flex-col items-center justify-start gap-4">
			<div class="w-full flex flex-col items-center gap-4 bg-primary rounded-b-2xl pb-6">
				<div class="size-20 flex flex-col items-center justify-center bg-[#f5f5f5] rounded-lg shadow-lg border border-gray-100">
					<NuxtImg v-if="userStore.avatar" :src="userStore.avatar" class="size-full aspect-square object-cover rounded-lg" />

					<UIcon v-else name="i-lucide-user" size="24" class="text-dimmed" />
				</div>

				<div class="flex flex-col items-center justify-center gap-1">
					<div class="text-md sm:text-lg text-white font-semibold leading-none">{{ userStore.fullname }}</div>
					<div class="text-xs sm:text-sm text-white/80 leading-none">{{ userStore.username }}</div>
				</div>

				<UButton
					variant="link"
					to="/profile/edit"
					class="text-white border border-white/60 rounded-md px-4 py-1.5 hover:bg-white/10 hover:text-white active:bg-white/20 active:text-white"
				>
					Ubah Profil
				</UButton>
			</div>

			<div v-if="false" class="w-full flex flex-col items-center justify-center px-6 rounded-xl">
				<div class="w-full flex items-center justify-center gap-4 px-4 py-4 bg-gradient-to-r from-black to-slate-900 rounded-t-xl">
					<div class="w-full flex flex-col items-start justify-center">
						<div class="text-sm sm:text-base font-semibold text-warning-400">Belum Punya KEI?</div>
						<div class="text-xs sm:text-sm text-white/80">
							Buat dan berlangganan KEI sekarang untuk akses turnamen dan konten eksklusif Orado
						</div>
					</div>
					<UButton variant="solid" color="primary" size="xl">Daftar</UButton>
				</div>
				<div class="w-full h-auto flex items-center justify-around py-4 bg-white shadow-lg rounded-b-xl divide-x divide-gray-200">
					<div class="w-full flex flex-col items-center justify-center gap-1">
						<div class="text-xl sm:text-2xl font-semibold">0</div>
						<div class="text-xs sm:text-sm text-slate-500">Mengikuti</div>
					</div>

					<div class="w-full flex flex-col items-center justify-center gap-1">
						<div class="text-xl sm:text-2xl font-semibold">0</div>
						<div class="text-xs sm:text-sm text-slate-500">Pengikut</div>
					</div>
				</div>
			</div>

			<UTabs :items="items" variant="link" :ui="{ trigger: 'grow' }" class="gap-2 w-full" size="xl">
				<template #activitas="{ item }">
					<div class="px-6 mt-4 space-y-4 pb-8">
						<section v-if="false" class="bg-white rounded-xl shadow">
							<div class="flex items-center justify-between border-b border-gray-400 py-4">
								<div class="px-4 flex flex-row items-center justify-between w-full">
									<h3 class="font-semibold">Game Dimainkan</h3>
									<button class="text-slate-500">✎</button>
								</div>
							</div>
							<div class="pt-6 pb-4 text-center text-slate-400">
								<div class="flex items-center justify-center">
									<svg
										xmlns="http://www.w3.org/2000/svg"
										class="h-10 w-10"
										fill="none"
										viewBox="0 0 24 24"
										stroke="currentColor"
									>
										<path
											stroke-linecap="round"
											stroke-linejoin="round"
											stroke-width="1.5"
											d="M9 12h.01M15 12h.01M21 16.5a2.5 2.5 0 01-2.5 2.5H5.5A2.5 2.5 0 013 16.5V7.5A2.5 2.5 0 015.5 5h13A2.5 2.5 0 0121 7.5v9z"
										/>
									</svg>
								</div>
								<div class="mt-4">Kamu dapat mencantumkan game yang dimainkan disini</div>
								<div class="mt-6">
									<button class="bg-slate-100 text-slate-500 px-4 py-3 rounded-md w-full max-w-xs text-sm sm:text-base">
										Pengaturan Game ID
									</button>
								</div>
							</div>
						</section>

						<section v-if="false" class="bg-white rounded-xl shadow p-4">
							<h3 class="font-semibold">Trofi dan Penghargaan</h3>
							<div class="flex items-center justify-center">
								<svg
									xmlns="http://www.w3.org/2000/svg"
									class="h-10 w-10"
									fill="none"
									viewBox="0 0 24 24"
									stroke="currentColor"
								>
									<path
										stroke-linecap="round"
										stroke-linejoin="round"
										stroke-width="1.5"
										d="M9 12h.01M15 12h.01M21 16.5a2.5 2.5 0 01-2.5 2.5H5.5A2.5 2.5 0 013 16.5V7.5A2.5 2.5 0 015.5 5h13A2.5 2.5 0 0121 7.5v9z"
									/>
								</svg>
							</div>
							<div class="pt-6 text-center text-slate-400">Kamu belum memiliki trofi atau penghargaan saat ini</div>
						</section>

						<section v-if="false" class="bg-white rounded-xl shadow p-4">
							<h3 class="font-semibold">Team</h3>
							<div class="pt-6 pb-4 text-center text-slate-400">
								<div class="flex items-center justify-center">
									<svg
										xmlns="http://www.w3.org/2000/svg"
										class="h-10 w-10"
										fill="none"
										viewBox="0 0 24 24"
										stroke="currentColor"
									>
										<path
											stroke-linecap="round"
											stroke-linejoin="round"
											stroke-width="1.5"
											d="M9 12h.01M15 12h.01M21 16.5a2.5 2.5 0 01-2.5 2.5H5.5A2.5 2.5 0 013 16.5V7.5A2.5 2.5 0 015.5 5h13A2.5 2.5 0 0121 7.5v9z"
										/>
									</svg>
								</div>
								<div class="mt-4">Kamu dapat membuat tim esports kamu untuk mengikuti kompetisi di Orado</div>
								<div class="mt-6">
									<button class="bg-slate-100 text-slate-500 px-4 py-3 rounded-md w-full max-w-xs text-sm sm:text-base">
										+ Buat Team
									</button>
								</div>
							</div>
						</section>

						<section class="bg-white rounded-xl shadow p-4">
							<h3 class="font-semibold">Riwayat Turnamen</h3>
							<div class="flex items-center justify-center">
								<svg
									xmlns="http://www.w3.org/2000/svg"
									class="h-10 w-10"
									fill="none"
									viewBox="0 0 24 24"
									stroke="currentColor"
								>
									<path
										stroke-linecap="round"
										stroke-linejoin="round"
										stroke-width="1.5"
										d="M9 12h.01M15 12h.01M21 16.5a2.5 2.5 0 01-2.5 2.5H5.5A2.5 2.5 0 013 16.5V7.5A2.5 2.5 0 015.5 5h13A2.5 2.5 0 0121 7.5v9z"
									/>
								</svg>
							</div>
							<div class="pt-6 text-center text-slate-400">Kamu belum mengikuti turnamen saat ini</div>
						</section>
					</div>
				</template>

				<template #profile="{ item }">
					<div class="w-full mx-auto p-4">
						<div class="bg-white rounded-xl shadow p-6">
							<h2 class="text-lg font-semibold mb-6">Detail Profile</h2>

							<div class="space-y-5">
								<div>
									<div class="text-xs font-semibold text-slate-500 uppercase">Login Username</div>
									<div class="text-red-600 font-semibold">{{ userStore.username }}</div>
								</div>

								<div>
									<div class="text-xs font-semibold text-slate-500 uppercase">Nama Lengkap</div>
									<div class="font-semibold text-slate-900">{{ userStore.fullname }}</div>
								</div>

								<div>
									<div class="text-xs font-semibold text-slate-500 uppercase">Tanggal Lahir</div>
									<div class="font-semibold text-slate-900">{{ $dayjs(userStore.birthdate).format("DD MMMM YYYY") }}</div>
								</div>

								<div>
									<div class="text-xs font-semibold text-slate-500 uppercase">Usia</div>
									<div class="font-semibold text-slate-900">{{ $dayjs().diff(userStore.birthdate, "years") }} Tahun</div>
								</div>

								<div>
									<div class="text-xs font-semibold text-slate-500 uppercase">Jenis Kelamin</div>
									<div class="font-semibold text-slate-900">
										{{ userStore.gender == "male" ? "Laki-laki" : "Perempuan" }}
									</div>
								</div>

								<div>
									<div class="text-xs font-semibold text-slate-500 uppercase">Provinsi</div>
									<div class="font-semibold text-slate-900">{{ userStore.province }}</div>
								</div>

								<div>
									<div class="text-xs font-semibold text-slate-500 uppercase">Kota</div>
									<div class="font-semibold text-slate-900">{{ userStore.city }}</div>
								</div>
							</div>
						</div>

						<div class="mt-4 space-y-4 pb-8">
							<section class="bg-white rounded-xl shadow p-4">
								<h3 class="font-semibold">Riwayat Pendidikan</h3>
								<div class="pt-6 pb-4 text-center text-slate-400">
									<div class="flex items-center justify-center">
										<svg
											xmlns="http://www.w3.org/2000/svg"
											class="h-10 w-10"
											fill="none"
											viewBox="0 0 24 24"
											stroke="currentColor"
										>
											<path
												stroke-linecap="round"
												stroke-linejoin="round"
												stroke-width="1.5"
												d="M9 12h.01M15 12h.01M21 16.5a2.5 2.5 0 01-2.5 2.5H5.5A2.5 2.5 0 013 16.5V7.5A2.5 2.5 0 015.5 5h13A2.5 2.5 0 0121 7.5v9z"
											/>
										</svg>
									</div>
									<div class="mt-4">Kamu dapat mencantumkan informasi pendidikan kamu disini</div>
									<div class="mt-6">
										<button
											class="bg-slate-100 text-slate-500 px-4 py-3 rounded-md w-full max-w-xs text-sm sm:text-base"
										>
											+ Tambah Riwayat
										</button>
									</div>
								</div>
							</section>

							<section class="bg-white rounded-xl shadow p-4">
								<h3 class="font-semibold">Riwayat Pekerjaan</h3>
								<div class="pt-6 pb-4 text-center text-slate-400">
									<div class="flex items-center justify-center">
										<svg
											xmlns="http://www.w3.org/2000/svg"
											class="h-10 w-10"
											fill="none"
											viewBox="0 0 24 24"
											stroke="currentColor"
										>
											<path
												stroke-linecap="round"
												stroke-linejoin="round"
												stroke-width="1.5"
												d="M9 12h.01M15 12h.01M21 16.5a2.5 2.5 0 01-2.5 2.5H5.5A2.5 2.5 0 013 16.5V7.5A2.5 2.5 0 015.5 5h13A2.5 2.5 0 0121 7.5v9z"
											/>
										</svg>
									</div>
									<div class="mt-4">Kamu dapat mencantumkan informasi karir kamu disini</div>
									<div class="mt-6">
										<button
											class="bg-slate-100 text-slate-500 px-4 py-3 rounded-md w-full max-w-xs text-sm sm:text-base"
										>
											+ Tambah Riwayat
										</button>
									</div>
								</div>
							</section>

							<section class="bg-white rounded-xl shadow p-4">
								<h3 class="font-semibold">Pencapaian</h3>
								<div class="pt-6 pb-4 text-center text-slate-400">
									<div class="flex items-center justify-center">
										<svg
											xmlns="http://www.w3.org/2000/svg"
											class="h-10 w-10"
											fill="none"
											viewBox="0 0 24 24"
											stroke="currentColor"
										>
											<path
												stroke-linecap="round"
												stroke-linejoin="round"
												stroke-width="1.5"
												d="M9 12h.01M15 12h.01M21 16.5a2.5 2.5 0 01-2.5 2.5H5.5A2.5 2.5 0 013 16.5V7.5A2.5 2.5 0 015.5 5h13A2.5 2.5 0 0121 7.5v9z"
											/>
										</svg>
									</div>
									<div class="mt-4">
										Cantumkan informasi pencapaian Esport kamu lainnya, agar user lain dapat mengenalmu lebih dalam
									</div>
									<div class="mt-6">
										<button
											class="bg-slate-100 text-slate-500 px-4 py-3 rounded-md w-full max-w-xs text-sm sm:text-base"
										>
											+ Tambah Pencapaian
										</button>
									</div>
								</div>
							</section>
						</div>
					</div>
				</template>
			</UTabs>
		</div>
	</div>
</template>
