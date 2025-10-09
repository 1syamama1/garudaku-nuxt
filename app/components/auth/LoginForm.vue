<script setup lang="ts">
import { reactive } from "vue";

const authModel = reactive({
	username: "",
	password: "",
	revealPassword: false,
});

const isDisabled = computed(() => {
	return !authModel.username || !authModel.password;
});

const handleLogin = async () => {
	console.log("Login");

	await new Promise<void>(res => setTimeout(res, 1000));
	await navigateTo("/auth/profile");
};
</script>

<template>
	<UForm :state="authModel" class="flex flex-col gap-4 px-4">
		<UFormField label="Username" name="username" required size="lg">
			<UInput v-model="authModel.username" icon="i-lucide-user" type="text" class="w-full" placeholder="Enter your username" />
		</UFormField>
		<UFormField label="Password" name="password" required size="lg">
			<UInput
				v-model="authModel.password"
				icon="i-lucide-lock"
				class="w-full"
				placeholder="Enter your password"
				:type="authModel.revealPassword ? 'text' : 'password'"
				:ui="{ trailing: 'pe-1' }"
			>
				<template #trailing>
					<UButton
						color="neutral"
						variant="link"
						size="sm"
						:icon="authModel.revealPassword ? 'i-lucide-eye-off' : 'i-lucide-eye'"
						:aria-label="authModel.revealPassword ? 'Hide password' : 'Show password'"
						:aria-pressed="authModel.revealPassword"
						aria-controls="password"
						@click="authModel.revealPassword = !authModel.revealPassword"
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

		<UButton
			@click="handleLogin"
			:disabled="isDisabled"
			loading-auto
			label="Login"
			type="submit"
			variant="solid"
			block
			size="xl"
			class="self-end"
		/>
	</UForm>
</template>
