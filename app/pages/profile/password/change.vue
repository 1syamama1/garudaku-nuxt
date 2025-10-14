<script setup lang="ts">
definePageMeta({
	layout: "clean",
});

useHead({
	title: "Change Password | Orado",
});

const userStore = useUserStore();
const toast = useToast();

const form = reactive({
	oldPassword: "",
	newPassword: "",
	confirmPassword: "",
});

const handleChangePassword = async () => {
	console.log("Change password form:", form);

	// Validasi form
	if (!form.oldPassword || !form.newPassword || !form.confirmPassword) {
		toast.add({
			title: "Failed",
			description: "Semua field harus diisi",
			color: "error",
			icon: "i-lucide-circle-x",
		});
		return;
	}

	if (form.newPassword !== form.confirmPassword) {
		toast.add({
			title: "Failed",
			description: "Password baru dan konfirmasi password tidak sama",
			color: "error",
			icon: "i-lucide-circle-x",
		});
		return;
	}

	if (form.newPassword.length < 6) {
		toast.add({
			title: "Failed",
			description: "Password baru minimal 6 karakter",
			color: "error",
			icon: "i-lucide-circle-x",
		});
		return;
	}

	try {
		console.log("Submitting password change...");

		const result = await userStore.changePassword({
			old_password: form.oldPassword,
			new_password: form.newPassword,
			confirm_password: form.confirmPassword,
		});

		if (result.success) {
			toast.add({
				title: "Success",
				description: "Password berhasil diubah!",
				color: "success",
				icon: "i-lucide-circle-check",
			});

			// Reset form
			form.oldPassword = "";
			form.newPassword = "";
			form.confirmPassword = "";

			// Redirect setelah 2 detik
			await new Promise(resolve => setTimeout(resolve, 2000));
			await navigateTo("/profile");
		} else {
			toast.add({
				title: "Failed",
				description: result.message || "Gagal mengubah password",
				color: "error",
				icon: "i-lucide-circle-x",
			});
		}
	} catch (error: any) {
		console.log("Error changing password:", error);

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
	<div class="bg-white min-h-screen flex flex-col w-full">
		<header class="bg-red-600 text-white py-4 text-center font-semibold text-lg relative">
			<ULink to="/profile/edit" class="absolute left-4 top-4">
				<Icon name="i-lucide-arrow-big-left" class="w-5 h-5 text-white" />
			</ULink>
			Ganti Password
		</header>

		<div class="px-3 py-2 space-y-5 flex-1">
			<UFormField label="Kata Sandi" name="oldPassword" class="w-full">
				<UInput
					v-model="form.oldPassword"
					type="password"
					icon="i-heroicons-lock-closed"
					placeholder="Ketik kata sandi lama kamu"
					size="xl"
					class="w-full"
				/>
			</UFormField>

			<UFormField label="Kata Sandi Baru" name="oldPassword" class="w-full">
				<UInput
					v-model="form.newPassword"
					type="password"
					icon="i-heroicons-lock-closed"
					placeholder="Ketik kata sandi baru kamu"
					size="xl"
					class="w-full"
				/>
			</UFormField>

			<UFormField label="Konfirmasi Kata Sandi Baru" name="oldPassword" class="w-full">
				<UInput
					v-model="form.confirmPassword"
					type="password"
					icon="i-heroicons-lock-closed"
					placeholder="Ketik ulang kata sandi baru"
					size="xl"
					class="w-full"
				/>
			</UFormField>
		</div>

		<div class="p-4 bg-gray-100">
			<UButton @click="handleChangePassword" variant="solid" block class="w-full" size="xl"> Simpan </UButton>
		</div>
	</div>
</template>
