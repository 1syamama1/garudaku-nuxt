export default defineAppConfig({
	ui: {
		colors: {
			primary: "red",
			neutral: "neutral",
		},
		container: {
			base: "relative w-full min-h-screen max-w-(--ui-container) bg-white shadow-xl mx-auto flex flex-col items-center justify-center",
		},
	},
});
