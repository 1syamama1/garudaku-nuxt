import { computed } from "vue";
import { useBreakpoints, breakpointsTailwind } from "@vueuse/core";

export function useScreen() {
	const { userAgent } = useDevice();

	const breakpoints = useBreakpoints(breakpointsTailwind);
	const isDesktop = computed(() => breakpoints.greaterOrEqual("lg").value);
	const isMobile = computed(() => breakpoints.smaller("lg").value);

	const userPlatform = computed(() => (isDesktop.value ? "desktop" : "mobile"));

	return { isDesktop, isMobile, userAgent, userPlatform };
}
