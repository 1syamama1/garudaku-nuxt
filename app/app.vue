<template>
	<UApp
		:toaster="{
			duration: 3000,
			position: 'top-center',
		}"
	>
		<UMain class="relative w-full min-h-screen max-w-(--ui-container) mx-auto">
			<NuxtLoadingIndicator />
			<NuxtLayout>
				<NuxtPage :keepalive="true" />
			</NuxtLayout>
		</UMain>
	</UApp>
</template>
