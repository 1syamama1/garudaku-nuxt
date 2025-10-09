<script setup lang="ts">
import { reactive } from "vue";

const authModel = reactive({
	username: "",
	email: "",
	password: "",
	confirmPassword: "",
	revealPassword: false,
	acceptTerms: false,
});

const isDisabled = computed(() => {
	return !authModel.username || !authModel.email || !authModel.password || !authModel.confirmPassword || !authModel.acceptTerms;
});

const handleRegister = async () => {
	console.log("Register");

	await new Promise<void>(res => setTimeout(res, 1000));
	await navigateTo("/auth/profile");
};
</script>

<template>
	<UForm :state="authModel" class="flex flex-col gap-4 px-4">
		<UFormField label="Username" name="username" required size="lg">
			<UInput v-model="authModel.username" icon="i-lucide-user" type="text" class="w-full" placeholder="Enter your username" />
		</UFormField>
		<UFormField label="Email" name="email" required size="lg">
			<UInput v-model="authModel.email" icon="i-lucide-mail" type="email" class="w-full" placeholder="Enter your email" />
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
		<UFormField label="Confirm Password" name="confirm" required size="lg">
			<UInput
				v-model="authModel.confirmPassword"
				icon="i-lucide-lock"
				class="w-full"
				placeholder="Confirm your password"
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
						aria-controls="confirmPassword"
						@click="authModel.revealPassword = !authModel.revealPassword"
					/>
				</template>
			</UInput>
		</UFormField>

		<!-- Checkbox -->
		<UFormField name="remember" required size="lg">
			<UCheckbox v-model="authModel.acceptTerms">
				<template #label>
					<div class="text-neutral-500 cursor-pointer">
						Dengan mendaftar di Garudaku, berarti saya telah menyetujui
						<span class="font-bold">syarat dan ketentuan</span> yang berlaku.
					</div>
				</template>
			</UCheckbox>
		</UFormField>

		<UButton
			@click="handleRegister"
			:disabled="isDisabled"
			loading-auto
			label="Submit"
			type="submit"
			variant="solid"
			block
			size="xl"
			class="self-end"
		/>
	</UForm>
</template>
