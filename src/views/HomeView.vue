<script setup>
import { ref } from "vue";

// Silakan ganti URL ini dengan link asli grup Facebook IPNEB kamu
const ipnebGroupUrl = ref("https://facebook.com");

// Ringkasan fitur/halaman yang ada di website untuk navigasi cepat
const features = ref([
  {
    title: "Tentang Gerakan",
    description:
      "Pahami latar belakang siklus generasi dan sub-agenda #dejomokisasi dari grup IPNEB.",
    route: "/dejomokisasi/tentang",
    buttonText: "Baca Selengkapnya",
  },
  {
    title: "Sejarah Penyebaran",
    description:
      "Telusuri asal-usul tren dari Reddit luar negeri hingga evolusi 10 era di Indonesia.",
    route: "/dejomokisasi/sejarah",
    buttonText: "Lihat Linimasa",
  },
  {
    title: "Kamus Jomok",
    description:
      "Kenali tokoh-tokoh meme yang sering muncul beserta alasan mengapa kontennya menyimpang.",
    route: "/dejomokisasi/kamusjomok",
    buttonText: "Buka Kamus",
  },
  {
    title: "Konten Alternatif",
    description:
      "Temukan stiker dan meme penetral absurd yang aman dibagikan tanpa unsur jomok.",
    route: "/dejomokisasi/alternatif",
    buttonText: "Cari Alternatif",
  },
]);
</script>

<template>
  <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
    <!-- 1. Hero Section (Pengenalan Singkat & CTA Utama) -->
    <section class="text-center max-w-3xl mx-auto mb-14 md:mb-20">
      <span
        class="inline-block bg-gray-100 border border-gray-300 text-gray-800 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider mb-4"
      >
        Gerakan Penghapusan Pengaruh Jomok
      </span>

      <h1
        class="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight"
      >
        Dejomokisasi
      </h1>

      <p class="italic text-base sm:text-lg text-gray-600 mb-6">
        Upaya perlawanan terhadap budaya jomok di internet
      </p>

      <p class="text-sm sm:text-base text-gray-700 leading-relaxed mb-8">
        Sebuah inisiatif edukasi dan perlawanan kultural yang digagas oleh admin
        grup Facebook
        <strong>IPNEB (Ingin Pintar Namun Enggan Belajar)</strong> untuk
        menghentikan normalisasi candaan menyimpang di ruang digital, demi
        menjaga kesehatan ruang interaksi internet bagi remaja maupun anak-anak.
      </p>

      <!-- Tombol Aksi Utama (CTA) -->
      <div
        class="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4"
      >
        <a
          :href="ipnebGroupUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="w-full sm:w-auto px-6 py-3 bg-black hover:bg-zinc-800 text-white text-sm font-semibold rounded-md transition-colors shadow-sm"
        >
          Gabung Grup Facebook IPNEB &rarr;
        </a>

        <RouterLink
          to="/dejomokisasi/tentang"
          class="w-full sm:w-auto px-6 py-3 bg-white hover:bg-gray-100 text-gray-900 border border-gray-300 text-sm font-semibold rounded-md transition-colors"
        >
          Pelajari Latar Belakang
        </RouterLink>
      </div>
    </section>

    <!-- 2. Mengapa Gerakan Ini Ada? (Ringkasan 3 Poin Utama) -->
    <section
      class="bg-gray-100 border border-gray-200 rounded-md p-6 sm:p-8 mb-14 md:mb-20"
    >
      <h2 class="text-xl sm:text-2xl font-bold text-center text-gray-900 mb-6">
        Fokus Utama Gerakan Ini
      </h2>

      <div
        class="grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left"
      >
        <div class="bg-white p-5 rounded border border-gray-200">
          <h3 class="font-bold text-base text-gray-900 mb-2">
            1. Edukasi &amp; Kesadaran
          </h3>
          <p class="text-xs sm:text-sm text-gray-700 leading-relaxed">
            Membongkar asal-usul meme jomok agar warganet—terutama remaja dan
            anak-anak—sadar bahwa tren tersebut bukanlah candaan biasa.
          </p>
        </div>

        <div class="bg-white p-5 rounded border border-gray-200">
          <h3 class="font-bold text-base text-gray-900 mb-2">
            2. Perbaikan Bawah-Atas
          </h3>
          <p class="text-xs sm:text-sm text-gray-700 leading-relaxed">
            Memutus mata rantai penyebaran konten menyimpang langsung dari level
            komunitas dan pengguna media sosial sehari-hari.
          </p>
        </div>

        <div class="bg-white p-5 rounded border border-gray-200">
          <h3 class="font-bold text-base text-gray-900 mb-2">
            3. Konten Penetral
          </h3>
          <p class="text-xs sm:text-sm text-gray-700 leading-relaxed">
            Menyediakan alternatif stiker dan meme absurd yang tetap lucu tanpa
            membawa unsur pornografi maupun penyimpangan.
          </p>
        </div>
      </div>
    </section>

    <!-- 3. Jelajahi Halaman (Navigasi Cepat ke Fitur Web) -->
    <section>
      <div class="text-center mb-8">
        <h2 class="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
          Jelajahi Situs Dejomokisasi
        </h2>
        <p class="text-xs sm:text-sm text-gray-600">
          Pilih bagian di bawah ini untuk memahami informasi lebih mendalam
        </p>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div
          v-for="item in features"
          :key="item.title"
          class="border border-gray-300 rounded-md p-5 bg-white hover:border-black transition-colors flex flex-col justify-between"
        >
          <div>
            <h3 class="font-bold text-lg text-gray-900 mb-2">
              {{ item.title }}
            </h3>
            <p class="text-xs sm:text-sm text-gray-700 leading-relaxed mb-4">
              {{ item.description }}
            </p>
          </div>

          <div>
            <RouterLink
              :to="item.route"
              class="inline-block text-xs sm:text-sm font-bold text-black hover:underline"
            >
              {{ item.buttonText }} &rarr;
            </RouterLink>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
