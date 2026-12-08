<script setup>
import { ref, computed } from "vue";

const searchQuery = ref("");
const selectedCharacter = ref(null);

const characters = ref([
  {
    id: 1,
    name: "Mas Rusdi (Brandon The Barber)",
    era: "Era #2 - Circle Bogor & Ngawi",
    image: "https://placehold.co",
    shortDesc:
      "Figur tukang cukur viral yang diadaptasi warganet Indonesia dengan nama lokal Mas Rusdi.",
    reason:
      "Mengandung unsur vulgar (ketelanjangan) dalam video aslinya dan diparodikan sebagai ikon lelucon menyimpang yang dikaitkan dengan wilayah tertentu.",
    fullDetail:
      'Berasal dari video Brandon The Barber asal luar negeri yang merekam aktivitas mencukur rambut secara tidak senonoh. Di Indonesia, sosok ini diadaptasi menjadi karakter fiktif "Mas Rusdi" asal Bogor sebelum akhirnya bergeser menjadi ikon lelucon grup parodi Ngawi di Facebook.',
  },
  {
    id: 2,
    name: "Ambatukam (DreamyBull)",
    era: "Era #3 - Rise of DreamyBull",
    image: "https://placehold.co",
    shortDesc:
      'Sosok yang viral karena teriakan ekspresif dan istilah plesetan seperti "Ambatukam" atau "Ambatunat".',
    reason:
      "Cuplikan videonya berasal dari konten pornografi sesama jenis yang dipotong untuk menjebak penonton (bait/clickbait) dan menormalisasi istilah vulgar di kalangan remaja.",
    fullDetail:
      "DreamyBull menjadi salah satu meme paling masif yang bertahan lama dan terus berevolusi (seperti menjadi Ambatron). Potongan audio dan ekspresinya sering dipakai sebagai stiker WhatsApp maupun video jebakan di media sosial.",
  },
  {
    id: 3,
    name: "Mas Ironi (Corey Antonio)",
    era: "Era #4 - Era Kejujuran",
    image: "https://placehold.co",
    shortDesc:
      "Figur berbibir tebal yang kerap dijadikan bahan parodi bertema kejujuran dan pose tubuh.",
    reason:
      "Berasal dari konten model dewasa sesama jenis yang pose-posenya diparodikan secara tidak pantas dalam bentuk stiker dan video pendek.",
    fullDetail:
      'Adaptasi dari sosok Corey Antonio di komunitas luar negeri. Warganet Indonesia menjulukinya "Mas Ironi" dan sering menyisipkan wajah atau pose tubuhnya di akhir video lelucon.',
  },
  {
    id: 4,
    name: "Mas Fuad (Jason The Magnificent)",
    era: "Era #6 - Jason The Magnificent",
    image: "https://placehold.co",
    shortDesc:
      "Tokoh meme yang dikenal lewat video bermain basket tanpa mengenakan celana.",
    reason:
      "Menampilkan ketelanjangan dan gestur vulgar yang tidak layak dikonsumsi publik maupun anak-anak di bawah umur.",
    fullDetail:
      'Di komunitas luar negeri dikenal sebagai Jason The Magnificent. Di Indonesia, tren ini masuk sedikit terlambat setelah tren nama-nama makanan/kota absurd, lalu diberi nama lokal "Mas Fuad".',
  },
  {
    id: 5,
    name: "Rehan Wangsaf",
    era: "Era #1 - Adaptasi Lokal Awal",
    image: "./images/jomoks/rehan-wangsaff.png",
    shortDesc:
      "Pria berlatar efek hijau yang berjoget ke kiri dan ke kanan, menjadi gerbang awal tren meme serupa di Indonesia.",
    reason:
      "Meski awalnya hanya video joget biasa, formatnya menjadi pintu masuk (gateway) dan template bagi penyebaran meme-meme jomok bertema serupa di Indonesia.",
    fullDetail:
      'Rehan Wangsaf merupakan adaptasi lokal murni warganet Indonesia sebelum gelombang "Thug Posting" luar negeri masuk sepenuhnya. Tren ini memicu kemunculan varian lain seperti Dimas PeduliLindungi.',
  },
  {
    id: 6,
    name: "Lil Nas X (Versi JMK48)",
    era: "Era #10 - Era JMK48",
    image: "https://placehold.co",
    shortDesc:
      'Musisi luar negeri yang diparodikan oleh kreator TikTok lokal sebagai "ketua" grup parodi JMK48.',
    reason:
      "Sering dikaitkan dengan kampanye simbol-simbol LGBT secara terang-terangan dalam karya maupun parodi yang disebarkan ke audiens muda di TikTok.",
    fullDetail:
      "Bermula dari kemunculannya di meme Konser Ngawi Musical, warganet TikTok kemudian menjadikannya figur sentral dalam parodi grup idola JMK48 bersama nama-nama tokoh lokal lainnya.",
  },
]);

const filteredCharacters = computed(() => {
  if (!searchQuery.value.trim()) return characters.value;
  const q = searchQuery.value.toLowerCase();
  return characters.value.filter(
    (item) =>
      item.name.toLowerCase().includes(q) ||
      item.era.toLowerCase().includes(q) ||
      item.shortDesc.toLowerCase().includes(q)
  );
});

const openModal = (character) => {
  selectedCharacter.value = character;
};

