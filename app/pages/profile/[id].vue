<script setup>
definePageMeta({
    layout: "clean",
});

const form = reactive({
    fullname: 'Alpian Febriyansah',
    email: 'alpianfebriyansah@gmail.com',
    dob: '2000-02-07',
    gender: 'Laki-laki',
    province: 'Prov. Banten',
    city: 'Kab. Tangerang'
})


const privacy = reactive({
    hideAge: true,
    hideDob: false,
    hideProvince: false,
    hideCity: true
})
</script>
<template>
    <div class="w-full p-6 space-y-6">
        <div>
            <ULink to="/profile/edit" class="absolute left-4 top-4">
                <Icon name="i-lucide-arrow-big-left" class="w-5 h-5 text-black" />
            </ULink>
        </div>
        <div class="flex flex-col items-center">
            <div class="relative">
                <div class="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center">
                    <Icon name="i-heroicons-user" class="w-10 h-10 text-gray-400" />
                </div>
                <button class="absolute bottom-0 right-0 bg-red-600 p-2 rounded-full text-white">
                    <Icon name="i-heroicons-camera" class="w-4 h-4" />
                </button>
            </div>
            <div class="mt-3 font-semibold text-gray-800">alpian_</div>
        </div>

        <div class="space-y-5">
            <UFormField label="Nama Lengkap" help="18/20 Karakter" name="fullname" class="w-full">
                <UInput v-model="form.fullname" icon="i-heroicons-pencil" class="w-full" size="xl"/>
            </UFormField>

            <UFormField label="Email" name="email" class="w-full">
                <UInput v-model="form.email" icon="i-heroicons-pencil" type="email" class="w-full" size="xl"/>
            </UFormField>

            <div class="grid grid-cols-2 gap-3">
                <UFormField label="Tanggal Lahir" name="dob" class="w-full">
                    <UInput v-model="form.dob" type="date" icon="i-heroicons-calendar" class="w-full" size="xl"/>
                </UFormField>


                <UFormField label="Jenis Kelamin" name="gender" class="w-full">
                    <USelect v-model="form.gender" :options="['Laki-laki', 'Perempuan']" class="w-full" size="xl"/>
                </UFormField>
            </div>

            <UFormField label="Provinsi" name="province" class="w-full">
                <USelect v-model="form.province" :options="['Prov. Banten', 'Prov. Jawa Barat', 'Prov. DKI Jakarta']" class="w-full" size="xl"/>
            </UFormField>

            <UFormField label="Kota" name="city" class="w-full">
                <USelect v-model="form.city" :options="['Kab. Tangerang', 'Kota Tangerang', 'Kota Serang']" class="w-full" size="xl"/>
            </UFormField>
        </div>

        <div class="pt-6">
            <h3 class="font-semibold text-red-700">Pengaturan Keamanan</h3>
            <ULink to="/profile/password/change" class="flex items-center justify-between w-full py-3 border-b border-gray-400">
                <span>Ganti Password</span>
                <Icon name="i-heroicons-chevron-right" />
            </ULink>
        </div>

        <div class="pt-4">
            <h3 class="font-semibold text-red-700 mb-2">Pengaturan Privasi</h3>
            <div class="space-y-4">
                <div class="flex items-center justify-between border-b border-gray-400 pb-3">
                    <div>
                        <div class="font-medium">Sembunyikan Usia</div>
                        <div class="text-sm text-gray-500">Sembunyikan/tampilkan usia kamu pada halaman profile</div>
                    </div>
                    <USwitch v-model="privacy.hideAge"/>
                </div>

                <div class="flex items-center justify-between border-b border-gray-400 pb-3">
                    <div>
                        <div class="font-medium">Sembunyikan Tanggal Lahir</div>
                        <div class="text-sm text-gray-500">Sembunyikan/tampilkan tanggal lahir kamu pada halaman profile</div>
                    </div>
                    <USwitch v-model="privacy.hideDob" />
                </div>

                <div class="flex items-center justify-between border-b border-gray-400 pb-3">
                    <div>
                        <div class="font-medium">Sembunyikan Provinsi</div>
                        <div class="text-sm text-gray-500">Sembunyikan/tampilkan provinsi kamu pada halaman profile</div>
                    </div>
                    <USwitch v-model="privacy.hideDob" />
                </div>

                <div class="flex items-center justify-between border-b border-gray-400 pb-3">
                    <div>
                        <div class="font-medium">Sembunyikan Kota</div>
                        <div class="text-sm text-gray-500">Sembunyikan/tampilkan kota kamu pada halaman profile</div>
                    </div>
                    <USwitch v-model="privacy.hideDob" />
                </div>
            </div>
        </div>

        <div class="pt-4">
            <UButton variant="solid" block class="w-full" size="xl"> Simpan </UButton>
        </div>
    </div>
</template>