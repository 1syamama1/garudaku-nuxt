<script setup lang="ts">
definePageMeta({
	layout: "clean",
});

const userPhoneNumber = ref("+6281234567890");

const handleSendOTP = async () => {
	console.log("Sending OTP...");

	await new Promise(resolve => setTimeout(resolve, 2000));

	return;
};
</script>

<template>
	<div class="relative w-full h-screen flex flex-col items-center justify-between py-6">
		<div class="w-full h-full flex flex-col items-start justify-start gap-8 px-4">
			<!-- Back Button -->
			<NuxtLink to="/auth/profile" class="flex items-center justify-center gap-1">
				<UIcon name="i-lucide-arrow-left" class="text-[16px] text-primary" />
				<div class="text-[14px] font-normal text-primary">Kembali</div>
			</NuxtLink>

			<div class="w-full flex flex-col items-center justify-center gap-2">
				<!-- Title -->
				<div class="text-[22px] text-primary font-bold">Pilih Metode Verifikasi</div>

				<!-- Separator Line -->
				<div class="w-[70px] h-[3px] bg-primary"></div>

				<!-- Description -->
				<div class="text-[14px] text-center font-normal">Pilih salah satu metode verifikasi akun yang tersedia.</div>
			</div>

			<UButton
				@click="handleSendOTP"
				loading-auto
				variant="ghost"
				color="neutral"
				type="button"
				class="w-full flex items-center justify-start gap-4 px-6 py-6 bg-[#f2f2f2] rounded-lg"
			>
				<NuxtImg
					src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAiIGhlaWdodD0iMzAiIHZpZXdCb3g9IjAgMCAzMCAzMCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTI3IDBIM0MxLjM1IDAgMC4wMTUgMS4zNSAwLjAxNSAzTDAgMzBMNiAyNEgyN0MyOC42NSAyNCAzMCAyMi42NSAzMCAyMVYzQzMwIDEuMzUgMjguNjUgMCAyNyAwWk0xMC41IDEzLjVINy41VjEwLjVIMTAuNVYxMy41Wk0xNi41IDEzLjVIMTMuNVYxMC41SDE2LjVWMTMuNVpNMjIuNSAxMy41SDE5LjVWMTAuNUgyMi41VjEzLjVaIiBmaWxsPSIjRkY5OTAwIi8+Cjwvc3ZnPgo="
					class="size-[30px]"
				/>
				<div class="text-[14px] font-normal text-left">
					Kirim verifikasi SMS ke nomor: <br />
					<span class="font-bold">{{ userPhoneNumber }}</span>
				</div>
			</UButton>
		</div>

		<div class="w-full text-[14px] text-center font-normal">
			Nomor tidak aktif? <NuxtLink to="/auth/profile" class="font-bold underline text-primary">Ubah nomor telepon</NuxtLink>
		</div>
	</div>
</template>
