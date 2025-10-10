<script setup lang="ts">
import ProfileForm from "~/components/auth/ProfileForm.vue";

definePageMeta({
	layout: "clean",
});

useHead({
	title: "Complete Your Profile | Garudaku",
});
</script>

<template>
	<ProfileForm />
</template>
