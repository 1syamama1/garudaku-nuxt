<script setup lang="ts">
defineEmits(["closed"]);
</script>

<template>
	<div
		class="w-full max-w-(--ui-container) h-15 flex items-center justify-between px-2 sm:px-4 py-2 bg-primary shadow-lg sticky top-0 z-999"
	>
		<div class="flex flex-col items-start justify-center">
			<div class="text-[10px] sm:text-[14px] text-white font-bold">Sekarang Top Up Game di Garudaku bisa tanpa login.</div>
			<div class="text-[8px] sm:text-[12px] text-white font-normal">
				Dapatkan penawaran terbaik cukup dengan nomor whatsapp saja!
				<ULink to="/topup" class="text-white font-bold underline hover:text-white">Top-Up Sekarang!</ULink>
			</div>
		</div>

		<UButton variant="link" icon="i-lucide-x" class="text-[20px] text-white hover:text-white" @click="$emit('closed')" />
	</div>
</template>
