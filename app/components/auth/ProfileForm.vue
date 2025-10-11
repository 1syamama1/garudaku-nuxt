<script setup lang="ts">
import type { StepperItem } from "@nuxt/ui";
import { CalendarDate, DateFormatter, getLocalTimeZone } from "@internationalized/date";

const df = new DateFormatter("en-US", {
	dateStyle: "medium",
});

const toast = useToast();
const stepper = useTemplateRef("stepper");
const items = [
	{
		slot: "basic-info",
		title: "Basic Information",
		icon: "i-lucide-user",
	},
	{
		slot: "detail-info",
		title: "Detail Information",
		icon: "i-lucide-info",
	},
	{
		slot: "verification",
		title: "Verification",
		icon: "i-lucide-check-circle",
	},
] satisfies StepperItem[];

const phoneCodeList = [
	{
		name: "+62",
		code: "+62",
		description: "Indonesia",
	},
];

const maxLength = 20;
const isPasswordRevealed = ref(false);
const isEmailExists = ref(false);
const isUsernameAvailable = ref<boolean | null>(null);
const selectedDate = shallowRef(new CalendarDate(2000, 1, 1));

const authStore = useAuthStore();
const { isMobile } = useDevice();
const { form, fetchProvinces, fetchCities } = useRegisterForm();

const selectedProvince = ref<{ id: string; name: string }>();
const provinces = ref<{ id: string; name: string }[]>([]);
const selectedCity = ref<{ id: string; provinceId: string; name: string }>();
const cities = ref<{ id: string; provinceId: string; name: string }[]>([]);

watch(selectedDate, () => {
	form.value.birthdate = `${selectedDate.value.year}-${selectedDate.value.month}-${selectedDate.value.day}`;
});

watch(selectedProvince, newValue => {
	if (newValue) {
		form.value.province = newValue.name;
	}
});

watch(selectedCity, newValue => {
	if (newValue) {
		form.value.city = newValue.name;
	}
});

