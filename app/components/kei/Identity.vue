<script setup lang="ts">
const maxLength = 20;
const identity = reactive({
	nik: "",
	province: "",
	regency_city: "",
	address_ktp: "",
	address_domicile: "",
	province_domicile: "",
	regency_city_domicile: "",
	disability_conditions: "",
	type_conditions: "",
	causes_disability: "",
	disability_aids: "",
});

const checked = ref(false);
const checked_disability = ref(false);
const items_disability = ref(["Mental", "Fisik", "Intelektual", "Sensorik"]);
const selected = ref("Mental");
</script>
<template>
	<div class="mb-3">
		<UFormField label="NIK(KTP)" name="name" required size="lg">
			<UInput
				v-model="identity.nik"
				icon="i-lucide-id-card"
				type="text"
				class="w-full"
				placeholder="Masukkan NIK KTP"
				:maxlength="maxLength"
				aria-describedby="character-count"
				:ui="{ trailing: 'pointer-events-none' }"
			>
				<template #trailing>
					<div id="character-count" class="text-xs text-muted tabular-nums" aria-live="polite" role="status">
						{{ identity.nik?.length }}/{{ maxLength }}
					</div>
				</template>
			</UInput>
		</UFormField>
	</div>

	<div class="mb-3">
		<UFormField label="Provinsi" name="name" required size="lg">
			<UInput
				v-model="identity.province"
				icon="i-lucide-map-pin-house"
				type="text"
				class="w-full"
				placeholder="Masukkan Provinsi"
				:maxlength="maxLength"
				aria-describedby="character-count"
				:ui="{ trailing: 'pointer-events-none' }"
			>
				<template #trailing>
					<div id="character-count" class="text-xs text-muted tabular-nums" aria-live="polite" role="status">
						{{ identity.nik?.length }}/{{ maxLength }}
					</div>
				</template>
			</UInput>
		</UFormField>
	</div>

	<div class="mb-3">
		<UFormField label="Kabupaten/Kota" name="name" required size="lg">
			<UInput
				v-model="identity.regency_city"
				icon="i-lucide-map-pin-house"
				type="text"
				class="w-full"
				placeholder="Masukkan Kabupaten Kota"
				:maxlength="maxLength"
				aria-describedby="character-count"
				:ui="{ trailing: 'pointer-events-none' }"
			>
				<template #trailing>
					<div id="character-count" class="text-xs text-muted tabular-nums" aria-live="polite" role="status">
						{{ identity.nik?.length }}/{{ maxLength }}
					</div>
				</template>
			</UInput>
		</UFormField>
	</div>

	<div class="mb-3">
		<UFormField label="Alamat" name="name" required size="lg">
			<UTextarea
				v-model="identity.address_ktp"
				icon="i-lucide-map-pin-house"
				type="text"
				class="w-full"
				placeholder="Masukkan Alamat"
				:maxlength="maxLength"
				aria-describedby="character-count"
				:ui="{ trailing: 'pointer-events-none' }"
			>
				<template #trailing>
					<div id="character-count" class="text-xs text-muted tabular-nums" aria-live="polite" role="status">
						{{ identity.nik?.length }}/{{ maxLength }}
					</div>
				</template>
			</UTextarea>
		</UFormField>
	</div>

	<div class="mb-3">
		<div class="flex flex-row items-center gap-2">
			<UCheckbox v-model="checked" />
			<span>Alamat Domisili Sama Dengan KTP?</span>
		</div>
	</div>

	<div :class="checked ? 'hidden' : 'block'">
		<div class="mb-3">
			<UFormField label="Provinsi" name="name" required size="lg">
				<UInput
					v-model="identity.province"
					icon="i-lucide-map-pin-house"
					type="text"
					class="w-full"
					placeholder="Masukkan Provinsi"
					:maxlength="maxLength"
					aria-describedby="character-count"
					:ui="{ trailing: 'pointer-events-none' }"
				>
					<template #trailing>
						<div id="character-count" class="text-xs text-muted tabular-nums" aria-live="polite" role="status">
							{{ identity.nik?.length }}/{{ maxLength }}
						</div>
					</template>
				</UInput>
			</UFormField>
		</div>

		<div class="mb-3">
			<UFormField label="Kabupaten/Kota" name="name" required size="lg">
				<UInput
					v-model="identity.regency_city"
					icon="i-lucide-map-pin-house"
					type="text"
					class="w-full"
					placeholder="Masukkan Kabupaten Kota"
					:maxlength="maxLength"
					aria-describedby="character-count"
					:ui="{ trailing: 'pointer-events-none' }"
				>
					<template #trailing>
						<div id="character-count" class="text-xs text-muted tabular-nums" aria-live="polite" role="status">
							{{ identity.nik?.length }}/{{ maxLength }}
						</div>
					</template>
				</UInput>
			</UFormField>
		</div>

		<div class="mb-3">
			<UFormField label="Alamat" name="name" required size="lg">
				<UTextarea
					v-model="identity.address_ktp"
					icon="i-lucide-map-pin-house"
					type="text"
					class="w-full"
					placeholder="Masukkan Alamat"
					:maxlength="maxLength"
					aria-describedby="character-count"
					:ui="{ trailing: 'pointer-events-none' }"
				>
					<template #trailing>
						<div id="character-count" class="text-xs text-muted tabular-nums" aria-live="polite" role="status">
							{{ identity.nik?.length }}/{{ maxLength }}
						</div>
					</template>
				</UTextarea>
			</UFormField>
		</div>
	</div>

	<div class="mb-3">
		<div class="flex flex-row items-center gap-2">
			<UCheckbox v-model="checked_disability" />
			<span>Apakah anda penyandang disabilitas?</span>
		</div>
	</div>

	<div :class="checked_disability ? 'block' : 'hidden'">
		<div class="mb-3">
			<UFormField label="Kondisi Disabilitas" name="name" required size="lg">
				<USelect v-model="selected" icon="i-lucide-accessibility" size="lg" :items="items_disability" class="w-full" />
			</UFormField>
		</div>

		<div class="mb-3">
			<UFormField label="Jenis Disabilitas" name="name" required size="lg">
				<UInput
					v-model="identity.type_conditions"
					icon="i-lucide-accessibility"
					type="text"
					class="w-full"
					placeholder="Masukkan Jenis Disabilitas"
					:maxlength="maxLength"
					aria-describedby="character-count"
					:ui="{ trailing: 'pointer-events-none' }"
				>
					<template #trailing>
						<div id="character-count" class="text-xs text-muted tabular-nums" aria-live="polite" role="status">
							{{ identity.nik?.length }}/{{ maxLength }}
						</div>
					</template>
				</UInput>
			</UFormField>
		</div>

		<div class="mb-3">
			<UFormField label="Penyebab Disabilitas" name="name" required size="lg">
				<UInput
					v-model="identity.causes_disability"
					icon="i-lucide-accessibility"
					type="text"
					class="w-full"
					placeholder="Masukkan Penyebab Disabilitas"
					:maxlength="maxLength"
					aria-describedby="character-count"
					:ui="{ trailing: 'pointer-events-none' }"
				>
					<template #trailing>
						<div id="character-count" class="text-xs text-muted tabular-nums" aria-live="polite" role="status">
							{{ identity.nik?.length }}/{{ maxLength }}
						</div>
					</template>
				</UInput>
			</UFormField>
		</div>

		<div class="mb-3">
			<UFormField label="Alat Bantu Disabilitas" name="name" required size="lg">
				<UInput
					v-model="identity.disability_aids"
					icon="i-lucide-accessibility"
					type="text"
					class="w-full"
					placeholder="Masukkan Alat Bantu Disabilitas"
					:maxlength="maxLength"
					aria-describedby="character-count"
					:ui="{ trailing: 'pointer-events-none' }"
				>
					<template #trailing>
						<div id="character-count" class="text-xs text-muted tabular-nums" aria-live="polite" role="status">
							{{ identity.nik?.length }}/{{ maxLength }}
						</div>
					</template>
				</UInput>
			</UFormField>
		</div>
	</div>
</template>
