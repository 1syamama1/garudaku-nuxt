<template>
	<div class="w-full max-w-(--ui-container) h-[60px] flex items-center justify-between px-2 py-4 bg-white shadow-lg fixed top-0 z-10">
		<ULink to="/">
			<LazyNuxtImg src="https://assets.garudaku.com/platform/img/garudaku-color.50e3df9.svg" class="h-[30px] object-contain" />
		</ULink>

		<div class="w-auto flex items-center justify-center gap-1">
			<UButton variant="link" color="neutral" size="xl" icon="i-lucide-search" />
			<UButton variant="link" color="neutral" size="xl" icon="i-lucide-bell" />
			<UButton variant="link" color="neutral" size="xl" icon="i-lucide-message-square-more" />
			<UButton variant="link" color="neutral" size="xl" icon="i-lucide-shopping-basket" />
		</div>
	</div>
</template>
