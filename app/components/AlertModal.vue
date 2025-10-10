<script setup lang="ts">
defineProps<{
	title: string;
	description: string;
}>();

const emit = defineEmits<{ close: [boolean] }>();
</script>

<template>
	<UModal :close="{ onClick: () => emit('close', false) }" :title="title" :description="description" />
</template>
