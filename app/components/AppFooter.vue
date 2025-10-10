<script setup lang="ts"></script>

<template>
	<div class="w-full flex flex-col items-center justify-center">
		<!-- Topup Banner -->
		<div class="auth-topup w-full h-auto flex flex-col items-start justify-center gap-4 px-4 py-4">
			<div class="w-full text-[16px] text-white font-bold">Topup Game Praktis, Sekarang Juga!</div>
			<div class="w-full text-[14px] text-white font-medium">
				Segera akses Topup Garudaku untuk berbagai macam item game cukup dengan nomor telpon dan dapatkan penawaran terbaik!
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
					<div class="w-full text-[12px] text-primary px-2">Top Up Game Favoritmu Sekarang!</div>
				</template>
			</UButton>
		</div>

		<!-- Company Logo -->
		<div class="w-full flex items-center justify-between px-6 py-4">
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
			<div class="text-[14px] text-white">
				Garudaku adalah platform resmi PBESI untuk mendukung ekosistem esports Indonesia. Kami menyediakan layanan top-up game cepat
				& aman, serta turnamen bagi komunitas gamer di seluruh Indonesia.
			</div>

			<!-- Company Address -->
			<div class="w-full flex flex-col items-start justify-center gap-2">
				<div class="text-[16px] text-white font-bold">Alamat</div>
				<div class="text-[14px] text-white">
					Garudaku adalah platform resmi PBESI untuk mendukung ekosistem esports Indonesia. Kami menyediakan layanan top-up game
					cepat & aman, serta turnamen bagi komunitas gamer di seluruh Indonesia.
				</div>
			</div>

			<!-- Company Contact -->
			<div class="w-full flex flex-col items-start justify-center gap-2">
				<div class="text-[16px] text-white font-bold">Kontak</div>
				<div class="text-[14px] text-white">(021) 22235879</div>
				<ULink href="mailto:partnership@garudaku.com" class="text-[14px] text-white">partnership@garudaku.com</ULink>
			</div>

			<!-- Company Additional -->
			<div class="w-full flex items-start justify-between gap-1">
				<!-- Feature -->
				<div class="flex flex-col items-start justify-center gap-2">
					<div class="text-[16px] text-white font-bold">Fitur</div>
					<ULink to="/tournament" class="text-[14px] text-white">Turnamen</ULink>
					<ULink to="/academy" class="text-[14px] text-white">Akademi Garudaku</ULink>
					<ULink to="/event" class="text-[14px] text-white">Event</ULink>
					<ULink to="/esport" class="text-[14px] text-white">Esport Masterclass</ULink>
					<ULink to="/topup" class="text-[14px] text-white">Top Up Voucher</ULink>
				</div>

				<!-- Legal -->
				<div class="flex flex-col items-start justify-center gap-2">
					<div class="text-[16px] text-white font-bold">Legal</div>
					<ULink to="/legal-notice" class="text-[14px] text-white">Legal Notice</ULink>
					<ULink to="/privacy-policy" class="text-[14px] text-white">Privacy Policy</ULink>
					<ULink to="/terms-and-conditions" class="text-[14px] text-white">Terms and Conditions</ULink>
					<ULink to="/faq" class="text-[14px] text-white">Frequently Asked Questions</ULink>
				</div>

				<!-- Social Media -->
				<div class="flex flex-col items-start justify-center gap-2">
					<div class="text-[16px] text-white font-bold">Social Media</div>
					<ULink to="https://www.instagram.com/garudaku/" target="_blank" class="text-[14px] text-white">Instagram</ULink>
					<ULink to="https://www.tiktok.com/@garudaku" target="_blank" class="text-[14px] text-white">Tiktok</ULink>
					<ULink to="https://twitter.com/garudaku" target="_blank" class="text-[14px] text-white">X</ULink>
					<ULink to="https://www.facebook.com/garudaku" target="_blank" class="text-[14px] text-white">Facebook</ULink>
					<ULink to="https://www.youtube.com/@garudaku" target="_blank" class="text-[14px] text-white">Youtube</ULink>
				</div>
			</div>
		</div>

		<!-- Copyright -->
		<div class="w-full flex items-center justify-center bg-[#595959] px-6 py-4">
			<div class="text-[12px] text-white">Copyright © Garudaku 2025. All rights reserved by PT. Garuda Digital Kreatif</div>
		</div>
	</div>
</template>
