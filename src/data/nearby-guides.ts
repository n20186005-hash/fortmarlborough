interface GuideCopy {
  about: string;
  highlights: string;
  route: string[];
  photo: string;
  faq: [string, string][];
}

export const nearbyGuides: Partial<Record<string, { source: string; id: GuideCopy; en: GuideCopy }>> = {
  "museum-bengkulu": {
    "source": "https://museum.kemenbud.go.id/museum/profile/uptd%2Bmuseum%2Bnegeri%2Bbengkulu",
    "id": {
      "about": "Museum Negeri Bengkulu milik Pemerintah Provinsi Bengkulu dan dikelola oleh Dinas Pendidikan dan Kebudayaan Provinsi Bengkulu. Museum mulai menerima pengunjung pada 1980 di belakang Benteng Marlborough dan pindah ke Padang Harapan pada 1983.",
      "highlights": "Bandingkan bentuk dan bahan keramik dengan gambar serta tulisan pada uang lama. Keterangan benda membantu menghubungkan masing-masing koleksi dengan kehidupan masyarakat Bengkulu.",
      "route": [
        "Dari benteng, arahkan kendaraan ke Museum Negeri Bengkulu, Jalan Pembangunan No. 8, Padang Harapan.",
        "Mulai dari ruang pamer tetap. Pilih satu kelompok benda, misalnya keramik atau mata uang, lalu baca labelnya sebelum berpindah.",
        "Tanyakan kepada petugas apakah ruang pamer temporer sedang digunakan sebelum mengakhiri kunjungan."
      ],
      "photo": "Ambil foto fasad dari jalur masuk tanpa menghalangi pengunjung lain. Di ruang pamer, ikuti aturan pemotretan pada papan petunjuk.",
      "faq": [
        [
          "Apakah museum masih berada di benteng?",
          "Tidak. Gunakan alamat Jalan Pembangunan No. 8 di Padang Harapan. Bekas lokasi di belakang benteng adalah bagian dari sejarah museum."
        ],
        [
          "Koleksi apa yang enak dijadikan titik awal?",
          "Mulai dari mata uang lama atau keramik. Baca label untuk membandingkan usia, bahan dan kegunaan benda."
        ]
      ]
    },
    "en": {
      "about": "The Bengkulu Provincial Government owns the museum, and its Department of Education and Culture manages it. The museum first welcomed visitors behind Fort Marlborough in 1980 and moved to Padang Harapan in 1983.",
      "highlights": "Compare the shapes and materials of the ceramics with the images and lettering on old currency. The object labels connect each collection to everyday life in Bengkulu.",
      "route": [
        "From the fort, take a vehicle to Museum Negeri Bengkulu at Jalan Pembangunan No. 8, Padang Harapan.",
        "Start in the permanent gallery. Pick a group of objects, such as ceramics or currency, and read its labels before moving on.",
        "Ask staff whether the temporary gallery has an exhibition before you finish your visit."
      ],
      "photo": "Frame the facade from the approach without blocking other visitors. Follow the posted photography rules inside the galleries.",
      "faq": [
        [
          "Is the museum still at the fort?",
          "No. Go to Jalan Pembangunan No. 8 in Padang Harapan. The former site behind the fort is part of the museum’s history."
        ],
        [
          "Which collection makes a good starting point?",
          "Start with old currency or ceramics. Read the labels to compare their age, materials and uses."
        ]
      ]
    }
  },
  "air-terjun-palak-siring": {
    "source": "https://jadesta.kemenpar.go.id/desa/_kemumu",
    "id": {
      "about": "Pengelolaan wisata di Kemumu beralih kepada Pokdarwis Arga Tirta pada 2018. Di kawasan Palak Siring, air terjun alami berdekatan dengan bendungan peninggalan masa kolonial Belanda yang dibangun pada 1901.",
      "highlights": "Perhatikan kontras antara jatuhan air pada tebing dan bentuk bendungan yang dibuat untuk mengatur aliran. Jadikan bendungan perhentian tersendiri di Kemumu agar kedua tempat tidak tertukar di peta.",
      "route": [
        "Arahkan kendaraan ke Kelurahan Kemumu, Kecamatan Arma Jaya, Bengkulu Utara.",
        "Gunakan Jalan Jenderal A. Yani sebagai patokan dan tanyakan titik awal jalur air terjun kepada Pokdarwis Arga Tirta.",
        "Ikuti jalur yang dibuka menuju titik pandang. Setelah hujan, hindari batu licin dan tepian aliran."
      ],
      "photo": "Ambil bidikan lebar dari area pandang agar jatuhan air dan tebing masuk dalam satu bingkai. Gunakan zoom untuk detail, tanpa turun ke batu basah.",
      "faq": [
        [
          "Di mana menanyakan titik awal jalur?",
          "Hubungi Pokdarwis Arga Tirta melalui profil Kampung Wisata Kemumu di JaDESTA."
        ],
        [
          "Berapa tarif yang tercantum?",
          "JaDESTA mencantumkan harga atraksi air terjun mulai Rp5.000."
        ],
        [
          "Apakah harus datang saat Rafflesia berbunga?",
          "Tidak. Air terjun adalah tujuan tersendiri di Kemumu."
        ]
      ]
    },
    "en": {
      "about": "The Arga Tirta community tourism group took over tourism management in Kemumu in 2018. The Palak Siring area includes a natural waterfall and a nearby dam built in 1901 during the Dutch colonial period.",
      "highlights": "Compare the water dropping down the cliff with the shape of the dam built to control its flow. Treat the dam as a separate stop in Kemumu so you can tell the two sites apart on the map.",
      "route": [
        "Drive to Kemumu, in Arma Jaya district, North Bengkulu.",
        "Use Jalan Jenderal A. Yani as a landmark and ask the Arga Tirta tourism group where the waterfall trail starts.",
        "Follow the open path to the viewpoint. After rain, keep off slippery rocks and away from the edge of the stream."
      ],
      "photo": "Take a wide shot from the viewing area to frame the waterfall and cliff together. Zoom in for detail and stay off wet rocks.",
      "faq": [
        [
          "Where can I ask about the trailhead?",
          "Contact the Arga Tirta tourism group through the Kemumu tourism village profile on JaDESTA."
        ],
        [
          "What price is listed?",
          "JaDESTA lists the waterfall attraction from Rp5,000."
        ],
        [
          "Do I need to visit during Rafflesia flowering season?",
          "No. The waterfall is a destination in its own right in Kemumu."
        ]
      ]
    }
  }
};
