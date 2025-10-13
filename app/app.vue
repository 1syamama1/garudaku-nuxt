<template>
	<UApp
		:toaster="{
			position: 'top-center',
			duration: 1500,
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
