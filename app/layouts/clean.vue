<script setup lang="ts">
const { isDesktop } = useScreen();
</script>

<template>
	<UMain class="relative w-full min-h-screen mx-auto" :class="{ 'max-w-screen': isDesktop, 'max-w-(--ui-container)': !isDesktop }">
		<UContainer class="!px-0">
			<slot />
		</UContainer>
	</UMain>
</template>
