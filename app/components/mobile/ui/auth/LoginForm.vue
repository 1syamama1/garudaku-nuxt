<script setup lang="ts">
const authStore = useAuthStore();

const toast = useToast();
const { userAgent, userPlatform } = useScreen();

const authModel = reactive({
	username: "",
	password: "",
});

const isPasswordRevealed = ref(false);

const isDisabled = computed(() => {
	return !authModel.username || !authModel.password;
});

const handleLogin = async () => {
	try {
		await authStore.login({
			username: authModel.username,
			password: authModel.password,
			platform: userPlatform.value,
			userAgent: userAgent,
		});

		toast.add({
			title: "Success",
			description: "You have successfully logged in",
			color: "success",
			icon: "i-lucide-circle-check",
		});

		await new Promise(resolve => setTimeout(resolve, 1000));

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
	<UForm :state="authModel" @submit.prevent="handleLogin" class="flex flex-col gap-4 px-4">
		<UFormField label="Username" name="username" required size="lg">
			<UInput v-model="authModel.username" icon="i-lucide-user" type="text" class="w-full" placeholder="Enter your username" />
		</UFormField>
		<UFormField label="Password" name="password" required size="lg">
			<UInput
				v-model="authModel.password"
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

		<UButton
			label="Forgot password?"
			type="button"
			variant="link"
			to="/auth/forgot-password"
			color="neutral"
			class="self-end hover:underline"
		/>

		<UButton :disabled="isDisabled" loading-auto label="Login" type="submit" variant="solid" block size="xl" class="self-end" />
	</UForm>
</template>
