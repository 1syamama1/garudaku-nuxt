<script setup lang="ts"></script>

<template>
	<div class="w-full flex flex-col items-center justify-center">
		<!-- Topup Banner -->
		<div v-if="false" class="auth-topup w-full h-auto flex flex-col items-start justify-center gap-4 px-4 py-4">
			<div class="w-full text-base text-white font-bold">Topup Game Praktis, Sekarang Juga!</div>
			<div class="w-full text-sm text-white font-medium">
				Segera akses Topup Orado untuk berbagai macam item game cukup dengan nomor telpon dan dapatkan penawaran terbaik!
			</div>
			<UButton
				to="/topup"
				type="button"
				variant="soft"
				color="neutral"
				size="xl"
				class="rounded-sm hover:bg-white hover:text-primary"
			>
				<template #default>
					<div class="w-full text-xs text-primary px-2">Top Up Game Favoritmu Sekarang!</div>
				</template>
			</UButton>
		</div>

		<!-- Company Logo -->
		<div class="w-full flex items-center justify-between px-6 py-4 bg-white">
			<LazyNuxtImg src="https://assets.garudaku.com/contents/footer/10049935271741754083.webp" :width="160" />

			<div class="w-auto flex items-center justify-center gap-1">
				<LazyNuxtImg src="https://assets.garudaku.com/contents/footer/1147554951741754253.webp" :width="40" />
				<LazyNuxtImg src="https://assets.garudaku.com/contents/footer/6330774251741754274.webp" :width="40" />
				<LazyNuxtImg src="https://assets.garudaku.com/contents/footer/6988611961741754287.webp" :width="40" />
			</div>
		</div>

		<!-- Company Information -->
		<div class="w-full flex flex-col items-center justify-center bg-[#202020] px-6 py-5 gap-8">
			<!-- Company Description -->
			<div class="text-sm text-white">
				Orado adalah platform resmi PBESI untuk mendukung ekosistem esports Indonesia. Kami menyediakan layanan top-up game cepat &
				aman, serta turnamen bagi komunitas gamer di seluruh Indonesia.
			</div>

			<!-- Company Address -->
			<div class="w-full flex flex-col items-start justify-center gap-2">
				<div class="text-base text-white font-bold">Alamat</div>
				<div class="text-sm text-white">
					Orado adalah platform resmi PBESI untuk mendukung ekosistem esports Indonesia. Kami menyediakan layanan top-up game
					cepat & aman, serta turnamen bagi komunitas gamer di seluruh Indonesia.
				</div>
			</div>

			<!-- Company Contact -->
			<div class="w-full flex flex-col items-start justify-center gap-2">
				<div class="text-base text-white font-bold">Kontak</div>
				<div class="text-sm text-white">(021) 22235879</div>
				<ULink href="mailto:partnership@orado.com" class="text-sm text-white">partnership@orado.com</ULink>
			</div>

			<!-- Company Additional -->
			<div class="w-full flex items-start justify-between gap-1">
				<!-- Feature -->
				<div class="flex flex-col items-start justify-center gap-2">
					<div class="text-base text-white font-bold">Fitur</div>
					<UButton variant="link" to="/events" class="text-sm text-white p-0">Turnamen</UButton>
					<UButton variant="link" to="/how-to-play" class="text-sm text-white p-0">Cara Bermain</UButton>
					<UButton variant="link" to="/event" class="text-sm text-white p-0">Event</UButton>
					<UButton variant="link" to="/academy" class="text-sm text-white p-0">Esports Masterclass</UButton>
				</div>

				<!-- Legal -->
				<div class="flex flex-col items-start justify-center gap-2">
					<div class="text-base text-white font-bold">Legal</div>
					<UButton variant="link" to="/legal" class="text-sm text-white p-0">Legal Notice</UButton>
					<UButton variant="link" to="/privacy" class="text-sm text-white p-0">Privacy Policy</UButton>
					<UButton variant="link" to="/terms-and-conditions" class="text-sm text-white p-0">Terms and Conditions</UButton>
					<UButton variant="link" to="/faq" class="text-sm text-white p-0">Frequently Asked Questions</UButton>
				</div>

				<!-- Social Media -->
				<div class="flex flex-col items-start justify-center gap-2">
					<div class="text-base text-white font-bold">Social Media</div>
					<UButton
						variant="link"
						to="/social/instagram"
						target="_blank"
						icon="i-simple-icons-instagram"
						class="text-sm text-white p-0"
						>Instagram</UButton
					>
					<UButton variant="link" to="/social/tiktok" target="_blank" icon="i-simple-icons-tiktok" class="text-sm text-white p-0"
						>Tiktok</UButton
					>
					<UButton variant="link" to="/social/x" target="_blank" icon="i-simple-icons-x" class="text-sm text-white p-0"
						>Twitter</UButton
					>
					<UButton
						variant="link"
						to="/social/facebook"
						target="_blank"
						icon="i-simple-icons-facebook"
						class="text-sm text-white p-0"
						>Facebook</UButton
					>
					<UButton
						variant="link"
						to="/social/youtube"
						target="_blank"
						icon="i-simple-icons-youtube"
						class="text-sm text-white p-0"
						>Youtube</UButton
					>
					<UButton
						variant="link"
						to="/social/linkedin"
						target="_blank"
						icon="i-simple-icons-linkedin"
						class="text-sm text-white p-0"
						>LinkedIn</UButton
					>
				</div>
			</div>
		</div>

		<!-- Copyright -->
		<div class="w-full flex items-center justify-center bg-[#595959] px-6 py-4">
			<div class="text-xs text-white text-center">
				Copyright © Orado 2025<br />
				All rights reserved by PT. Garuda Digital Kreatif
			</div>
		</div>
	</div>
</template>
