<script setup lang="ts">
definePageMeta({
    layout: "clean",
});
import type { StepperItem } from "@nuxt/ui";
const stepper = useTemplateRef("stepper");
const items = ref<StepperItem[]>([
	{
		title: "Personal Data",
		icon: "i-lucide-circle-dot",
		label: "Lengkapi Informasi Data Diri Kamu",
	},
	{
		title: "Identity",
		icon: "i-lucide-circle-dot",
		label: "Lengkapi Informasi Identitas Kamu",
	},
	{
		title: "Document",
		icon: "i-lucide-circle-dot",
		label: "Unggah Dokumen Pendukung",
	},
	{
		title: "Confirmation",
		icon: "i-lucide-circle-dot",
		label: "Konfirmasi Data",
	},
	{
		title: "Terms and Conditions",
		icon: "i-lucide-circle-dot",
		label: "Syarat & Ketentuan",
	},
]);
</script>
<template>
  <UStepper
    ref="stepper"
    size="sm"
    :items="items"
    disabled
    class="w-full justify-between py-4"
    :ui="{ content: 'relative' }"
  >
    <template #content="{ item }">
      <div class="h-screen flex flex-col">
        <!-- Header Judul -->
        <div class="flex flex-col gap-2 items-center justify-center flex-none py-2">
          <h1 class="text-[20px] text-[#D11117] font-bold">{{ item.label }}</h1>
          <div class="w-[50px] h-[2px] bg-[#D11117] rounded-full"></div>
        </div>

        <!-- Konten Scrollable -->
        <div class="flex-1 overflow-auto px-3 pb-24">
          <div class="my-4" v-if="item.title == 'Personal Data'">
            <KeiPersonalData />
          </div>
          <div class="my-4" v-if="item.title == 'Identity'">
            <KeiIdentity />
          </div>
          <div class="my-4" v-if="item.title == 'Document'">
            <KeiDocument />
          </div>
          <div class="my-4" v-if="item.title == 'Confirmation'">
            <KeiConfirmation />
          </div>
          <div class="my-4" v-if="item.title == 'Terms and Conditions'">
            <KeiTermsCondition />
          </div>
        </div>

        <!-- Tombol Navigasi Bawah -->
        <div class="flex flex-row items-center gap-2 p-3 bg-white flex-none sticky bottom-0">
          <UButton
            class="w-full justify-center"
            size="xl"
            variant="outline"
            :disabled="!stepper?.hasPrev"
            @click="stepper?.prev()"
          >
            Kembali
          </UButton>
          <UButton
            class="w-full justify-center"
            size="xl"
            :disabled="!stepper?.hasNext"
            @click="stepper?.next()"
          >
            Lanjutkan
          </UButton>
        </div>
      </div>
    </template>
  </UStepper>
</template>
