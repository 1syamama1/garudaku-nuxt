<script setup lang="ts">
definePageMeta({
    layout: "clean",
});

const form = reactive({
    oldPassword: '',
    newPassword: '',
    confirmPassword: ''
})
</script>
<template>
    <div class="bg-white min-h-screen flex flex-col w-full">
        <header class="bg-red-600 text-white py-4 text-center font-semibold text-lg relative">
            <ULink to="/profile/1" class="absolute left-4 top-4">
                <Icon name="i-lucide-arrow-big-left" class="w-5 h-5 text-white" />
            </ULink>
            Ganti Password
        </header>

        <div class="px-3 py-2 space-y-5 flex-1">
            <UFormField label="Kata Sandi" name="oldPassword" class="w-full">
                <UInput v-model="form.oldPassword" type="password" icon="i-heroicons-lock-closed" placeholder="Ketik kata sandi lama kamu" size="xl" class="w-full"/>
            </UFormField>

            <UFormField label="Kata Sandi Baru" name="oldPassword" class="w-full">
                <UInput v-model="form.newPassword" type="password" icon="i-heroicons-lock-closed" placeholder="Ketik kata sandi baru kamu" size="xl" class="w-full"/>
            </UFormField>

            <UFormField label="Konfirmasi Kata Sandi Baru" name="oldPassword" class="w-full">
                <UInput v-model="form.confirmPassword" type="password" icon="i-heroicons-lock-closed" placeholder="Ketik ulang kata sandi baru" size="xl" class="w-full"/>
            </UFormField>
        </div>

        <div class="p-4 bg-gray-100">
            <UButton variant="solid" block class="w-full" size="xl">
                Simpan
            </UButton>
        </div>
    </div>
</template>