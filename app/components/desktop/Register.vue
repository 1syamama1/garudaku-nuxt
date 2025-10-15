<script setup lang="ts">
</script>

<template>
  <div class="w-full min-h-screen flex flex-col bg-[#eef2f5]">
    <!-- Top navigation -->
    <div class="w-full flex items-center justify-between px-8 py-4">
      <NuxtLink to="/">
        <NuxtImg src="/assets/logo.svg" :width="120" />
      </NuxtLink>

      <div class="flex items-center gap-3">
        <UButton to="/auth" variant="soft" size="lg">Login Disini</UButton>
      </div>
    </div>

    <!-- Content -->
    <div class="w-full max-w-[1200px] mx-auto bg-white rounded-2xl shadow-sm border border-[#e5eaef] flex overflow-hidden">
      <!-- Left: big logo -->
      <div class="flex-1 grid place-items-center py-16 bg-white">
        <NuxtImg src="/assets/logo-alt.svg" class="w-[420px] max-w-[80%]" />
      </div>

      <!-- Right: register form stepper (reusing mobile component which is responsive) -->
      <div class="flex-[1.2] border-l border-[#e5eaef] py-10">
        <div class="max-w-[700px] mx-auto w-full px-10">
          <div class="w-full flex flex-col items-center gap-1 py-2">
            <div class="text-neutral font-bold">Selamat Datang Gamers Indonesia!</div>
            <div class="text-neutral/70">Platform Esports karya anak bangsa dengan fitur terlengkap.</div>
          </div>

          <MobileRegister />
        </div>
      </div>
    </div>

    <!-- Footer -->
    <div class="w-full mt-8">
      <DesktopAuthFooter />
    </div>
  </div>
</template>
