<script setup lang="ts">
defineProps<{
	items: Tournament[];
}>();

const banners = ["banner-1.webp", "banner-2.webp", "banner-3.webp", "banner-4.webp"];

const carousel = useTemplateRef("carousel");

const { pause, resume, isActive } = useIntervalFn(() => {
	if (carousel.value?.emblaApi?.canScrollNext()) {
		carousel.value?.emblaApi?.scrollNext();
	}
}, 3000);
</script>

<template>
	<UCarousel
		ref="carousel"
		v-slot="{ item }"
		classNames
		loop
		dots
		align="center"
		:items="banners"
		:ui="{
			container: 'mb-4',
			dots: '-bottom-1.5',
			viewport: 'px-4',
			item: 'basis-[70%]',
		}"
	>
		<NuxtImg :src="`/assets/banners/${item}`" class="w-full h-auto rounded-lg" loading="lazy" />
	</UCarousel>
</template>
