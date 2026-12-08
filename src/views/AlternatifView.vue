<script setup>
import { ref } from "vue";

// Placeholder daftar alternatif stiker/meme penetral yang bisa kamu isi nanti
const alternatives = ref([
  {
    id: 1,
    category: "Stiker Penetral",
    title: "Stiker Reaksi Absurd Netral",
    description:
      "Menggantikan stiker jomok dengan ekspresi reaksi kocak dari hewan, kartun klasik, atau meme teks tanpa unsur vulgar.",
    status: "Segera Hadir",
  },
  {
    id: 2,
    category: "Meme Template",
    title: "Meme Shitpost Lokal Edukatif",
    description:
      "Template meme absurd khas komunitas yang mengandalkan permainan kata dan plot twist cerdas, bukan clickbait menyimpang.",
    status: "Segera Hadir",
  },
  {
    id: 3,
    category: "Konten Komunitas",
    title: "Karya Member #dejomokisasi",
    description:
      "Kumpulan stiker dan meme penetral pilihan hasil karya anggota grup Facebook IPNEB yang sudah lolos kurasi.",
    status: "Segera Hadir",
  },
]);
</script>

<template>
  <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
    <!-- Header Halaman -->
    <section class="text-center max-w-3xl mx-auto mb-10 md:mb-12">
      <span
        class="inline-block bg-amber-100 text-amber-800 border border-amber-300 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider mb-3"
      >
        Dalam Pengembangan (Pending)
      </span>

      <h1
        class="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 md:mb-4"
      >
        Alternatif Selain Jomok
      </h1>

      <p class="italic text-sm sm:text-base text-gray-700 leading-relaxed">
        Kumpulan stiker, template meme, dan konten hiburan absurd yang telah
        "dinetralkan" (bebas unsur jomok maupun penyimpangan) sebagai pengganti
        yang aman dan tetap menghibur.
      </p>
    </section>

    <!-- Banner Informasi Pending -->
    <div
      class="bg-gray-100 border border-dashed border-gray-400 rounded-md p-6 sm:p-8 text-center mb-10"
    >
      <h2 class="text-lg sm:text-xl font-bold text-gray-900 mb-2">
        (Coming Soon)
      </h2>
      <p
        class="text-xs sm:text-sm text-gray-600 max-w-xl mx-auto leading-relaxed mb-5"
      >
        Coming soon
      </p>
    </div>

    <!-- Grid Kategori Placeholder (Responsif: 1 kolom HP, 3 kolom Desktop) -->
    <section>
      <h3 class="text-base sm:text-lg font-bold text-gray-900 mb-4">
        Rencana Kategori Konten:
      </h3>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
        <div
          v-for="item in alternatives"
          :key="item.id"
          class="border border-gray-300 rounded-md p-5 bg-white flex flex-col justify-between"
        >
          <div>
            <div class="flex items-center justify-between gap-2 mb-3">
              <span
                class="text-xs font-bold bg-gray-100 border border-gray-300 px-2.5 py-0.5 rounded text-gray-800"
              >
                {{ item.category }}
              </span>
              <span class="text-[11px] font-medium text-gray-400 italic">
                {{ item.status }}
              </span>
            </div>

            <h4 class="font-bold text-base sm:text-lg text-gray-900 mb-2">
              {{ item.title }}
            </h4>

            <p class="text-xs sm:text-sm text-gray-600 leading-relaxed">
              {{ item.description }}
            </p>
          </div>

          <div class="mt-5 pt-3 border-t border-gray-100">
            <button
              type="button"
              disabled
              class="w-full py-2 px-3 bg-gray-200 text-gray-500 text-xs font-medium rounded cursor-not-allowed"
            >
              Unduh Paket (Segera Hadir)
            </button>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
