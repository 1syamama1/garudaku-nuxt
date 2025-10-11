<script setup lang="ts">
import { CalendarDate, DateFormatter, getLocalTimeZone } from "@internationalized/date";

const df = new DateFormatter("en-US", {
	dateStyle: "medium",
});

const dayjs = useDayjs();

definePageMeta({
	layout: "clean",
});

const toast = useToast();

const userStore = useUserStore();
const { updateProfile } = useUsers();
const { fetchProvinces, fetchCities } = useRegisterForm();

const form = reactive({
	fullname: userStore.fullname,
	email: userStore.email,
	telephone: userStore.phoneNumber,
	birthdate: userStore.birthdate,
	gender: userStore.gender || "Male",
	province: userStore.province,
	city: userStore.city,
});

const privacy = reactive({
	hideAge: true,
	hideDob: false,
	hideProvince: false,
	hideCity: true,
});

const selectedDate = shallowRef(new CalendarDate(2000, 1, 1));
const selectedProvince = shallowRef<{ id: string; name: string }>();
const provinces = shallowRef<Array<{ id: string; name: string }>>([]);
const selectedCity = shallowRef<{ id: string; provinceId: string; name: string }>();
const cities = shallowRef<Array<{ id: string; provinceId: string; name: string }>>([]);

watch(selectedProvince, async newValue => {
	if (newValue) {
		form.province = newValue.name;
		const citiesResponse = await fetchCities(newValue.id);
		if (citiesResponse.success) {
			cities.value = citiesResponse.data;
			selectedCity.value = cities.value[0];
		}
	}
});

watch(selectedCity, newValue => {
	if (newValue) {
		form.city = newValue.name;
	}
});

// Tambahkan watch untuk selectedDate
watch(selectedDate, newValue => {
	if (newValue) {
		// Convert CalendarDate to JavaScript Date, then format
		const jsDate = newValue.toDate(getLocalTimeZone());
		form.birthdate = dayjs(jsDate).format("YYYY-MM-DD");
		console.log("Selected date:", form.birthdate);
	}
});

onMounted(async () => {
	const provincesResponse = await fetchProvinces();
	if (provincesResponse.success) {
		provinces.value = provincesResponse.data;

		if (provinces.value[0]) {
			const citiesResponse = await fetchCities(provinces.value[0].id);
			if (citiesResponse.success) {
				cities.value = citiesResponse.data;
			}
		}
	}

	const currentBirthdate = dayjs(form.birthdate);
	selectedDate.value = new CalendarDate(currentBirthdate.year(), currentBirthdate.month(), currentBirthdate.date());
	selectedProvince.value = provinces.value.find(province => province.name === form.province);
	selectedCity.value = cities.value.find(city => city.name === form.city);
});

const handleUpdateProfile = async () => {
	try {
		console.log("Submitting form...");

		const result = await updateProfile({
			fullname: form.fullname || "",
			birth_date: dayjs(form.birthdate).format("YYYY-MM-DD") || "",
			gender: form.gender.toLowerCase(),
			telephone: "08123456789", // Default value atau ambil dari form jika ada
			city: form.city || "",
			province: form.province || "",
			address: "Default Address", // Default value atau ambil dari form jika ada
			enable_notification: 1,
		});

		if (result.success) {
			await userStore.fetchUser();
			toast.add({
				title: "Success",
				description: "Profile successfully updated!",
				color: "success",
				icon: "i-lucide-circle-check",
			});

			await new Promise(resolve => setTimeout(resolve, 3000));
			reloadNuxtApp({ force: true, path: "/profile", persistState: true });
		} else {
			toast.add({
				title: "Failed",
				description: result.message || "Unknown error",
				color: "error",
				icon: "i-lucide-circle-x",
			});
		}
	} catch (error: any) {
		console.log("Error updating profile:", error);

		toast.add({
			title: "Failed",
			description: error.message || "Network error occurred",
			color: "error",
			icon: "i-lucide-circle-x",
		});
	}
};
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
				<UFormField label="Date of Birth" name="birthdate" required size="xl" class="flex-1">
					<UPopover class="w-full">
						<UButton color="neutral" variant="subtle" icon="i-lucide-calendar" size="xl" class="font-normal">
							{{ selectedDate ? df.format(selectedDate.toDate(getLocalTimeZone())) : "Select a date" }}
						</UButton>

						<template #content>
							<UCalendar v-model="selectedDate" class="p-2" />
						</template>
					</UPopover>
				</UFormField>

				<UFormField label="Gender" name="gender" required size="xl" class="flex-1">
					<USelectMenu
						v-model="form.gender"
						:items="['Male', 'Female']"
						icon="i-lucide-user"
						placeholder="Select Gender"
						class="w-full capitalize"
					/>
				</UFormField>
			</div>

			<UFormField label="Provinsi" name="province" required size="xl">
				<USelectMenu
					v-model="selectedProvince"
					:items="provinces"
					label-key="name"
					icon="i-lucide-map-pin"
					placeholder="Select Province"
					class="w-full"
				/>
			</UFormField>

			<UFormField label="Kota" name="city" required size="xl">
				<USelectMenu
					v-model="selectedCity"
					:items="cities"
					:disabled="!selectedProvince"
					label-key="name"
					icon="i-lucide-map-pin"
					placeholder="Select City"
					class="w-full"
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
			<UButton @click="handleUpdateProfile" variant="solid" block class="w-full" size="xl"> Simpan </UButton>
		</div>
	</div>
</template>
