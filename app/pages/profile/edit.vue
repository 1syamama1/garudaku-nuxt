<script setup lang="ts">
definePageMeta({
	layout: "clean",
});

const userStore = useUserStore();
const { fetchProvinces, fetchCities } = useRegisterForm();

const form = reactive({
	fullname: userStore.fullname,
	email: userStore.email,
	dob: userStore.birthdate,
	gender: userStore.gender,
	province: userStore.province,
	city: userStore.city,
});

const privacy = reactive({
	hideAge: true,
	hideDob: false,
	hideProvince: false,
	hideCity: true,
});

const selectedProvince = ref<{ id: string; name: string }>();
const provinces = shallowRef<Array<{ id: string; name: string }>>([]);
const selectedCity = ref<{ id: string; provinceId: string; name: string }>();
const cities = shallowRef<Array<{ id: string; provinceId: string; name: string }>>([]);

watch(selectedProvince, async newValue => {
	if (newValue) {
		const citiesResponse = await fetchCities(newValue.id);
		if (citiesResponse.success) {
			cities.value = citiesResponse.data;
			selectedCity.value = cities.value[0];
		}
	}
});

watch(selectedCity, newValue => {
	if (newValue) {
		form.value.city = newValue.name;
	}
});

onMounted(async () => {
	const provincesResponse = await fetchProvinces();
	console.log(provincesResponse.success);
	console.log(provincesResponse.data);
	if (provincesResponse.success) {
		provinces.value = provincesResponse.data;

		if (provinces.value[0]) {
			const citiesResponse = await fetchCities(provinces.value[0].id);
			if (citiesResponse.success) {
				cities.value = citiesResponse.data;
			}
		}
	}
});
</script>
<template>
	<div class="w-full p-6 space-y-6">
		<div>
			<ULink to="/profile" class="absolute left-4 top-4">
				<Icon name="i-lucide-chevron-left" class="w-5 h-5 text-black" />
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
			<div class="mt-3 font-semibold text-gray-800">{{ userStore.username }}</div>
		</div>

		<div class="space-y-5">
			<UFormField label="Nama Lengkap" help="18/20 Karakter" name="fullname" class="w-full">
				<UInput v-model="form.fullname" icon="i-heroicons-pencil" class="w-full" size="xl" />
			</UFormField>

			<UFormField label="Email" name="email" class="w-full">
				<UInput v-model="form.email" icon="i-heroicons-pencil" type="email" class="w-full" size="xl" />
			</UFormField>

			<div class="grid grid-cols-2 gap-3">
				<UFormField label="Tanggal Lahir" name="dob" class="w-full">
					<UInput v-model="form.dob" type="date" icon="i-heroicons-calendar" class="w-full" size="xl" />
				</UFormField>

				<UFormField label="Jenis Kelamin" name="gender" class="w-full">
					<USelect v-model="form.gender" :options="['Laki-laki', 'Perempuan']" class="w-full" size="xl" />
				</UFormField>
			</div>

			<UFormField label="Provinsi" name="province" class="w-full">
				<USelectMenu
					v-model="selectedProvince"
					:items="provinces"
					label-key="name"
					icon="i-lucide-map-pin"
					placeholder="Select Province"
					class="w-full"
					size="xl"
				/>
			</UFormField>

			<UFormField label="Kota" name="city" class="w-full">
				<USelectMenu
					v-model="selectedCity"
					:items="cities"
					:disabled="!selectedProvince"
					label-key="name"
					icon="i-lucide-map-pin"
					placeholder="Select City"
					class="w-full"
					size="xl"
				/>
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
					<USwitch v-model="privacy.hideAge" />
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
