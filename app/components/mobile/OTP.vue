<script setup lang="ts">
const authStore = useAuthStore();

const toast = useToast();
const { userAgent, userPlatform } = useScreen();

const { form } = useRegisterForm();

if (!form.value.email) {
	await navigateTo("/auth");
}

const otpModel = reactive({
	email: form.value.email,
	code: [],
	status: "idle",
	attempts: 0,
	maxAttempts: 3,
	timer: 30,
});

const otpCode = computed(() => otpModel.code.filter(Number));

const handleRequestOTP = async () => {
	console.log("Sending OTP...");

	await new Promise(resolve => setTimeout(resolve, 2000));

	toast.add({
		title: "Success",
		description: "OTP Berhasil dikirim",
		color: "success",
		icon: "i-lucide-circle-check",
	});

	otpModel.status = "waiting";
	otpModel.timer = 30;
	otpModel.code = [];
	otpModel.attempts++;
};

const handleResendOTP = async () => {
	console.log("Resending OTP...");

	await new Promise(resolve => setTimeout(resolve, 2000));

	toast.add({
		title: "Success",
		description: "OTP Berhasil dikirim",
		color: "success",
		icon: "i-lucide-circle-check",
	});

	otpModel.status = "waiting";
	otpModel.timer = 30;
	otpModel.code = [];
	otpModel.attempts++;
};

const handleSubmitOTP = async () => {
	console.log("Submitting OTP...");

	await new Promise(resolve => setTimeout(resolve, 2000));

	// toast.add({
	// 	title: "Failed",
	// 	description: "OTP tidak valid",
	// 	color: "error",
	// 	icon: "i-lucide-circle-x",
	// });

	toast.add({
		title: "Success",
		description: "Account successfully verified!",
		color: "success",
		icon: "i-lucide-circle-check",
	});

	otpModel.code = [];
	otpModel.attempts++;

	await authStore.login({
		username: form.value.username,
		password: form.value.password,
		platform: userPlatform.value,
		userAgent: userAgent,
	});

	reloadNuxtApp({ force: true, path: "/", persistState: true });
};
</script>

<template>
	<template v-if="otpModel.status === 'idle'">
		<div class="relative w-full h-screen flex flex-col items-center justify-between py-6">
			<div class="w-full h-full flex flex-col items-center justify-start gap-8 px-4">
				<!-- Back Button -->
				<ULink to="/auth/register" class="w-full flex items-center justify-start gap-1">
					<UIcon name="i-lucide-arrow-left" class="text-base text-primary" />
					<div class="text-sm font-normal text-primary">Kembali</div>
				</ULink>

				<div class="w-full flex flex-col items-center justify-center gap-2">
					<!-- Title -->
					<div class="text-xl text-primary font-bold">Pilih Metode Verifikasi</div>

					<!-- Separator Line -->
					<div class="w-16 h-1 bg-primary"></div>

					<!-- Description -->
					<div class="text-sm text-center font-normal">Pilih salah satu metode verifikasi akun yang tersedia.</div>
				</div>

				<UButton
					@click="handleRequestOTP"
					loading-auto
					variant="ghost"
					color="neutral"
					type="button"
					class="w-full flex items-center justify-start gap-4 px-6 py-6 bg-[#f2f2f2] rounded-lg"
				>
					<NuxtImg
						src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAiIGhlaWdodD0iMzAiIHZpZXdCb3g9IjAgMCAzMCAzMCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTI3IDBIM0MxLjM1IDAgMC4wMTUgMS4zNSAwLjAxNSAzTDAgMzBMNiAyNEgyN0MyOC42NSAyNCAzMCAyMi42NSAzMCAyMVYzQzMwIDEuMzUgMjguNjUgMCAyNyAwWk0xMC41IDEzLjVINy41VjEwLjVIMTAuNVYxMy41Wk0xNi41IDEzLjVIMTMuNVYxMC41SDE2LjVWMTMuNVpNMjIuNSAxMy41SDE5LjVWMTAuNUgyMi41VjEzLjVaIiBmaWxsPSIjRkY5OTAwIi8+Cjwvc3ZnPgo="
						class="size-8"
					/>
					<div class="text-sm font-normal text-left">
						Kirim verifikasi SMS ke email: <br />
						<span class="font-bold">{{ otpModel.email }}</span>
					</div>
				</UButton>
			</div>

			<div class="text-sm text-center font-normal">
				Email tidak aktif? <ULink to="/auth/register" class="font-bold underline text-primary">Ubah email</ULink>
			</div>
		</div>
	</template>
	<template v-else>
		<div class="relative w-full h-screen flex flex-col items-center justify-between py-6">
			<div class="w-full h-full flex flex-col items-center justify-start gap-8 px-4">
				<!-- Back Button -->
				<ULink to="/auth/register" class="w-full flex items-center justify-start gap-1">
					<UIcon name="i-lucide-arrow-left" class="text-base text-primary" />
					<div class="text-sm font-normal text-primary">Kembali</div>
				</ULink>

				<div class="w-full flex flex-col items-center justify-center gap-2">
					<!-- Title -->
					<div class="text-xl text-primary font-bold">Masukan Kode Verifikasi</div>

					<!-- Separator Line -->
					<div class="w-16 h-1 bg-primary"></div>

					<!-- Description -->
					<div class="text-sm text-center font-normal">Kode verifikasi OTP telah dikirim melalui email ke:</div>
				</div>

				<div class="text-2xl text-neutral text-center font-bold">{{ otpModel.email }}</div>

				<UPinInput v-model="otpModel.code" type="number" otp length="6" size="xl" />

				<Countdown v-if="otpModel.timer > 0" :time="otpModel.timer * 1000" @end="otpModel.timer = 0" v-slot="{ totalSeconds }">
					<div class="text-sm text-center font-normal">Kamu bisa kirim ulang kode OTP dalam {{ totalSeconds }} detik.</div>
				</Countdown>

				<div v-else class="text-sm text-center font-normal">
					Belum menerima kode OTP ?
					<span @click="handleResendOTP" class="font-bold underline text-primary cursor-pointer">Kirim ulang kode OTP</span>
				</div>
			</div>

			<div class="w-full flex items-center justify-center gap-2 px-2">
				<UButton
					@click="handleSubmitOTP"
					:disabled="otpCode.length < 6"
					loading-auto
					label="Kirim"
					type="button"
					variant="solid"
					block
					size="xl"
				/>
				<UButton
					to="/"
					loading-auto
					label="Skip"
					type="button"
					variant="outline"
					block
					size="xl"
				/>
			</div>
		</div>
	</template>
</template>
