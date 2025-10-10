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
	<LazyNuxtImg src="https://assets.garudaku.com/contents/logo/10584792751738920225.svg" class="w-full aspect-[3/1] pt-8 shrink-0" />

	<div class="w-full flex flex-col items-center justify-center py-6">
		<div class="text-[16px] text-center text-neutral font-bold">Selamat Datang Gamers Indonesia!</div>
		<div class="text-[14px] text-center text-neutral/70 font-medium">Platform Esports karya anak bangsa dengan fitur terlengkap.</div>
	</div>

	<AuthForm />
</template>
