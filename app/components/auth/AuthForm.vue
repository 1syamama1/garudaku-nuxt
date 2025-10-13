<script setup lang="ts">
import type { TabsItem } from "@nuxt/ui";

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
			<LazyLoginForm />
		</template>

		<template #register>
			<LazyRegisterForm />
		</template>
	</UTabs>
</template>
