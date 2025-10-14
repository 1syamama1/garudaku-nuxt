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
			<div class="w-full flex items-start justify-between">
				<!-- Feature -->
				<div class="flex flex-1 flex-col items-start justify-center gap-2">
					<div class="text-base text-white font-bold">Fitur</div>
					<UButton variant="link" to="/events" class="text-sm text-white p-0 font-normal">Turnamen</UButton>
					<UButton variant="link" to="/how-to-play" class="text-sm text-white p-0 font-normal">Cara Bermain</UButton>
					<UButton variant="link" to="/event" class="text-sm text-white p-0 font-normal">Event</UButton>
					<UButton variant="link" to="/academy" class="text-sm text-white p-0 font-normal">Esports Masterclass</UButton>
				</div>

				<!-- Legal -->
				<div class="flex flex-1 flex-col items-start justify-center gap-2">
					<div class="text-base text-white font-bold">Legal</div>
					<UButton variant="link" to="/legal" class="text-sm text-white p-0 font-normal">Legal Notice</UButton>
					<UButton variant="link" to="/privacy" class="text-sm text-white p-0 font-normal">Privacy Policy</UButton>
					<UButton variant="link" to="/terms-and-conditions" class="text-sm text-white p-0 font-normal"
						>Terms and Conditions</UButton
					>
					<UButton variant="link" to="/faq" class="text-sm text-white p-0 font-normal">Frequently Asked Questions</UButton>
				</div>
			</div>

			<!-- Social Media -->
			<div class="w-full flex flex-1 flex-col items-start justify-center gap-2">
				<div class="text-base text-white font-bold">Social Media</div>
				<div class="w-full grid grid-cols-4 items-center justify-between gap-y-4">
					<UButton
						variant="link"
						to="/social/instagram"
						target="_blank"
						icon="i-simple-icons-instagram"
						class="basis-[20%] text-sm text-white p-0 font-normal"
						label="Instagram"
					/>
					<UButton
						variant="link"
						to="/social/tiktok"
						target="_blank"
						icon="i-simple-icons-tiktok"
						class="basis-[20%] text-sm text-white p-0 font-normal"
						label="Tiktok"
					/>
					<UButton
						variant="link"
						to="/social/x"
						target="_blank"
						icon="i-simple-icons-x"
						class="basis-[20%] text-sm text-white p-0 font-normal"
						label="Twitter"
					/>
					<UButton
						variant="link"
						to="/social/facebook"
						target="_blank"
						icon="i-simple-icons-facebook"
						class="basis-[20%] text-sm text-white p-0 font-normal"
						label="Facebook"
					/>
					<UButton
						variant="link"
						to="/social/youtube"
						target="_blank"
						icon="i-simple-icons-youtube"
						class="basis-[20%] text-sm text-white p-0 font-normal"
						label="Youtube"
					/>
					<UButton
						variant="link"
						to="/social/linkedin"
						target="_blank"
						icon="i-simple-icons-linkedin"
						class="basis-[20%] text-sm text-white p-0 font-normal"
						label="LinkedIn"
					/>
					<UButton
						variant="link"
						to="/social/whatsapp"
						target="_blank"
						icon="i-simple-icons-whatsapp"
						class="basis-[20%] text-sm text-white p-0 font-normal"
						label="WhatsApp"
					/>
					<UButton
						variant="link"
						to="/social/telegram"
						target="_blank"
						icon="i-simple-icons-telegram"
						class="basis-[20%] text-sm text-white p-0 font-normal"
						label="Telegram"
					/>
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
