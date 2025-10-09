<script setup lang="ts">
import type { NuxtError } from "#app";

const props = defineProps<{
	error: NuxtError;
}>();
</script>

<template>
	<NuxtLayout name="clean">
		<UError
			:clear="{
				size: 'lg',
				color: 'primary',
				class: 'rounded-full',
			}"
			:error="{
				statusCode: 404,
				statusMessage: 'Oops, halaman tidak ditemukan :(',
				message: 'Periksa kembali URL atau laporkan masalah. Yuk, jelajahi penawaran menarik lainnya di Garudaku Store!',
			}"
			:ui="{ statusMessage: '!text-[24px] text-primary', message: 'text-[16px]' }"
		>
			<template #statusCode>
				<NuxtImg src="https://assets.garudaku.com/contents/404/10275059981756103961.webp" class="h-[150px]" />
			</template>
		</UError>
	</NuxtLayout>
</template>