onMounted(async () => {
	form.value.birthdate = `${selectedDate.value.year}-${selectedDate.value.month}-${selectedDate.value.day}`;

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

const fileUploadRef = ref<HTMLInputElement | null>(null);

const handleFileUpload = () => {
	if (fileUploadRef.value) {
		fileUploadRef.value.click();
	}
};

const handleFileChange = (event: Event) => {
	const input = event.target as HTMLInputElement;
	if (input.files) {
		const imageFile = input.files[0] as File;

		let reader = new FileReader();
		reader.readAsDataURL(imageFile);
		reader.onload = event => {
			form.value.avatar = event.target?.result as string;
		};
	}
};

const handleProvinceChanged = async (event: Event) => {
	if (selectedProvince.value) {
		const citiesResponse = await fetchCities(selectedProvince.value.id);
		if (citiesResponse.success) {
			cities.value = citiesResponse.data;
			selectedCity.value = cities.value[0];
		}
	}
};

const handleSubmit = async () => {
	try {
		console.log("Submitting form...");

		await authStore.register({
			username: form.value.username,
			password: form.value.password,
			passwordConfirmation: form.value.passwordConfirmation,
			fullname: form.value.fullname,
			email: form.value.email,
			phone: `${form.value.phoneCode}${form.value.phoneNumber}`,
			birthdate: `${selectedDate.value.year}-${selectedDate.value.month}-${selectedDate.value.day}`,
			gender: form.value.gender.toLowerCase(),
			province: form.value.province,
			city: form.value.city,
			isMobile: isMobile,
		});

		toast.add({
			title: "Success",
			description: "Account successfully registered!",
			color: "success",
			icon: "i-lucide-circle-check",
		});

		await new Promise(resolve => setTimeout(resolve, 3000));

		reloadNuxtApp({ force: true, path: "/", persistState: true });
	} catch (error: any) {
		toast.add({
			title: "Failed",
			description: error.data.message || "Unknown error",
			color: "error",
			icon: "i-lucide-circle-x",
		});
	}
};
</script>

<template>
	<UStepper ref="stepper" :items="items" disabled class="w-full h-screen justify-between py-4" :ui="{ content: 'relative' }">
		<template #basic-info>
			<UForm :state="form" class="size-full flex flex-col gap-4 px-4">
				<div class="w-full flex flex-col items-center justify-center gap-2">
					<!-- Title -->
					<div class="text-[22px] text-primary font-bold">Lengkapi Informasi Dasar Kamu</div>

					<!-- Separator Line -->
					<div class="w-[70px] h-[3px] bg-primary"></div>

					<!-- Description -->
					<div class="text-[14px] text-center font-normal">
						Lengkapi profil kamu untuk dapat mengakses semua fitur dan memudahkan kami untuk mengatur halaman depan kamu agar
						lebih sesuai.
					</div>

					<!-- Upload Avatar -->
					<div
						class="relative size-[140px] flex flex-col items-center justify-center gap-2 bg-[#f5f5f5] border border-[#e8e8e8] rounded-full"
					>
						<template v-if="form.avatar">
							<NuxtImg :src="form.avatar" alt="Avatar" class="w-full h-full object-cover rounded-full" />

							<UTooltip text="Remove">
								<UButton
									@click="form.avatar = ''"
									type="button"
									variant="solid"
									color="primary"
									size="xl"
									icon="i-lucide-x"
									class="absolute bottom-0 right-0 rounded-full"
								/>
							</UTooltip>
						</template>
						<template v-else>
							<input ref="fileUploadRef" @change="handleFileChange" id="fileUpload" type="file" accept="image/*" hidden />
							<UIcon name="i-lucide-user" size="90" class="text-dimmed" />

							<UTooltip text="Upload">
								<UButton
									@click="handleFileUpload"
									type="button"
									variant="solid"
									color="primary"
									size="xl"
									icon="i-lucide-camera"
									class="absolute bottom-0 right-0 rounded-full"
								/>
							</UTooltip>
						</template>
					</div>

					<div class="text-[10px]">Ukuran Foto Max. 2MB</div>

					<div class="w-full flex items-center justify-center gap-4 bg-[#f1f1f1] rounded-lg p-4">
						<LazyNuxtImg
							src="data:image/webp;base64,UklGRoIBAABXRUJQVlA4WAoAAAAQAAAAEQAAEQAAQUxQSGYAAAABf0AgCJligSaIiIj1t84BjmrbVpsbpmFmDApioBpSR5XSSKiDSCgJYaZbeM9DRP8nAABiyDMm0pUToSU31l9PMvo7kuz+XiTnAMb8d4G1UAB3YYqWstUr0UnpnspA/aEMa2WERgZWUDgg9gAAALAFAJ0BKhIAEgA+bTKVR6QioiEoCACADYlsAQYBNmRohWIAXZmOUgN9iJm/+VWsZGjfBuA0IAD90Pjyo7dpmitrn7Vd20jykmjnkN4Xi/kwx9aGDzQZ+IOJXU+m3aII8B1q+uU79pnHoXX00a8KW/nyn/WVmL5l1/L+OQrdqfK/vlF0ENj6fLFZH8ya48iqYf9w3CkMT2zjy0DmSgetDaH49/ejEjJV/BUeU1BN++/YX/NEN//yT//vzqzX5mDBMgJqg2N/9cQ7ujs6tj1h/QjpdAgjwMTBQC5H+B8+/HtseBnE0xWnrp5h3/JzVYnBgrVSxgAAAA=="
							class="size-8 shrink-0"
						/>
						<div class="text-[12px]">
							Untuk mendukung kompetisi esports yang bersih di mohon untuk tidak menggunakan foto yang mengandung SARA, tidak
							senonoh dan politik.
						</div>
					</div>
				</div>

				<UFormField label="Full Name" name="name" required size="lg">
					<UInput
						v-model="form.fullname"
						icon="i-lucide-user"
						type="text"
						class="w-full"
						placeholder="Enter your name"
						:maxlength="maxLength"
						aria-describedby="character-count"
						:ui="{ trailing: 'pointer-events-none' }"
					>
						<template #trailing>
							<div id="character-count" class="text-xs text-muted tabular-nums" aria-live="polite" role="status">
								{{ form.fullname?.length }}/{{ maxLength }}
							</div>
						</template>
					</UInput>
				</UFormField>
				<UFormField label="Username/Nickname" name="username" required size="lg">
					<UInput
						v-model="form.username"
						icon="i-lucide-user"
						type="text"
						class="w-full"
						placeholder="Enter your username"
						:maxlength="maxLength"
						aria-describedby="character-count"
						:ui="{ trailing: 'pointer-events-none' }"
					>
						<template #trailing>
							<div id="character-count" class="text-xs text-muted tabular-nums" aria-live="polite" role="status">
								{{ form.username?.length }}/{{ maxLength }}
							</div>
						</template>
					</UInput>

					<template #help v-if="isUsernameAvailable">
						<div v-if="isUsernameAvailable" class="text-[12px] text-success-500">Username available</div>
						<div v-else class="text-[12px] text-error-500">Username already taken</div>
					</template>
				</UFormField>
				<UFormField label="Email" name="email" required size="lg">
					<UInput v-model="form.email" icon="i-lucide-mail" type="email" class="w-full" placeholder="Enter your email" />
				</UFormField>
				<UFormField label="Password" name="password" required size="lg">
					<UInput
						v-model="form.password"
						icon="i-lucide-lock"
						class="w-full"
						placeholder="Enter your password"
						:type="isPasswordRevealed ? 'text' : 'password'"
						:ui="{ trailing: 'pe-1' }"
					>
						<template #trailing>
							<UButton
								color="neutral"
								variant="link"
								size="sm"
								:icon="isPasswordRevealed ? 'i-lucide-eye-off' : 'i-lucide-eye'"
								:aria-label="isPasswordRevealed ? 'Hide password' : 'Show password'"
								:aria-pressed="isPasswordRevealed"
								aria-controls="password"
								@click="isPasswordRevealed = !isPasswordRevealed"
							/>
						</template>
					</UInput>
				</UFormField>
				<UFormField label="Confirm Password" name="password_confirmation" required size="lg">
					<UInput
						v-model="form.passwordConfirmation"
						icon="i-lucide-lock"
						class="w-full"
						placeholder="Confirm your password"
						:type="isPasswordRevealed ? 'text' : 'password'"
						:ui="{ trailing: 'pe-1' }"
					>
						<template #trailing>
							<UButton
								color="neutral"
								variant="link"
								size="sm"
								:icon="isPasswordRevealed ? 'i-lucide-eye-off' : 'i-lucide-eye'"
								:aria-label="isPasswordRevealed ? 'Hide password' : 'Show password'"
								:aria-pressed="isPasswordRevealed"
								aria-controls="passwordConfirmation"
								@click="isPasswordRevealed = !isPasswordRevealed"
							/>
						</template>
					</UInput>
				</UFormField>
			</UForm>

			<div class="w-full flex items-center justify-center gap-2 absolute bottom-0 px-2">
				<UButton
					v-if="stepper?.hasPrev"
					@click="stepper?.prev()"
					loading-auto
					label="Back"
					type="button"
					variant="outline"
					block
					size="xl"
				/>
				<UButton
					v-if="stepper?.hasNext"
					@click="stepper?.next()"
					loading-auto
					label="Continue"
					type="button"
					variant="solid"
					block
					size="xl"
				/>
			</div>
		</template>

		<template #detail-info>
			<UForm :state="form" class="size-full flex flex-col gap-4 px-4">
				<div class="w-full flex flex-col items-center justify-center gap-2">
					<!-- Title -->
					<div class="text-[22px] text-primary font-bold">Lengkapi Informasi Detail Kamu</div>

					<!-- Separator Line -->
					<div class="w-[70px] h-[3px] bg-primary"></div>
				</div>

				<UFormField label="Phone Number" name="phone_number" required size="lg">
					<UFieldGroup class="w-full">
						<USelectMenu
							v-model="form.phoneCode"
							:items="phoneCodeList"
							label-key="name"
							value-key="code"
							placeholder="Select Phone Code"
							class="w-20 min-w-fit"
							:ui="{ content: 'min-w-fit' }"
						>
							<template #item-label="{ item }">
								{{ item.name }}

								<span class="text-muted">
									{{ item.description }}
								</span>
							</template>
						</USelectMenu>

						<UInput
							v-model="form.phoneNumber"
							type="tel"
							class="w-full"
							placeholder="Enter your phone number"
							:ui="{ base: 'pr-14.5' }"
						>
						</UInput>
					</UFieldGroup>
				</UFormField>

				<UFormField label="Email" name="email" required size="lg">
					<UInput
						v-model="form.email"
						icon="i-lucide-mail"
						type="email"
						class="w-full"
						placeholder="Enter your email"
						:ui="{ trailing: 'pe-1' }"
					>
						<template #trailing>
							<UButton
								variant="link"
								size="sm"
								:color="isEmailExists ? 'error' : 'success'"
								:icon="isEmailExists ? 'i-lucide-circle-x' : 'i-lucide-circle-check'"
								:aria-label="isEmailExists ? 'Hide password' : 'Show password'"
							/>
						</template>
					</UInput>
				</UFormField>

				<div class="w-full flex items-center justify-center gap-2">
					<UFormField label="Date of Birth" name="birthdate" required size="lg" class="flex-1">
						<UPopover class="w-full">
							<UButton color="neutral" variant="subtle" icon="i-lucide-calendar" size="lg">
								{{ selectedDate ? df.format(selectedDate.toDate(getLocalTimeZone())) : "Select a date" }}
							</UButton>

							<template #content>
								<UCalendar v-model="selectedDate" class="p-2" />
							</template>
						</UPopover>
					</UFormField>

					<UFormField label="Gender" name="gender" required size="lg" class="flex-1">
						<USelectMenu
							v-model="form.gender"
							:items="['Male', 'Female']"
							icon="i-lucide-user"
							placeholder="Select Gender"
							class="w-full"
						/>
					</UFormField>
				</div>

				<UFormField label="Province" name="province" required size="lg">
					<USelectMenu
						v-model="selectedProvince"
						:items="provinces"
						label-key="name"
						icon="i-lucide-map-pin"
						placeholder="Select Province"
						class="w-full"
						@change="handleProvinceChanged"
					/>
				</UFormField>

				<UFormField label="City" name="city" required size="lg">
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
			</UForm>

			<div class="w-full flex items-center justify-center gap-2 absolute bottom-0 px-2">
				<UButton
					v-if="stepper?.hasPrev"
					@click="stepper?.prev()"
					loading-auto
					label="Back"
					type="button"
					variant="outline"
					block
					size="xl"
				/>
				<UButton
					v-if="stepper?.hasNext"
					@click="stepper?.next()"
					loading-auto
					label="Continue"
					type="button"
					variant="solid"
					block
					size="xl"
				/>
			</div>
		</template>

		<template #verification>
			<div class="relative size-full flex flex-col items-center justify-center px-2">
				<div class="w-[80%] flex flex-col items-center justify-center gap-2">
					<LazyNuxtImg src="https://assets.garudaku.com/platform/img/verification.da8aad3.svg" class="w-[50%]" />

					<div class="text-[28px] text-center text-neutral font-bold">Verifikasi Nomor Kamu Sekarang</div>
					<div class="text-[16px] text-center text-muted font-normal text-balance">
						Akun kamu belum terbuat, kamu harus memverifikasi akun kamu sebelum menggunakan Garudaku
					</div>
				</div>

				<div class="w-full flex items-center justify-center gap-2 absolute bottom-0 px-2">
					<UButton
						v-if="stepper?.hasPrev"
						@click="stepper?.prev()"
						loading-auto
						label="Back"
						type="button"
						variant="outline"
						block
						size="xl"
					/>
					<UButton @click="handleSubmit" loading-auto label="Continue" type="button" variant="solid" block size="xl" />
				</div>
			</div>
		</template>
	</UStepper>
</template>
