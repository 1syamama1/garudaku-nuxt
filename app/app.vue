<template>
	<UApp
		:toaster="{
			duration: 3000,
			position: 'top-right',
		}"
	>
		<NuxtLoadingIndicator />

		<NuxtLayout>
			<NuxtPage :keepalive="true" />
		</NuxtLayout>
	</UApp>
</template>
