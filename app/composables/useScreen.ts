import { computed } from "vue";
import { useBreakpoints, breakpointsTailwind } from "@vueuse/core";

export function useScreen() {
    const { isDesktop: deviceIsDesktop, isMobile: deviceIsMobile, userAgent } = useDevice();

    // Prefer device detection but also respect viewport breakpoints as a fallback
    const breakpoints = useBreakpoints(breakpointsTailwind);
    const isDesktop = computed(() => deviceIsDesktop || breakpoints.greaterOrEqual("lg").value);
    const isMobile = computed(() => deviceIsMobile || breakpoints.smaller("lg").value);

    const userPlatform = computed(() => (isDesktop.value ? "desktop" : "mobile"));

    return { isDesktop, isMobile, userAgent, userPlatform };
}
