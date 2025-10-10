<script setup lang="ts">
const { form } = useRegisterForm();

const toast = useToast();
const isAcceptedTerms = ref(false);
const isPasswordRevealed = ref(false);

const isDisabled = computed(() => {
	return !form.value.username || !form.value.email || !form.value.password || !form.value.passwordConfirmation || !isAcceptedTerms;
});

const handleRegister = async () => {
	console.log("Register");

	await new Promise<void>(res => setTimeout(res, 1000));

	if (form.value.password !== form.value.passwordConfirmation) {
		toast.add({
			title: "Password tidak cocok",
			description: "Pastikan password dan konfirmasi password sama",
			color: "error",
			icon: "i-lucide-circle-x",
		});
		return;
	}

	await navigateTo("/auth/register");
};
</script>

<template>
	<UForm :state="form" class="flex flex-col gap-4 px-4">
		<UFormField label="Username" name="username" required size="lg">
			<UInput v-model="form.username" icon="i-lucide-user" type="text" class="w-full" placeholder="Enter your username" />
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

		<!-- Checkbox -->
		<UFormField name="remember" required size="lg">
			<UCheckbox v-model="isAcceptedTerms">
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
