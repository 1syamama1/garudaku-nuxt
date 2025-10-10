<template>
	<UApp
		:toaster="{
			duration: 3000,
			position: 'top-center',
		}"
	>
		<UMain>
			<NuxtLoadingIndicator />
			<NuxtLayout>
				<NuxtPage :keepalive="true" />
			</NuxtLayout>
		</UMain>
	</UApp>
</template>
