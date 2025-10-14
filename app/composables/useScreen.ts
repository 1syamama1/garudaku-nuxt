import { computed } from "vue";
import { useBreakpoints, breakpointsTailwind } from "@vueuse/core";

export function useScreen() {
	const breakpoints = useBreakpoints(breakpointsTailwind);
	const isDesktop = computed(() => breakpoints.greaterOrEqual("lg").value);
	const isMobile = computed(() => breakpoints.smaller("lg").value);

	return { isDesktop, isMobile };
}
