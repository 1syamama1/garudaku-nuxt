<script setup lang="ts"></script>
<template>
	<UApp
		:toaster="{
			position: 'top-center',
			duration: 1500,
		}"
	>
		<NuxtLoadingIndicator />

		<NuxtPage :keepalive="true" />
	</UApp>
</template>
