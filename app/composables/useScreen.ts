import { computed } from "vue";
// import { useBreakpoints, breakpointsTailwind } from "@vueuse/core";

export function useScreen() {
	const { isDesktop: id, isMobile: im, userAgent } = useDevice();

	// const breakpoints = useBreakpoints(breakpointsTailwind);
	// const isDesktop = computed(() => id || breakpoints.greaterOrEqual("lg").value);
	// const isMobile = computed(() => im || breakpoints.smaller("lg").value);

	const isDesktop = computed(() => false);
	const isMobile = computed(() => true);

	const userPlatform = computed(() => (isDesktop.value ? "desktop" : "mobile"));

	return { isDesktop, isMobile, userAgent, userPlatform };
}
