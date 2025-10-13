<script setup lang="ts">
import AuthForm from "~/components/auth/AuthForm.vue";

definePageMeta({
	layout: "clean",
	middleware: ["guest"],
});

useHead({
	title: "Login | Garudaku",
});
</script>

<template>
	<LazyNuxtImg src="/assets/logo.svg" class="w-full aspect-[3/1] pt-8 shrink-0" />

	<div class="w-full flex flex-col items-center justify-center py-4">
		<div class="text-sm sm:text-base text-center text-neutral font-bold">Selamat Datang Gamers Indonesia!</div>
		<div class="text-xs sm:text-sm text-center text-neutral/70 font-medium">
			Platform Esports karya anak bangsa dengan fitur terlengkap.
		</div>
	</div>

	<AuthForm />
</template>
