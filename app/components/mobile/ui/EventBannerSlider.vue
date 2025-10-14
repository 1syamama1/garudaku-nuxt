<script setup lang="ts">
defineProps<{
	items: Tournament[];
}>();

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
		:items="items"
		:ui="{
			container: 'mb-4',
			dots: '-bottom-1.5',
			viewport: 'px-4',
			item: 'basis-[70%]',
		}"
	>
		<UTooltip :text="item.room_name">
			<NuxtLink :to="`/tournaments/${item.id}`">
				<NuxtImg :src="item.game_icon ?? `https://placehold.co/600x300?text=${item.room_name}`" class="rounded-lg" loading="lazy" />
			</NuxtLink>
		</UTooltip>
	</UCarousel>
</template>
