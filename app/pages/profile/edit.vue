<script setup lang="ts">
import type { TabsItem } from '@nuxt/ui';

definePageMeta({
    layout: "clean",
});

const items = [
  {
    label: 'Aktivitas',    
    slot: 'activitas' as const
  },
  {
    label: 'Profile',
    slot: 'profile' as const
  }
] satisfies TabsItem[]
</script>
<template>
    <div class="w-full">
        <header class="bg-red-600 text-white rounded-b-2xl pb-6">
            <div class="px-6 pt-6">
                <ULink to="/menu" class="absolute left-4 top-4">
                    <Icon name="i-lucide-arrow-big-left" class="w-5 h-5 text-white" />
                </ULink>
            </div>
            <div class="px-6 pt-2 pb-6 flex flex-col items-center">
                <div class="w-24 h-24 rounded-xl bg-white/10 flex items-center justify-center overflow-hidden">
                    <!-- avatar placeholder -->
                    <div class="w-20 h-20 rounded-xl bg-white flex items-center justify-center text-2xl">👦</div>
                </div>
                <h1 class="mt-3 text-xl font-semibold">Alpian Febriyansah</h1>
                <div class="text-sm text-white/80">alpian_</div>
                <ULink to="/profile/1" class="mt-4 px-6 py-2 border border-white/60 rounded-md text-white">Ubah Profil</ULink>
            </div>
        </header>

        <div class="px-6 -mt-10">
            <div class="bg-gradient-to-r from-black to-slate-900 text-white rounded-tl-xl rounded-tr-xl shadow-md p-4 flex items-center justify-between gap-4">
                <div>
                    <div class="font-semibold text-[#fbe18e]">Belum Punya KEI?</div>
                    <div class="text-sm text-white/80">Buat dan berlangganan KEI sekarang untuk akses turnamen dan konten eksklusif Garudaku</div>
                </div>
                <button class="bg-red-600 px-4 py-2 rounded-md">Daftar</button>
            </div>
            <div class="bg-white shadow p-2 flex divide-x rounded-bl-xl rounded-br-xl">
                <div class="flex-1 text-center py-4">
                    <div class="text-2xl font-semibold">0</div>
                    <div class="text-sm text-slate-500">Mengikuti</div>
                </div>
                <div class="flex-1 text-center py-4">
                    <div class="text-2xl font-semibold">0</div>
                    <div class="text-sm text-slate-500">Pengikut</div>
                </div>
            </div>
        </div>

        <UTabs :items="items" variant="link" :ui="{ trigger: 'grow' }" class="gap-4 w-full" size="xl">
            <template #activitas="{ item }">
                <div class="px-6 mt-4 space-y-4 pb-8">
                    <section class="bg-white rounded-xl shadow">
                        <div class="flex items-center justify-between border-b border-gray-400 py-4">
                            <div class="px-4 flex flex-row items-center justify-between w-full">
                                <h3 class="font-semibold">Game Dimainkan</h3>
                                <button class="text-slate-500">✎</button>
                            </div>
                        </div>
                        <div class="pt-6 pb-4 text-center text-slate-400">
                            <div class="flex items-center justify-center">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12h.01M15 12h.01M21 16.5a2.5 2.5 0 01-2.5 2.5H5.5A2.5 2.5 0 013 16.5V7.5A2.5 2.5 0 015.5 5h13A2.5 2.5 0 0121 7.5v9z" />
                                </svg>
                            </div>
                            <div class="mt-4">Kamu dapat mencantumkan game yang dimainkan disini</div>
                            <div class="mt-6">
                                <button class="bg-slate-100 text-slate-500 px-4 py-3 rounded-md w-[302px]">Pengaturan Game ID</button>
                            </div>
                        </div>
                    </section>

                    <section class="bg-white rounded-xl shadow p-4">
                        <h3 class="font-semibold">Trofi dan Penghargaan</h3>
                        <div class="flex items-center justify-center">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12h.01M15 12h.01M21 16.5a2.5 2.5 0 01-2.5 2.5H5.5A2.5 2.5 0 013 16.5V7.5A2.5 2.5 0 015.5 5h13A2.5 2.5 0 0121 7.5v9z" />
                            </svg>
                        </div>
                        <div class="pt-6 text-center text-slate-400">Kamu belum memiliki trofi atau penghargaan saat ini</div>
                    </section>

                    <section class="bg-white rounded-xl shadow p-4">
                        <h3 class="font-semibold">Team</h3>
                        <div class="pt-6 pb-4 text-center text-slate-400">
                            <div class="flex items-center justify-center">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12h.01M15 12h.01M21 16.5a2.5 2.5 0 01-2.5 2.5H5.5A2.5 2.5 0 013 16.5V7.5A2.5 2.5 0 015.5 5h13A2.5 2.5 0 0121 7.5v9z" />
                                </svg>
                            </div>
                            <div class="mt-4">Kamu dapat membuat tim esports kamu untuk mengikuti kompetisi di Garudaku</div>
                            <div class="mt-6">
                                <button class="bg-slate-100 text-slate-500 px-4 py-3 rounded-md w-[302px]">+ Buat Team</button>
                            </div>
                        </div>
                    </section>

                    <section class="bg-white rounded-xl shadow p-4">
                        <h3 class="font-semibold">Riwayat Turnamen</h3>
                        <div class="flex items-center justify-center">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12h.01M15 12h.01M21 16.5a2.5 2.5 0 01-2.5 2.5H5.5A2.5 2.5 0 013 16.5V7.5A2.5 2.5 0 015.5 5h13A2.5 2.5 0 0121 7.5v9z" />
                            </svg>
                        </div>
                        <div class="pt-6 text-center text-slate-400">Kamu belum mengikuti turnamen saat in</div>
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
                                <div class="text-red-600 font-semibold">alpian_</div>
                            </div>

                            <div>
                                <div class="text-xs font-semibold text-slate-500 uppercase">Nama Lengkap</div>
                                <div class="font-semibold text-slate-900">Alpian Febriyansah</div>
                            </div>

                            <div>
                                <div class="text-xs font-semibold text-slate-500 uppercase">Tanggal Lahir</div>
                                <div class="font-semibold text-slate-900">7 Februari 2000</div>
                            </div>

                            <div>
                                <div class="text-xs font-semibold text-slate-500 uppercase">Usia</div>
                                <div class="font-semibold text-slate-900">25 Tahun</div>
                            </div>

                            <div>
                                <div class="text-xs font-semibold text-slate-500 uppercase">Jenis Kelamin</div>
                                <div class="font-semibold text-slate-900">Pria</div>
                            </div>

                            <div>
                                <div class="text-xs font-semibold text-slate-500 uppercase">Provinsi</div>
                                <div class="font-semibold text-slate-900">Banten</div>
                            </div>

                            <div>
                                <div class="text-xs font-semibold text-slate-500 uppercase">Kota</div>
                                <div class="font-semibold text-slate-900">Tangerang</div>
                            </div>
                        </div>
                    </div>

                    <div class="mt-4 space-y-4 pb-8">
                        <section class="bg-white rounded-xl shadow p-4">
                            <h3 class="font-semibold">Riwayat Pendidikan</h3>
                            <div class="pt-6 pb-4 text-center text-slate-400">
                                <div class="flex items-center justify-center">
                                    <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12h.01M15 12h.01M21 16.5a2.5 2.5 0 01-2.5 2.5H5.5A2.5 2.5 0 013 16.5V7.5A2.5 2.5 0 015.5 5h13A2.5 2.5 0 0121 7.5v9z" />
                                    </svg>
                                </div>
                                <div class="mt-4">Kamu dapat mencantumkan informasi pendidikan kamu disini</div>
                                <div class="mt-6">
                                    <button class="bg-slate-100 text-slate-500 px-4 py-3 rounded-md w-[302px]">+ Tambah Riwayat</button>
                                </div>
                            </div>
                        </section>

                        <section class="bg-white rounded-xl shadow p-4">
                            <h3 class="font-semibold">Riwayat Pekerjaan</h3>
                            <div class="pt-6 pb-4 text-center text-slate-400">
                                <div class="flex items-center justify-center">
                                    <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12h.01M15 12h.01M21 16.5a2.5 2.5 0 01-2.5 2.5H5.5A2.5 2.5 0 013 16.5V7.5A2.5 2.5 0 015.5 5h13A2.5 2.5 0 0121 7.5v9z" />
                                    </svg>
                                </div>
                                <div class="mt-4">Kamu dapat mencantumkan informasi karir kamu disini</div>
                                <div class="mt-6">
                                    <button class="bg-slate-100 text-slate-500 px-4 py-3 rounded-md w-[302px]">+ Tambah Riwayat</button>
                                </div>
                            </div>
                        </section>

                        <section class="bg-white rounded-xl shadow p-4">
                            <h3 class="font-semibold">Pencapaian</h3>
                            <div class="pt-6 pb-4 text-center text-slate-400">
                                <div class="flex items-center justify-center">
                                    <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12h.01M15 12h.01M21 16.5a2.5 2.5 0 01-2.5 2.5H5.5A2.5 2.5 0 013 16.5V7.5A2.5 2.5 0 015.5 5h13A2.5 2.5 0 0121 7.5v9z" />
                                    </svg>
                                </div>
                                <div class="mt-4">Cantumkan informasi pencapaian Esport kamu lainnya, agar user lain dapat mengenalmu lebih dalam</div>
                                <div class="mt-6">
                                    <button class="bg-slate-100 text-slate-500 px-4 py-3 rounded-md w-[302px]">+ Tambah Pencapaian</button>
                                </div>
                            </div>
                        </section>
                    </div>
                </div>
            </template>
        </UTabs>
    </div>
</template>