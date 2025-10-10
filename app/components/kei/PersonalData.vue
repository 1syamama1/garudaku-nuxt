<script setup lang="ts">
const maxLength = 20;
const personal_data = reactive({
	name: "",
	place_birth: "",
	date_birth: "",
	gender: "",
	number_phone: "",
});
const gender = ref(["Laki-Laki", "Perempuan"]);
const phoneCodeList = [
	{
		name: "+62",
		avatar: {
			src: "https://github.com/benjamincanac.png",
			alt: "benjamincanac",
		},
		code: "+62",
		description: "Indonesia",
	},
	{
		name: "+1",
		avatar: {
			src: "https://github.com/benjamincanac.png",
			alt: "benjamincanac",
		},
		code: "+1",
		description: "United States",
	},
	{
		name: "+44",
		avatar: {
			src: "https://github.com/benjamincanac.png",
			alt: "benjamincanac",
		},
		code: "+44",
		description: "United Kingdom",
	},
];
</script>
<template>
	<div class="mb-3">
		<UFormField label="Nama Lengkap" name="name" required size="lg">
			<UInput
				v-model="personal_data.name"
				icon="i-lucide-user"
				type="text"
				class="w-full"
				placeholder="Masukkan Nama Lengkap Kamu"
				:maxlength="maxLength"
				aria-describedby="character-count"
				:ui="{ trailing: 'pointer-events-none' }"
			>
				<template #trailing>
					<div id="character-count" class="text-xs text-muted tabular-nums" aria-live="polite" role="status">
						{{ personal_data.name?.length }}/{{ maxLength }}
					</div>
				</template>
			</UInput>
		</UFormField>
	</div>

	<div class="mb-3">
		<UFormField label="Tempat Lahir" name="name" required size="lg">
			<UInput
				v-model="personal_data.place_birth"
				icon="i-lucide-map-pin"
				type="text"
				class="w-full"
				placeholder="Masukkan Tempat Lahir"
				:maxlength="maxLength"
				aria-describedby="character-count"
				:ui="{ trailing: 'pointer-events-none' }"
			>
				<template #trailing>
					<div id="character-count" class="text-xs text-muted tabular-nums" aria-live="polite" role="status">
						{{ personal_data.name?.length }}/{{ maxLength }}
					</div>
				</template>
			</UInput>
		</UFormField>
	</div>

	<div class="mb-3 w-full">
		<div class="flex flex-row items-center w-full gap-3">
			<UFormField label="Tanggal Lahir" name="name" class="w-full" required size="lg">
				<UInput
					v-model="personal_data.date_birth"
					icon="i-lucide-map-pin"
					type="date"
					class="w-full"
					placeholder="DD-MM-YYYY"
					:maxlength="maxLength"
					aria-describedby="character-count"
					:ui="{ trailing: 'pointer-events-none' }"
				>
				</UInput>
			</UFormField>
			<UFormField label="Jenis Kelamin" name="name" class="w-full" required size="lg">
				<USelect icon="i-lucide-venus-and-mars" placeholder="Jenis Kelamin" size="lg" :items="gender" class="w-full" />
			</UFormField>
		</div>
	</div>

	<div class="mb-3">
		<UFormField label="Nomor Handphone/Whatsapp" name="phone_number" required size="lg">
			<UFieldGroup class="w-full">
				<USelectMenu
					:items="phoneCodeList"
					label-key="name"
					value-key="code"
					placeholder="Code"
					class="w-fit min-w-fit"
					:ui="{ content: 'min-w-fit' }"
				>
					<template #item-label="{ item }">
						{{ item.name }}

						<span class="text-muted">
							{{ item.description }}
						</span>
					</template>
				</USelectMenu>

				<UInput
					v-model="personal_data.number_phone"
					type="tel"
					class="w-full"
					placeholder="Masukkan nomor ponsel / whatsapp"
					:ui="{ base: 'pr-14.5' }"
				>
				</UInput>
			</UFieldGroup>
		</UFormField>
	</div>
</template>
