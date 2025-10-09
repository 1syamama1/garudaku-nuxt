<script setup lang="ts">
import AppFooter from "~/components/AppFooter.vue";
</script>

<template>
	<div class="w-full h-full flex flex-col items-center justify-start bg-white pt-[90px] pb-[90px]">
		<LazyNuxtImg src="https://assets.garudaku.com/contents/logo/10584792751738920225.svg" class="w-full aspect-[3/1] pt-8 shrink-0" />

		<div class="w-full flex flex-col items-center justify-center py-6">
			<div class="text-[16px] text-center text-neutral font-bold">Selamat Datang Gamers Indonesia!</div>
			<div class="text-[14px] text-center text-neutral/70 font-medium">
				Platform Esports karya anak bangsa dengan fitur terlengkap.
			</div>
		</div>

		<!-- Login/Register Button -->
		<div class="w-full flex items-center justify-center gap-4 flex-1">
			<UButton type="button" variant="solid" class="w-[50%]" block to="/auth">Login/Register</UButton>
		</div>

		<AppFooter />
	</div>
</template>
