<script setup>
import { ref } from "vue";

const sidebarOpen = ref(false);
const links = [
  { label: "Utama", href: "/dejomokisasi/" },
  { label: "Tentang", href: "/dejomokisasi/tentang" },
  { label: "Sejarah", href: "/dejomokisasi/sejarah" },
  { label: "Kamus Jomok", href: "/dejomokisasi/kamusjomok" },
  { label: "Alternatif", href: "/dejomokisasi/alternatif" },
];

function closeSidebar() {
  sidebarOpen.value = false;
}
</script>

<template>
  <header class="sticky min-w-full top-0 z-40 p-1 bg-black shadow-md">
    <div class="mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-8">
      <div class="flex min-h-16 items-center justify-between gap-x-4">
        <a href="#" class="text-lg font-bold text-white sm:text-xl">
          <router-link to="/dejomokisasi/">Dejomokisasi</router-link>
        </a>
        <nav
          aria-label="Menu utama"
          class="hidden items-center justify-stretch gap-x-2 md:flex lg:gap-x-5 m-0"
        >
          <a
            v-for="link in links"
            :key="link.href"
            :href="link.href"
            class="rounded px-3 py-2 font-bold text-white hover:bg-white hover:text-black hover:underline"
          >
            <RouterLink :to="link.href">{{ link.label }}</RouterLink>
          </a>
        </nav>
        <button
          type="button"
          aria-label="Buka menu"
          :aria-expanded="sidebarOpen"
          @click="sidebarOpen = true"
          class="rounded p-2 text-red-500 hover:text-white hover:cursor-pointer hover:bg-red-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:hidden"
        >
          <svg
            class="h-7 w-7"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </div>
    </div>
    <div
      v-if="sidebarOpen"
      class="fixed inset-0 z-40 bg-black/50 md:hidden"
      @click="closeSidebar"
      aria-hidden="true"
    ></div>
    <aside
      class="fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-xl transition-transform duration-300 md:hidden"
      :class="sidebarOpen ? 'translate-x-0' : '-translate-x-full'"
      :aria-hidden="!sidebarOpen"
      :inert="!sidebarOpen"
    >
      <div class="flex h-16 items-center justify-between border-b px-4">
        <span class="text-lg font-bold text-red-600">Menu IPNEB</span>
        <button
          type="button"
          aria-label="Tutup menu"
          @click="closeSidebar"
          class="rounded p-2 hover:cursor-pointer text-gray-700 hover:text-red-600 focus-visible:outline-2 focus-visible:outline-red-600"
        >
          <svg
            class="h-6 w-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="m6 18 12-12M6 6l12 12"
            />
          </svg>
        </button>
      </div>
      <nav aria-label="Menu utama" class="flex flex-col gap-2 p-4">
        <a
          v-for="link in links"
          :key="link.href"
          :href="link.href"
          @click="closeSidebar"
          class="rounded px-3 py-2 font-medium text-gray-700 hover:bg-red-50 hover:text-red-600"
        >
          {{ link.label }}
        </a>
      </nav>
    </aside>
  </header>
</template>
