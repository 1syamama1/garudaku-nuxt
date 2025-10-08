<script setup lang="ts">
import type { NuxtError } from "#app";

const props = defineProps<{
	error: NuxtError;
}>();
</script>

<template>
	<UError
		:clear="{
			color: 'neutral',
			size: 'lg',
			class: 'rounded-full',
		}"
		:error="error"
	/>
</template>
