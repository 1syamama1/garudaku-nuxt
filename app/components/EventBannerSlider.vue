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
			dots: '-bottom-1',
			viewport: 'px-4',
			item: 'basis-[70%] transition-all [&:not(.is-snapped)]:opacity-30 [&:not(.is-snapped)]:scale-80',
		}"
	>
		<UTooltip :text="item.room_name">
			<NuxtLink :to="`/tournaments/${item.id}`">
				<NuxtImg
					:src="item.game_icon ?? 'https://assets.garudaku.com/tournaments/68e5e0c4e4b23_default.png'"
					class="rounded-lg"
					loading="lazy"
				/>
			</NuxtLink>
		</UTooltip>
	</UCarousel>
</template>
