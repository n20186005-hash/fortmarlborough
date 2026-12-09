interface PracticalCopy {
  hours?: string;
  admission?: string;
  stay?: string;
  experience?: string;
  faq: [string, string];
}

export const practicalDetails: Partial<Record<string, { source: string; id: PracticalCopy; en: PracticalCopy }>> = {
  "museum-bengkulu": {
    "source": "https://museum.kemenbud.go.id/museum/profile/uptd%2Bmuseum%2Bnegeri%2Bbengkulu",
    "id": {
      "hours": "Selasa–Jumat 08.00–16.00 WIB, Sabtu–Minggu 08.00–13.00 WIB. Senin tutup.",
      "admission": "Rp3.000 menurut direktori museum.",
      "experience": "Museum menempati lokasi sekarang sejak 1983. Mulailah dari ruang pamer tetap dan perhatikan bagaimana label menghubungkan benda sehari-hari dengan sejarah daerah.",
      "faq": [
        "Hari apa museum tutup?",
        "Senin. Untuk libur nasional, buka jadwal di direktori museum."
      ]
    },
    "en": {
      "hours": "Tuesday–Friday 8 am–4 pm, Saturday–Sunday 8 am–1 pm local time. Closed Mondays.",
      "admission": "Rp3,000 according to the museum directory.",
      "experience": "The museum has occupied its present site since 1983. Start in the permanent gallery and use the labels to connect everyday objects with the region’s history.",
      "faq": [
        "What day is the museum closed?",
        "Monday. For public holidays, use the schedule in the museum directory."
      ]
    }
  },
  "air-terjun-palak-siring": {
    "source": "https://jadesta.kemenpar.go.id/atraksi/air_terjun_palak_siring",
    "id": {
      "admission": "Mulai Rp5.000 menurut JaDESTA.",
      "stay": "Untuk menginap di Kemumu, lihat Homestay Gadutensis dan Homestay Arnoldi di profil Kampung Wisata Kemumu.",
      "experience": "Bandingkan jatuhan air di tebing dengan bendungan Kemumu dari 1901. Luangkan waktu tersendiri untuk bendungan.",
      "faq": [
        "Fasilitas apa yang tercantum untuk atraksi ini?",
        "JaDESTA mencantumkan toilet umum, musala, dan persewaan alat."
      ]
    },
    "en": {
      "admission": "From Rp5,000 according to JaDESTA.",
      "stay": "For a night in Kemumu, see Homestay Gadutensis and Homestay Arnoldi on the Kemumu tourism village profile.",
      "experience": "Compare the waterfall’s drop with the 1901 Kemumu dam. Set aside time to visit the dam separately.",
      "faq": [
        "What facilities are listed for the attraction?",
        "JaDESTA lists public toilets, a prayer room and equipment rental."
      ]
    }
  },
  "air-terjun-pemandian-punai": {
    "source": "https://jadesta.kemenpar.go.id/atraksi/air_terjun_pemandian_punai",
    "id": {
      "admission": "Mulai Rp15.000 menurut JaDESTA.",
      "stay": "Tanyakan pemesanan area berkemah dan perlengkapan kepada pengelola melalui halaman atraksi JaDESTA.",
      "experience": "Selain jatuhan air, ada kolam pemandian alami dan pancuran air panas di kawasan ini.",
      "faq": [
        "Bisakah memesan tempat berkemah?",
        "Halaman atraksi JaDESTA mencantumkan pemesanan area berkemah dan perlengkapannya."
      ]
    },
    "en": {
      "admission": "From Rp15,000 according to JaDESTA.",
      "stay": "Ask the operator about booking the campground and equipment through the JaDESTA attraction page.",
      "experience": "Alongside the cascades, the site has a natural bathing pool and a hot spring shower.",
      "faq": [
        "Can I book a camping spot?",
        "The JaDESTA attraction page lists campground and equipment bookings."
      ]
    }
  }
};
