<script setup lang="ts">
definePageMeta({
	layout: "clean",
	middleware: ["guest"],
});

useHead({
	title: "Lupa Kata Sandi | Garudaku",
});

const toast = useToast();

const form = reactive({
	phoneCode: "+62",
	phoneNumber: "",
});

const phoneCodeList = [
	{
		name: "+62",
		avatar: {
			src: "https://github.com/benjamincanac.png",
			alt: "benjamincanac",
		},
		code: "+62",
		description: "Indonesia",
	},
	{
		name: "+1",
		avatar: {
			src: "https://github.com/benjamincanac.png",
			alt: "benjamincanac",
		},
		code: "+1",
		description: "United States",
	},
	{
		name: "+44",
		avatar: {
			src: "https://github.com/benjamincanac.png",
			alt: "benjamincanac",
		},
		code: "+44",
		description: "United Kingdom",
	},
];

const handleForgotPassword = async () => {
	await new Promise(resolve => setTimeout(resolve, 2000));

	toast.add({
		title: "Berhasil",
		description: "Kode OTP telah dikirim ke nomor telepon Anda.",
		icon: "i-lucide-check",
		color: "success",
	});
};
</script>

<template>
	<div class="relative w-full h-screen flex flex-col items-center justify-between py-6">
		<div class="w-full h-full flex flex-col items-center justify-start gap-8 px-4">
			<!-- Back Button -->
			<ULink to="/auth" class="w-full flex items-center justify-start gap-1">
				<UIcon name="i-lucide-arrow-left" class="text-[16px] text-primary" />
				<div class="text-[14px] font-normal text-primary">Kembali</div>
			</ULink>

			<div class="w-full flex flex-col items-center justify-center gap-2">
				<!-- Title -->
				<div class="text-[22px] text-neutral font-bold">Lupa kata sandi</div>

				<!-- Separator Line -->
				<div class="w-[70px] h-[3px] bg-black"></div>
			</div>

			<UForm :state="form" @submit.prevent="handleForgotPassword" class="size-full flex flex-col gap-4 px-4">
				<UFormField label="Masukkan nomor whatsapp kamu" name="phone_number" required size="lg">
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

				<div class="text-[14px] text-balance text-center">
					Kami akan mengirimkan kode OTP ke nomor WhatsApp kamu.<br />Pastikan nomor kamu telah terdaftar di WhatsApp.
				</div>

				<UButton loading-auto label="Kirim Kode OTP" type="submit" variant="solid" block size="xl" />
			</UForm>
		</div>
	</div>
</template>
