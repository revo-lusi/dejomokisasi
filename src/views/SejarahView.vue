<script setup>
import { ref } from "vue";

const eras = ref([
  {
    number: 1,
    title: "Era Rehan Wangsaf (Adaptasi Lokal Awal)",
    description:
      'Era pembuka di Indonesia yang ditandai dengan munculnya meme "Rehan Wangsaf"—sosok pria berlatar hijau yang berjoget ke kiri dan kanan. Meski tidak termasuk dalam jajaran "Thug Posting" luar negeri, tren ini diadaptasi secara lokal dan memicu kemunculan varian serupa seperti Dimas PeduliLindungi hingga Brock Lesnar.',
  },
  {
    number: 2,
    title: "Era Circle Bogor & Tukang Cukur (Mas Rusdi)",
    description:
      "Diambil dari figur Brandon The Barber asal luar negeri yang diadaptasi secara lokal dengan nama Mas Rusdi. Meme ini populer di Indonesia dan sering dikaitkan dengan lelucon wilayah Bogor sebelum akhirnya bergeser menjadi identitas kota Ngawi akibat maraknya grup parodi di Facebook.",
  },
  {
    number: 3,
    title: "Era Rise of DreamyBull (Ambatukam)",
    description:
      'Kemunculan tokoh DreamyBull yang viral karena ekspresi dan istilah-istilah khas seperti "Ambatukam" atau "Ambatunat". Meme ini menjadi salah satu yang paling bertahan lama dan terus berevolusi menjadi karakter parodi baru seperti Ambatron.',
  },
  {
    number: 4,
    title: "Era Kejujuran (Mas Ironi)",
    description:
      'Adaptasi dari sosok Corey Antonio yang dijuluki "Mister Ironi" atau "Mas Ironi". Meme ini sering digunakan warganet Indonesia untuk membuat lelucon bertema kejujuran maupun parodi pose tubuh.',
  },
  {
    number: 5,
    title: "Era Pemburu Preman (Thug Hunter)",
    description:
      "Tren yang diadaptasi dari potongan video luar negeri dengan narasi percakapan absurd. Konten di era ini umumnya digunakan sebagai jebakan (clickbait) dalam video-video pendek di media sosial.",
  },
  {
    number: 6,
    title: "Era Jason The Magnificent (Mas Fuad)",
    description:
      'Mengangkat sosok Jason yang dijuluki "Mas Fuad" oleh warganet Indonesia setelah videonya bermain basket menjadi viral. Di Indonesia, kemunculan tren ini sedikit tertinggal dibanding komunitas luar negeri karena sempat terselip oleh tren meme nama absurd.',
  },
  {
    number: 7,
    title: "Era Nama Absurd",
    description:
      'Tren memadukan nama orang dengan nama kota atau makanan, seperti "Farhan Kebab", "Zaki Indomie", dan "Heru Es Krim" yang dipopulerkan oleh pengguna Facebook bernama Erwin Cuk. Era ini juga melahirkan istilah legendaris seperti "Mister Waduh" dan "Pak Enya".',
  },
  {
    number: 8,
    title: "Era Lokal Thug & Roti O Lempuyangan",
    description:
      'Titik ketika warganet Indonesia mulai menciptakan karakter parodi lokal sendiri tanpa bergantung pada meme luar, seperti Bunda Rahma hingga Pace Twerking. Puncak fenomenal dari era ini adalah lahirnya meme "Roti O Stasiun Lempuyangan" yang bertahan sangat lama.',
  },
  {
    number: 9,
    title: "Era Konser Ngawi Musical",
    description:
      "Meme bertema konser musik fiktif yang menggabungkan tokoh lokal dan internasional. Karakter seperti Mursyid, Mbak Susi dari Ngawi, Mas Agung Sound System, hingga musisi Lil Nas X turut dimasukkan ke dalam semesta parodi ini.",
  },
  {
    number: 10,
    title: "Era JMK48",
    description:
      'Era modern yang memparodikan grup idola dengan menjadikan Lil Nas X sebagai ketuanya. Tren ini meledak di platform TikTok dan memicu kreator untuk terus menambahkan "anggota" baru seperti Ambalingham, Narji, dan Nasir.',
  },
]);
</script>

