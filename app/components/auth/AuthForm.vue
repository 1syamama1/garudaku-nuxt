<script setup lang="ts">
import type { TabsItem } from "@nuxt/ui";
import LoginForm from "./LoginForm.vue";
import RegisterForm from "./RegisterForm.vue";

const { isDesktop } = useDevice();
const items = [
	{
		label: "Login",
		slot: "account" as const,
	},
	{
		label: "Register",
		slot: "register" as const,
	},
] satisfies TabsItem[];
</script>

<template>
	<UTabs :items="items" variant="link" :size="isDesktop ? 'lg' : 'sm'" :ui="{ trigger: 'grow' }" class="gap-4 w-full">
		<template #account>
			<LoginForm />
		</template>

		<template #register>
			<RegisterForm />
		</template>
	</UTabs>
</template>
