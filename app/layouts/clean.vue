<script setup lang="ts">
const { isDesktop } = useScreen();

console.log(isDesktop.value);
</script>

<template>
	<UMain class="relative w-full min-h-screen mx-auto">
		<UContainer class="!px-0" :class="{ 'max-w-screen': isDesktop, 'max-w-(--ui-container)': !isDesktop }">
			<slot />
		</UContainer>
	</UMain>
</template>