const closeModal = () => {
  selectedCharacter.value = null;
};
</script>
<template>
  <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
    <!-- Header Halaman -->
    <section class="text-center max-w-3xl mx-auto mb-8 md:mb-10">
      <h1 class="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 md:mb-4">
        Kamus Jomok
      </h1>
      <p class="italic text-sm sm:text-base text-gray-700 leading-relaxed mb-6">
        Daftar figur, tokoh, dan istilah yang sering muncul dalam budaya meme
        jomok beserta alasan mengapa konten tersebut dianggap menyimpang dan
        perlu dihindari.
      </p>

      <!-- Input Pencarian -->
      <div class="max-w-md mx-auto">
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Cari nama tokoh atau era (misal: Rusdi, Fuad)..."
          class="w-full px-4 py-2.5 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
        />
      </div>
    </section>

    <!-- Grid Kartu Tokoh (Responsif: 1 kolom HP, 2 kolom Tablet, 3 kolom Desktop) -->
    <div
      v-if="filteredCharacters.length > 0"
      class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
    >
      <div
        v-for="item in filteredCharacters"
        :key="item.id"
        class="bg-white border border-gray-300 rounded-md overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
      >
        <div>
          <!-- 1. Foto Tokoh -->
          <div class="relative aspect-4/3 bg-zinc-900 overflow-hidden">
            <img
              :src="item.image"
              :alt="item.name"
              class="w-full h-full object-cover"
            />
            <span
              class="absolute top-2.5 left-2.5 bg-black/80 text-white text-[11px] font-semibold px-2.5 py-1 rounded"
            >
              {{ item.era }}
            </span>
          </div>

          <!-- Konten Kartu -->
          <div class="p-4 sm:p-5">
            <!-- 2. Nama Tokoh -->
            <h2 class="text-lg sm:text-xl font-bold text-gray-900 mb-2">
              {{ item.name }}
            </h2>

            <!-- 3. Penjelasan Singkat -->
            <p class="text-xs sm:text-sm text-gray-700 leading-relaxed mb-4">
              {{ item.shortDesc }}
            </p>

            <!-- 4. Alasan Dilarang & Dianggap Jomok -->
            <div
              class="bg-red-50 border-l-4 border-red-600 p-3 rounded-r text-xs text-red-950 leading-relaxed"
            >
              <span class="font-bold block text-red-800 mb-0.5">
                Alasan Dilarang / Dianggap Jomok:
              </span>
              {{ item.reason }}
            </div>
          </div>
        </div>

        <!-- Tombol Penjelasan Detail -->
        <div class="px-4 sm:px-5 pb-4 sm:pb-5 pt-1">
          <button
            type="button"
            @click="openModal(item)"
            class="w-full py-2 px-4 bg-black hover:bg-zinc-800 text-white text-xs sm:text-sm font-medium rounded transition-colors cursor-pointer"
          >
            Lihat Penjelasan Detail
          </button>
        </div>
      </div>
    </div>

    <!-- State Jika Pencarian Kosong -->
    <div v-else class="text-center py-12 text-gray-500 text-sm">
      Tokoh dengan kata kunci "<strong>{{ searchQuery }}</strong
      >" tidak ditemukan.
    </div>

    <!-- Modal Penjelasan Detail -->
    <div
      v-if="selectedCharacter"
      @click.self="closeModal"
      class="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
    >
      <div
        class="bg-white rounded-md max-w-lg w-full overflow-hidden shadow-xl"
      >
        <!-- Header Modal -->
        <div
          class="flex items-center justify-between px-5 py-4 border-b border-gray-200"
        >
          <div>
            <span class="text-xs font-semibold text-gray-500 block">
              {{ selectedCharacter.era }}
            </span>
            <h3 class="text-lg sm:text-xl font-bold text-gray-900">
              {{ selectedCharacter.name }}
            </h3>
          </div>
          <button
            type="button"
            @click="closeModal"
            class="text-gray-400 hover:text-black text-2xl leading-none px-2 cursor-pointer"
            aria-label="Tutup modal"
          >
            &times;
          </button>
        </div>

        <!-- Isi Modal -->
        <div class="p-5 space-y-4 max-h-[75vh] overflow-y-auto">
          <img
            :src="selectedCharacter.image"
            :alt="selectedCharacter.name"
            class="w-full h-48 object-cover rounded border border-gray-200"
          />

          <div>
            <h4 class="text-sm font-bold text-gray-900 mb-1">
              Latar Belakang &amp; Asal-Usul:
            </h4>
            <p class="text-xs sm:text-sm text-gray-700 leading-relaxed">
              {{ selectedCharacter.fullDetail }}
            </p>
          </div>

          <div class="bg-red-50 border border-red-200 rounded p-3.5">
            <h4 class="text-xs sm:text-sm font-bold text-red-800 mb-1">
              Alasan Dilarang &amp; Dianggap Jomok:
            </h4>
            <p class="text-xs sm:text-sm text-red-950 leading-relaxed">
              {{ selectedCharacter.reason }}
            </p>
          </div>
        </div>

        <!-- Footer Modal -->
        <div class="px-5 py-3 bg-gray-50 border-t border-gray-200 text-right">
          <button
            type="button"
            @click="closeModal"
            class="px-4 py-2 bg-black hover:bg-zinc-800 text-white text-xs sm:text-sm font-medium rounded cursor-pointer"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
