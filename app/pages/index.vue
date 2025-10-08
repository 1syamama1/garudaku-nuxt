<script setup lang="ts">
import AppFooter from "~/components/AppFooter.vue";
</script>

<template>
	<UContainer class="!px-0 pt-6">
		<LazyNuxtImg src="https://assets.garudaku.com/contents/logo/10584792751738920225.svg" class="w-full h-[150px]" />

		<div class="w-full flex flex-col items-center justify-center py-6">
			<div class="text-[16px] text-center text-black font-bold">Selamat Datang Gamers Indonesia!</div>
			<div class="text-[14px] text-center text-black/70 font-medium">Platform Esports karya anak bangsa dengan fitur terlengkap.</div>
		</div>

		<!-- Login/Register Button -->
		<div class="w-full flex items-center justify-center gap-4 flex-1">
			<UButton type="button" variant="solid" class="w-[50%]" block to="/auth">Login/Register</UButton>
		</div>

		<AppFooter />
	</UContainer>
</template>