<template>
  <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
    <!-- Sejarah Kejomokan -->
    <section>
      <h2
        class="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-6 md:mb-8"
      >
        Sejarah Kejomokan
      </h2>

      <!-- Sesi 1: Asal-usul & Penyebaran -->
      <div
        class="bg-gray-100 border border-gray-200 rounded-md p-4 sm:p-6 md:p-8 mb-8 md:mb-10 space-y-4 text-sm sm:text-base text-gray-800 leading-relaxed"
      >
        <h3 class="text-lg sm:text-xl md:text-2xl font-bold text-black mb-1">
          1. Asal-Usul &amp; Penyebaran Komunitas
        </h3>
        <a
          href="https://youtu.be/CxCibwjIj5g?si=6X50qa5DaAEEgTKp"
          target="_blank"
          class="italic text-blue-700 hover:underline font-semibold"
          >(cek referensi)</a
        >
        <p class="mt-5">
          Banyak yang mengira fenomena meme ini berasal murni dari grup Facebook
          lokal seperti <strong>Sungut Lele</strong>. Padahal, akar sejarahnya
          berasal dari komunitas luar negeri di platform Reddit bernama
          <strong>Hood Irony Central</strong>. Komunitas tersebut mempopulerkan
          istilah <em>"Thug Posting"</em>—yakni unggahan satir dan parodi
          absurdisme yang memiliki aturan main fiktif di kalangan anggotanya.
        </p>
        <p>
          Seiring meningkatnya popularitas, komunitas ini merambah ke Facebook
          dan mulai menarik perhatian warganet Indonesia. Ketika grup pusat
          <em>Hood Irony Central</em> terkena pemblokiran (<em>gosong</em>),
          bermunculan grup-grup pecahan baru. Di kancah internasional lahir
          <strong>Thug X Barber Post</strong>, sementara di Indonesia lahir grup
          <strong>Sungut Lele</strong> serta halaman lain seperti
          <strong>OKSD</strong> (yang kemudian berganti nama menjadi Bebek
          Goreng Haji Slamet).
        </p>
        <p>
          Meski beberapa grup sempat hilang akibat aksi laporan massal
          (<em>report</em>) antar-komunitas, fenomena ini justru semakin meluas
          setelah merambah ke platform <strong>TikTok</strong> dan bertahan
          hingga sekarang.
        </p>
        <p
          class="text-xs sm:text-sm text-gray-600 italic border-l-4 border-black pl-3 sm:pl-4"
        >
          Catatan Sejarah: Figur meme klasik seperti Billy Herrington dan
          Ricardo Milos memang hadir lebih awal sebagai meme parodi di internet,
          namun secara kultur keduanya tidak termasuk ke dalam linimasa "Thug
          Posting" maupun era kejomokan ini.
        </p>
      </div>

      <!-- Sesi 2: Linimasa 10 Era -->
      <div>
        <h3
          class="text-lg sm:text-xl md:text-2xl font-bold text-black mb-4 sm:mb-6"
        >
          2. Evolusi 10 Era Kejomokan di Indonesia
        </h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          <div
            v-for="era in eras"
            :key="era.number"
            class="border border-gray-300 rounded-md p-4 sm:p-5 bg-white shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
          >
            <div>
              <div class="flex flex-wrap items-center gap-2 sm:gap-3 mb-2">
                <span
                  class="bg-black text-white text-xs font-bold px-2.5 py-1 rounded shrink-0"
                >
                  Era #{{ era.number }}
                </span>
                <h4
                  class="font-bold text-base sm:text-lg text-gray-900 leading-snug"
                >
                  {{ era.title }}
                </h4>
              </div>
              <p class="text-gray-700 text-xs sm:text-sm leading-relaxed">
                {{ era.description }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
