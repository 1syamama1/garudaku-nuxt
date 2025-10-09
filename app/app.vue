<template>
	<UApp
		:toaster="{
			duration: 3000,
			position: 'top-right',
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
