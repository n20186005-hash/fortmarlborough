interface GuideCopy {
  about?: string;
  highlights: string;
  route: string[];
  photo: string;
  faq: [string, string][];
}

export const nearbyGuides: Partial<Record<string, { source?: string; mapSearch?: { name: string; address: string }; id: GuideCopy; en: GuideCopy }>> = {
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
    },
    "mapSearch": {
      "name": "UPTD Museum Negeri Bengkulu",
      "address": "Jalan Pembangunan No. 8, Padang Harapan, Kota Bengkulu"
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
    },
    "mapSearch": {
      "name": "Air Terjun Palak Siring",
      "address": "Kemumu, Arma Jaya, Bengkulu Utara"
    }
  },
  "pantai-tapak-paderi": {
    "id": {
      "highlights": "Cari hubungan antara benteng dan garis pantai dari jalur darat.",
      "route": [
        "Turun dari benteng melalui koridor Jalan Bencoolen",
        "Susuri akses umum di Jalan Pantai Tapak Paderi"
      ],
      "photo": "Bingkai garis laut dan jalan pesisir dari sisi darat.",
      "faq": [
        [
          "Bisa digabung dengan benteng?",
          "Ya, jadikan pantai perhentian setelah turun dari benteng."
        ]
      ]
    },
    "en": {
      "highlights": "Look back from the shore to see how the fort sits beside the waterfront.",
      "route": [
        "Head downhill along Jalan Bencoolen",
        "Follow the public approach on Jalan Pantai Tapak Paderi"
      ],
      "photo": "Frame the seafront and coastal road from the landward side.",
      "faq": [
        [
          "Can I combine it with the fort?",
          "Yes. Make the beach your next stop after coming down from the fort."
        ]
      ]
    }
  },
  "kampung-cina": {
    "id": {
      "highlights": "Perhatikan bagaimana fasad dan bukaan bangunan niaga menghadap jalan di Malabero.",
      "route": [
        "Mulai dari koridor Tapak Paderi",
        "Susuri jalan umum Kampung Cina lalu lanjut ke arah Jalan Ahmad Yani"
      ],
      "photo": "Ambil foto dari trotoar agar deretan fasad terlihat tanpa menghalangi pintu usaha.",
      "faq": [
        [
          "Apakah perlu memasuki bangunan?",
          "Tidak. Fasad bangunan niaga bisa diamati dari jalan umum."
        ]
      ]
    },
    "en": {
      "highlights": "Notice how the shopfronts and their openings face the street in Malabero.",
      "route": [
        "Start near Tapak Paderi",
        "Follow the public streets through Chinatown towards Jalan Ahmad Yani"
      ],
      "photo": "Frame the row of facades from the pavement and keep shop entrances clear.",
      "faq": [
        [
          "Do I have to go inside the buildings?",
          "No. You can see the commercial facades from the public street."
        ]
      ]
    }
  },
  "rumah-fatmawati": {
    "id": {
      "highlights": "Mulai dengan memperhatikan bagian depan kediaman keluarga Fatmawati sebelum membaca kisah tokohnya.",
      "route": [
        "Gunakan Jalan Fatmawati di Penurunan sebagai tujuan",
        "Mulai dari bagian depan rumah dan ikuti jalur pengunjung di lokasi"
      ],
      "photo": "Ambil gambar depan rumah dari ruang yang tidak menutup pintu masuk.",
      "faq": [
        [
          "Apakah ini Rumah Pengasingan Bung Karno?",
          "Bukan. Rumah keluarga Fatmawati dan Rumah Pengasingan Bung Karno adalah kunjungan terpisah."
        ]
      ]
    },
    "en": {
      "highlights": "Begin with the frontage of Fatmawati’s family home before reading about her life.",
      "route": [
        "Head for Jalan Fatmawati in Penurunan",
        "Start at the front of the house and follow the visitor route on site"
      ],
      "photo": "Frame the front of the house from a spot that keeps the entrance clear.",
      "faq": [
        [
          "Is this the Bung Karno Exile House?",
          "No. Fatmawati’s family home and the Bung Karno Exile House are separate stops."
        ]
      ]
    }
  },
  "tugu-thomas-parr": {
    "source": "https://bengkulu.antaranews.com/berita/438849/tugu-thomas-parr-jejak-perlawanan-bengkulu-atas-kolonial-yang-kini-jadi-cagar-budaya",
    "id": {
      "about": "Tugu dibangun pada 1808 untuk memperingati Thomas Parr. Monumen ini juga mengingatkan pada perlawanan warga Bengkulu terhadap kebijakan kolonial.",
      "highlights": "Bandingkan kubah dan pilar tugu peringatan dengan bentuk pertahanan benteng.",
      "route": [
        "Berangkat dari benteng menuju monumen di kawasan kota lama",
        "Berhenti di ruang publik yang menghadap tugu"
      ],
      "photo": "Cari sudut dari trotoar yang menampilkan kubah dan pilar sekaligus.",
      "faq": [
        [
          "Apa yang diperingati tugu ini?",
          "Tugu ini memperingati Thomas Parr, seorang residen Inggris yang tewas pada 1807."
        ]
      ]
    },
    "en": {
      "about": "The monument was built in 1808 to commemorate Thomas Parr. It also recalls Bengkulu residents’ resistance to colonial policies.",
      "highlights": "Compare the monument’s dome and columns with the fort’s defensive architecture.",
      "route": [
        "Head from the fort toward the monument in the old town",
        "Stop in the public space facing the monument"
      ],
      "photo": "Use a pavement viewpoint that shows the dome and columns together.",
      "faq": [
        [
          "Who does the monument commemorate?",
          "It commemorates Thomas Parr, a British resident killed in 1807."
        ]
      ]
    }
  },
  "makam-inggris": {
    "source": "https://sisparnas.kemenpar.go.id/p/4471",
    "id": {
      "about": "Direktori pariwisata nasional mencantumkan Dinas Pariwisata Kota Bengkulu sebagai kontak untuk kompleks di Jalan Veteran ini.",
      "highlights": "Nama dan tahun pada batu nisan memberi bahan untuk membaca sejarah kolonial dari sisi kehidupan sehari-hari.",
      "route": [
        "Gunakan Jalan Veteran di Jitra",
        "Mulai dari gerbang dan ikuti jalur yang diizinkan"
      ],
      "photo": "Ambil gambar gerbang dari jalan umum ketika kompleks tertutup.",
      "faq": [
        [
          "Siapa yang bisa dihubungi jika gerbang tertutup?",
          "Hubungi Dinas Pariwisata Kota Bengkulu, kontak yang tercantum di Sisparnas."
        ]
      ]
    },
    "en": {
      "about": "The national tourism directory lists the Bengkulu City Tourism Office as the contact for this cemetery on Jalan Veteran.",
      "highlights": "Names and dates on the headstones offer a way into the everyday history of the colonial period.",
      "route": [
        "Use Jalan Veteran in Jitra",
        "Start at the gate and follow permitted paths"
      ],
      "photo": "Frame the gate from the public street when the cemetery is closed.",
      "faq": [
        [
          "Who should I contact if the gate is closed?",
          "Contact the Bengkulu City Tourism Office listed in Sisparnas."
        ]
      ]
    }
  },
  "makam-sentot-alibasyah": {
    "id": {
      "highlights": "Mulai dari penanda nama tokoh dan perhatikan bagaimana ruang makam digunakan untuk ziarah.",
      "route": [
        "Gunakan Jalan Sentot Alibasyah sebagai patokan",
        "Berhenti di penanda makam sebelum mendekati ruang ziarah"
      ],
      "photo": "Pilih sudut yang menampilkan penanda tanpa memasukkan peziarah ke dalam gambar.",
      "faq": [
        [
          "Apakah ini kompleks pemakaman Inggris?",
          "Bukan. Gunakan nama Sentot Alibasyah dan nama jalannya saat mencari di peta."
        ]
      ]
    },
    "en": {
      "highlights": "Begin with the marker identifying Sentot Alibasyah and notice how the burial site accommodates visitors paying their respects.",
      "route": [
        "Use Jalan Sentot Alibasyah as your landmark",
        "Read the tomb marker before approaching the area used by pilgrims"
      ],
      "photo": "Frame the site marker without including pilgrims in the shot.",
      "faq": [
        [
          "Is this the British Cemetery?",
          "No. Use Sentot Alibasyah’s name and the street of the same name when searching."
        ]
      ]
    }
  },
  "makam-karabela": {
    "source": "https://www.indonesia.travel/gb/en/muslim-friendly-travel/attraction/makam-imam-senggolo",
    "id": {
      "about": "Kompleks Karabela di Kebun Tebeng memuat makam Syekh Burhanuddin dan menjadi tujuan akhir prosesi Tabut.",
      "highlights": "Karabela adalah tujuan akhir prosesi Tabut; tempat ini juga dikenal sebagai makam Imam Senggolo.",
      "route": [
        "Gunakan Jalan Karbela di Kebun Tebeng",
        "Baca penanda sebelum memasuki ruang yang dipakai peziarah"
      ],
      "photo": "Ambil foto dari sisi luar area ziarah dan sisakan ruang untuk orang yang datang berdoa.",
      "faq": [
        [
          "Alamat mana yang dipakai untuk tujuan prosesi Tabut?",
          "Cari Jalan Karbela, Kebun Tebeng, Ratu Agung."
        ]
      ]
    },
    "en": {
      "about": "The Karabela complex in Kebun Tebeng holds the tomb of Syekh Burhanuddin and is the final destination of the Tabut procession.",
      "highlights": "Karabela is the final stop of the Tabut procession and is also known as the Tomb of Imam Senggolo.",
      "route": [
        "Use Jalan Karbela in Kebun Tebeng",
        "Read the marker before entering areas used by pilgrims"
      ],
      "photo": "Take photos from outside the prayer area and leave room for those coming to pay their respects.",
      "faq": [
        [
          "Which address should I use for the Tabut procession’s destination?",
          "Look for Jalan Karbela, Kebun Tebeng, Ratu Agung."
        ]
      ]
    }
  },
  "pantai-panjang": {
    "source": "https://bapenda.bengkuluprov.go.id/berita/detail/bapenda-dan-dinas-pariwisata-bengkulu-koordinasikan-pengelolaan-lahan-hpl-pantai-panjang",
    "id": {
      "about": "Bapenda dan Dinas Pariwisata Provinsi Bengkulu berkoordinasi mengenai tata kelola lahan hak pengelolaan di kawasan Pantai Panjang.",
      "highlights": "Deretan cemara dan garis pantai yang panjang memberi dua cara menikmati pesisir: dari promenade dan dari sisi darat pantai.",
      "route": [
        "Pilih titik turun di Jalan Pariwisata Pantai Panjang",
        "Ikuti promenade di bagian yang ingin dilihat dan kembali lewat jalur yang sama"
      ],
      "photo": "Gunakan deretan cemara sebagai bingkai untuk foto garis air.",
      "faq": [
        [
          "Haruskah berjalan sampai ujung pantai?",
          "Tidak. Pilih satu bagian promenade agar kunjungan tidak bergantung pada jarak sepanjang pantai."
        ]
      ]
    },
    "en": {
      "about": "Bengkulu Province’s revenue and tourism agencies coordinate on the management of provincial land rights in the Panjang Beach area.",
      "highlights": "The casuarinas and long shoreline give you two perspectives: from the promenade and from the landward side of the beach.",
      "route": [
        "Pick a drop-off point on Jalan Pariwisata Pantai Panjang",
        "Walk the section of promenade you want to see and return the same way"
      ],
      "photo": "Use the casuarinas to frame the shoreline.",
      "faq": [
        [
          "Do I need to walk the full length of the beach?",
          "No. Pick one section of the promenade so the visit fits the time you have."
        ]
      ]
    }
  },
  "pantai-jakat": {
    "id": {
      "highlights": "Gunakan kunjungan ini untuk melihat pesisir Malabero setelah berjalan di kawasan perdagangan kota lama.",
      "route": [
        "Cari Pantai Jakat atau Pantai Zakat di Malabero",
        "Pilih titik pandang dari darat sebelum melanjutkan ke Kampung Cina"
      ],
      "photo": "Bingkai garis air dari bagian darat yang kering sambil memperhatikan ombak.",
      "faq": [
        [
          "Mengapa arsip foto memperlihatkan sampah?",
          "Foto tersebut mendokumentasikan sampah pesisir pada Februari 2021."
        ]
      ]
    },
    "en": {
      "highlights": "Use this stop to see the Malabero waterfront after walking through the old trading quarter.",
      "route": [
        "Search for Pantai Jakat or Pantai Zakat in Malabero",
        "Pick a landward viewpoint before continuing to Chinatown"
      ],
      "photo": "Frame the waterline from dry ground and keep an eye on the surf.",
      "faq": [
        [
          "Why does the archival photo show litter?",
          "The photo documents shoreline litter in February 2021."
        ]
      ]
    }
  },
  "pantai-pasir-putih": {
    "id": {
      "highlights": "Perhatikan pertemuan pasir terang dan garis air dari bagian pantai yang kering.",
      "route": [
        "Tambahkan Kota Bengkulu saat mencari Pantai Pasir Putih",
        "Dari akses Jalan Pariwisata, ikuti sisi pasir yang kering"
      ],
      "photo": "Ambil bidikan menyusur garis pantai dari atas batas jangkauan ombak.",
      "faq": [
        [
          "Bagaimana menghindari hasil peta pantai bernama sama?",
          "Pilih hasil yang mencantumkan Kota Bengkulu dan Jalan Pariwisata."
        ]
      ]
    },
    "en": {
      "highlights": "Look for the meeting of pale sand and the waterline from the dry side of the beach.",
      "route": [
        "Include Bengkulu City when searching for Pantai Pasir Putih",
        "From the Jalan Pariwisata approach, follow the dry section of sand"
      ],
      "photo": "Shoot along the shoreline from above the reach of the waves.",
      "faq": [
        [
          "How do I avoid map results for beaches with the same name?",
          "Choose the result that lists Bengkulu City and Jalan Pariwisata."
        ]
      ]
    }
  },
  "pulau-tikus": {
    "id": {
      "highlights": "Terumbu karang membuat perjalanan laut dan cara mendarat menjadi bagian penting dari kunjungan.",
      "route": [
        "Sepakati titik berangkat dan jemput dengan operator",
        "Saat tiba, gunakan area yang ditunjukkan awak perahu"
      ],
      "photo": "Foto garis pulau dari perahu jika awak mengizinkan atau dari pijakan kering.",
      "faq": [
        [
          "Apa yang perlu disepakati sebelum naik perahu?",
          "Sepakati titik naik, lokasi penjemputan, jam pulang, dan ketersediaan jaket pelampung."
        ]
      ]
    },
    "en": {
      "highlights": "The reef makes the crossing and landing arrangements an important part of the visit.",
      "route": [
        "Agree on the departure and pickup points with your operator",
        "On arrival, use the area indicated by the crew"
      ],
      "photo": "Photograph the island from the boat with the crew’s permission or from dry ground.",
      "faq": [
        [
          "What should I arrange before boarding?",
          "Agree on the boarding point, pickup spot, return time and life jackets."
        ]
      ]
    }
  },
  "danau-dendam-tak-sudah": {
    "id": {
      "highlights": "Cari peralihan dari permukaan air terbuka ke vegetasi rawa di kawasan konservasi Dusun Besar.",
      "route": [
        "Arahkan perjalanan ke Dusun Besar, Singaran Pati",
        "Pilih titik pandang darat yang terbuka dan gunakan jalur yang sama untuk kembali"
      ],
      "photo": "Masukkan tanaman rawa dan permukaan air dalam satu bingkai tanpa mendekati tepian lunak.",
      "faq": [
        [
          "Bisakah mengikuti seluruh tepi danau?",
          "Gunakan titik pandang yang terbuka dan hormati batas kawasan konservasi."
        ]
      ],
      "about": "Balai KSDA Bengkulu dan Lampung mengelola Taman Wisata Alam Danau Dendam Tak Sudah dan Cagar Alam Danau Dusun Besar. Dari titik pandang yang terbuka, amati peralihan air ke rawa dan ikuti batas akses di tepi danau."
    },
    "en": {
      "highlights": "Look for the transition from open water to wetland vegetation in the Dusun Besar conservation landscape.",
      "route": [
        "Head to Dusun Besar in Singaran Pati",
        "Use an accessible landward viewpoint and return along the same path"
      ],
      "photo": "Frame wetland plants and open water together without stepping onto soft banks.",
      "faq": [
        [
          "Can I follow the full shoreline?",
          "Use an accessible viewpoint and respect the conservation boundaries."
        ]
      ],
      "about": "The Bengkulu and Lampung conservation office manages Danau Dendam Tak Sudah Nature Tourism Park and the Danau Dusun Besar Nature Reserve. Watch the transition from water to wetland from an accessible viewpoint and observe the access boundaries along the shore."
    },
    "source": "https://ksdae.kehutanan.go.id/balai-ksda-tn/balai-ksda-bengkulu-dan-lampung/"
  },
  "muara-jenggalu": {
    "id": {
      "highlights": "Amati pertemuan sungai dan laut, lalu lihat bagaimana kondisi air mengubah pandangan ke muara.",
      "route": [
        "Tentukan titik berhenti di sisi darat",
        "Lihat muara dari ruang publik yang kokoh"
      ],
      "photo": "Gunakan garis sungai untuk mengarahkan pandangan ke laut tanpa turun ke lumpur.",
      "faq": [
        [
          "Apakah pin muara menandai tempat turun kendaraan?",
          "Tidak. Pilih titik berhenti di darat sebelum melanjutkan."
        ]
      ]
    },
    "en": {
      "highlights": "Look at where river and sea meet and how water conditions change the view across the estuary.",
      "route": [
        "Choose a landward stopping point",
        "View the estuary from firm public ground"
      ],
      "photo": "Use the river as a leading line toward the sea and stay off the mud.",
      "faq": [
        [
          "Does the estuary pin mark a drop-off point?",
          "No. Choose a stopping point on land before continuing."
        ]
      ]
    }
  },
  "pantai-berkas": {
    "id": {
      "highlights": "Sisakan waktu menjelang senja untuk melihat pantulan cahaya dari sisi darat.",
      "route": [
        "Pilih akses Pantai Berkas di Kota Bengkulu",
        "Berhenti di sisi darat dan gunakan kembali akses yang sama untuk pulang"
      ],
      "photo": "Ambil gambar menyusur garis air saat cahaya rendah dan sisakan waktu pulang sebelum gelap.",
      "faq": [
        [
          "Kapan sebaiknya berangkat untuk memotret?",
          "Datang menjelang senja dengan rute pulang yang sudah dipilih."
        ]
      ]
    },
    "en": {
      "highlights": "Leave time around sunset to watch the light on the water from shore.",
      "route": [
        "Use the Berkas Beach approach in Bengkulu City",
        "Stop onshore and return through the same access"
      ],
      "photo": "Shoot along the waterline in low light and leave time to get back before dark.",
      "faq": [
        [
          "When should I go for photos?",
          "Go toward sunset with your return route already planned."
        ]
      ]
    }
  },
  "pantai-sungai-suci": {
    "id": {
      "highlights": "Lihat tebing dan garis pesisir dari titik pandang darat di Pasar Pedati.",
      "route": [
        "Arahkan kendaraan ke Desa Pasar Pedati, Pondok Kelapa",
        "Gunakan area pandang yang dibuka untuk melihat pantai"
      ],
      "photo": "Bingkai tebing dari kejauhan dan beri jarak dari tepian serta ombak.",
      "faq": [
        [
          "Apakah perlu turun ke bawah tebing?",
          "Tidak. Jadikan titik pandang di darat sebagai tujuan utama."
        ]
      ]
    },
    "en": {
      "highlights": "View the cliffs and coastline from a landward viewpoint in Pasar Pedati.",
      "route": [
        "Drive to Pasar Pedati village in Pondok Kelapa",
        "Use an open viewpoint to see the coast"
      ],
      "photo": "Frame the cliffs from a distance and keep back from edges and waves.",
      "faq": [
        [
          "Do I need to go below the cliffs?",
          "No. Make the landward viewpoint your main stop."
        ]
      ]
    },
    "mapSearch": {
      "name": "Pantai Sungai Suci",
      "address": "Pasar Pedati, Pondok Kelapa, Bengkulu Tengah"
    }
  },
  "bukit-kaba": {
    "id": {
      "highlights": "Rencanakan perjalanan ini sebagai pendakian dari Curup dan sisihkan waktu untuk turun.",
      "route": [
        "Tanyakan status jalur kepada petugas sebelum berangkat",
        "Tetapkan waktu putar balik dan turun lewat jalur yang diizinkan"
      ],
      "photo": "Ambil foto lanskap dari pijakan yang aman di jalur, jauh dari tepian.",
      "faq": [
        [
          "Apa yang harus ditetapkan sebelum mulai mendaki?",
          "Tentukan waktu putar balik agar perjalanan turun selesai sebelum gelap."
        ]
      ],
      "about": "Balai KSDA Bengkulu dan Lampung mengelola Taman Wisata Alam Bukit Kaba. Pokdarwis Bukit Kaba dari Desa Sumber Urip mengelola pos pendakian. Mulailah dari pos ini untuk registrasi dan informasi jalur."
    },
    "en": {
      "highlights": "Plan Kaba as a hike from Curup and leave plenty of time for the descent.",
      "route": [
        "Ask staff about trail status before setting out",
        "Set a turnaround time and descend along the permitted trail"
      ],
      "photo": "Take landscape photos from stable footing on the trail, away from edges.",
      "faq": [
        [
          "What should I decide before starting the hike?",
          "Set a turnaround time that lets you finish the descent before dark."
        ]
      ],
      "about": "The Bengkulu and Lampung conservation office manages Bukit Kaba Nature Tourism Park. The Bukit Kaba community tourism group from Sumber Urip manages the trail post. Start there to register and get trail information."
    },
    "source": "https://jadesta.kemenpar.go.id/atraksi/104924",
    "mapSearch": {
      "name": "Bukit Kaba Pos Pendakian",
      "address": "Desa Sumber Urip, Selupu Rejang, Bengkulu"
    }
  },
  "suban-air-panas": {
    "id": {
      "highlights": "Pilih kolam dari tepinya lebih dulu dan jadikan kunjungan ini jeda santai dari Curup.",
      "route": [
        "Arahkan kendaraan dari Curup ke Suban Air Panas",
        "Lihat kolam yang dibuka dan periksa kondisi air sebelum masuk"
      ],
      "photo": "Pilih pijakan kering dan jauhkan kamera dari cipratan serta pengunjung lain.",
      "faq": [
        [
          "Bisakah langsung masuk ke kolam pertama?",
          "Lihat kolam yang dibuka dan periksa kondisi air dari tepi terlebih dahulu."
        ]
      ]
    },
    "en": {
      "highlights": "Look at the pools from the edge first and make this a slower stop from Curup.",
      "route": [
        "Drive from Curup to Suban Air Panas",
        "Look at the open pools and check the water before getting in"
      ],
      "photo": "Use dry footing and keep your camera clear of splashes and other bathers.",
      "faq": [
        [
          "Should I get straight into the first pool?",
          "Look for the open pools and check the water from the edge first."
        ]
      ]
    }
  },
  "danau-mas-harun-bastari": {
    "id": {
      "highlights": "Gunakan tepian danau untuk melihat bagaimana perbukitan mengelilingi permukaan air.",
      "route": [
        "Berangkat dari Curup menuju Karang Jaya, Selupu Rejang",
        "Cari tepian yang dapat diakses dari darat"
      ],
      "photo": "Ambil bidikan lebar yang memasukkan punggung bukit dan permukaan air sekaligus.",
      "faq": [
        [
          "Nama wilayah apa yang membantu pencarian peta?",
          "Gunakan Karang Jaya, Selupu Rejang, bersama nama danau."
        ]
      ]
    },
    "en": {
      "highlights": "Use the shore to see how the hills enclose the lake.",
      "route": [
        "Head from Curup to Karang Jaya in Selupu Rejang",
        "Find an accessible section of shore"
      ],
      "photo": "Use a wide frame to include the ridgeline and the surface of the lake.",
      "faq": [
        [
          "Which locality helps with the map search?",
          "Use Karang Jaya, Selupu Rejang, alongside the lake’s name."
        ]
      ]
    }
  },
  "air-terjun-pemandian-punai": {
    "source": "https://jadesta.kemenpar.go.id/desa/empat_suku_menanti",
    "id": {
      "about": "Kampung wisata IV Suku Menanti mencantumkan Pemandian Punai sebagai salah satu atraksinya. Gunakan profil JaDESTA desa untuk merencanakan kunjungan.",
      "highlights": "Air terjun ini berada di Desa IV Suku Menanti; JaDESTA juga mencatat kolam alami dan pilihan berkemah di kawasan ini.",
      "route": [
        "Arahkan perjalanan ke Desa IV Suku Menanti",
        "Tanyakan titik masuk ke pengelola atraksi sebelum melanjutkan dengan berjalan kaki"
      ],
      "photo": "Foto jatuhan air dari pijakan kering dan hindari batu basah setelah hujan.",
      "faq": [
        [
          "Berapa harga yang tercantum di JaDESTA?",
          "Profil desa mencantumkan Rp15.000 untuk atraksi air terjun."
        ]
      ]
    },
    "en": {
      "about": "IV Suku Menanti tourism village lists Pemandian Punai among its attractions. Use the village’s JaDESTA profile to plan your visit.",
      "highlights": "The waterfall is in IV Suku Menanti. JaDESTA also lists a natural bathing pool and camping in the area.",
      "route": [
        "Go to IV Suku Menanti village",
        "Ask the attraction operator where to enter before continuing on foot"
      ],
      "photo": "Frame the falling water from dry footing and avoid wet rocks after rain.",
      "faq": [
        [
          "What price does JaDESTA list?",
          "The village profile lists Rp15,000 for the waterfall attraction."
        ]
      ]
    }
  },
  "sebelat": {
    "id": {
      "highlights": "Jadikan kunjungan ini kesempatan belajar tentang konservasi gajah sambil memberi ruang bagi satwa.",
      "route": [
        "Atur izin dan titik temu sebelum berangkat",
        "Ikuti jalur dan arahan petugas saat tiba"
      ],
      "photo": "Gunakan zoom dari area yang ditunjukkan petugas tanpa mendekati satwa.",
      "faq": [
        [
          "Bolehkah datang langsung mengikuti pin?",
          "Atur izin dan tempat bertemu dengan petugas sebelum berangkat."
        ]
      ],
      "about": "Balai KSDA Bengkulu dan Lampung mengelola Taman Wisata Alam Seblat, kawasan yang terkait dengan Pusat Latihan Gajah Seblat. Atur titik temu dan izin melalui petugas sebelum datang."
    },
    "en": {
      "highlights": "Treat the visit as a chance to learn about elephant conservation and give the animals room.",
      "route": [
        "Arrange permission and a meeting point before you leave",
        "Follow the staff’s route and instructions on arrival"
      ],
      "photo": "Use a zoom lens from the area designated by staff and keep your distance.",
      "faq": [
        [
          "Can I just follow the pin and arrive unannounced?",
          "Arrange permission and a meeting place with staff ahead of time."
        ]
      ],
      "about": "The Bengkulu and Lampung conservation office manages Seblat Nature Tourism Park, the conservation area associated with the Seblat Elephant Training Centre. Arrange your meeting point and permission with staff before visiting."
    },
    "source": "https://ksdae.kehutanan.go.id/balai-ksda-tn/balai-ksda-bengkulu-dan-lampung/",
    "mapSearch": {
      "name": "Pusat Latihan Gajah Seblat",
      "address": "Bengkulu Utara, Bengkulu"
    }
  },
  "goa-kacamata": {
    "id": {
      "highlights": "Cari bentuk batu yang menyerupai kacamata dari titik pandang yang diizinkan.",
      "route": [
        "Gunakan Lebong Tambang sebagai patokan",
        "Tanyakan pendekatan yang digunakan sebelum memilih jalur ke titik pandang"
      ],
      "photo": "Bingkai kedua bagian formasi dari titik pandang luar yang kokoh.",
      "faq": [
        [
          "Apakah perlu masuk ke gua untuk mencari bentuk kacamata?",
          "Mulai dari titik pandang yang diizinkan dan ikuti arahan setempat."
        ]
      ]
    },
    "en": {
      "highlights": "Look for the eyeglass-shaped rock formation from a permitted viewpoint.",
      "route": [
        "Use Lebong Tambang as a landmark",
        "Ask which approach to use before setting off for the viewpoint"
      ],
      "photo": "Frame both parts of the formation from a stable viewpoint outside.",
      "faq": [
        [
          "Do I need to enter the cave to see the eyeglass shape?",
          "Start from a permitted viewpoint and follow local guidance."
        ]
      ]
    }
  },
  "pantai-linau": {
    "id": {
      "highlights": "Gunakan Pantai Linau sebagai jeda untuk melihat garis air dari darat saat menyusuri pesisir Kaur.",
      "route": [
        "Gunakan Desa Linau di Kabupaten Kaur sebagai patokan turun dari jalan utama",
        "Pilih tempat berhenti yang aman sebelum berjalan ke sisi darat pantai"
      ],
      "photo": "Lihat sepanjang garis air dari tempat yang kering dan tidak mengganggu kendaraan.",
      "faq": [
        [
          "Apa patokan saat meninggalkan jalan utama?",
          "Cari Desa Linau, Kabupaten Kaur."
        ]
      ]
    },
    "en": {
      "highlights": "Make Linau a stop for a look at the water from land on a drive along the Kaur coast.",
      "route": [
        "Use Linau village in Kaur Regency as the landmark for leaving the main road",
        "Pick a safe stop before walking to the landward side of the beach"
      ],
      "photo": "Look along the waterline from dry ground clear of vehicles.",
      "faq": [
        [
          "What landmark should I use when leaving the main road?",
          "Look for Linau village in Kaur Regency."
        ]
      ]
    },
    "mapSearch": {
      "name": "Pantai Linau",
      "address": "Desa Linau, Kabupaten Kaur, Bengkulu"
    }
  },
  "pantai-way-hawang": {
    "id": {
      "highlights": "Lihat garis pantai dari darat sambil menyisakan waktu untuk kembali ke jalan utama sebelum gelap.",
      "route": [
        "Arahkan kendaraan ke Desa Way Hawang, Kaur",
        "Ikuti penanda pantai dan pilih titik berhenti di darat"
      ],
      "photo": "Bingkai pesisir dari sisi kering tanpa menghalangi kendaraan atau akses pantai.",
      "faq": [
        [
          "Bagaimana menemukan akses pantai?",
          "Cari Desa Way Hawang dan penanda pantai dengan nama yang sama."
        ]
      ]
    },
    "en": {
      "highlights": "See the coastline from land and leave time to return to the main road before dark.",
      "route": [
        "Drive to Way Hawang village, Kaur",
        "Follow the beach signage and select a stopping point on land"
      ],
      "photo": "Frame the coast from dry ground without blocking vehicles or beach access.",
      "faq": [
        [
          "How do I find the beach approach?",
          "Look for Way Hawang village and a beach sign bearing the same name."
        ]
      ]
    },
    "mapSearch": {
      "name": "Pantai Way Hawang",
      "address": "Desa Way Hawang, Kabupaten Kaur, Bengkulu"
    }
  },
  "pantai-laguna": {
    "id": {
      "highlights": "Gunakan nama Laguna Samudera untuk mengenali tujuan di pesisir selatan Kaur.",
      "route": [
        "Pilih hasil peta bernama Pantai Laguna Samudera di Kabupaten Kaur",
        "Tentukan titik berhenti sebelum berjalan melihat pesisir"
      ],
      "photo": "Ambil foto garis air dari darat sebelum kembali ke jalan utama.",
      "faq": [
        [
          "Nama apa yang muncul di Google Maps?",
          "Daftar yang ditautkan memakai nama Pantai Laguna Samudera."
        ]
      ]
    },
    "en": {
      "highlights": "Use the name Laguna Samudera to identify this stop on the southern Kaur coast.",
      "route": [
        "Choose the Pantai Laguna Samudera listing in Kaur Regency",
        "Decide where to stop before walking to see the coast"
      ],
      "photo": "Photograph the waterline from land before returning to the main road.",
      "faq": [
        [
          "What name appears on Google Maps?",
          "The linked listing uses the name Pantai Laguna Samudera."
        ]
      ]
    },
    "mapSearch": {
      "name": "Pantai Laguna Samudera",
      "address": "Kabupaten Kaur, Bengkulu"
    }
  },
  "tugu-pers": {
    "id": {
      "highlights": "Bentuk mata pena dan relief Rafflesia adalah dua detail yang bisa dibaca dari luar bundaran.",
      "route": [
        "Mulai dari Tapak Paderi",
        "Pilih trotoar yang menghadap bundaran sebelum meneruskan perjalanan ke Kampung Cina"
      ],
      "photo": "Gunakan zoom dari trotoar untuk menangkap relief tanpa masuk ke lalu lintas.",
      "faq": [
        [
          "Dari mana bentuk mata pena paling aman dilihat?",
          "Gunakan trotoar yang menghadap bundaran."
        ]
      ]
    },
    "en": {
      "highlights": "The pen-nib shape and Rafflesia relief are two details to look for from outside the roundabout.",
      "route": [
        "Start at Tapak Paderi",
        "Use the pavement facing the roundabout before continuing to Chinatown"
      ],
      "photo": "Use zoom from the pavement to pick out the relief without stepping into traffic.",
      "faq": [
        [
          "Where can I safely see the pen-nib shape?",
          "Use the pavement facing the roundabout."
        ]
      ]
    }
  },
  "lapangan-merdeka": {
    "id": {
      "highlights": "Balai Raya Semarak memberi patokan untuk memahami hubungan alun-alun dengan bangunan kota di sekitarnya.",
      "route": [
        "Datang dari sisi Jalan Ahmad Yani yang terbuka",
        "Gunakan lapangan sebagai jeda sebelum meneruskan perjalanan ke Jalan Veteran"
      ],
      "photo": "Bingkai lapangan dan Balai Raya Semarak dari tepi alun-alun.",
      "faq": [
        [
          "Apa patokan untuk memastikan alun-alun yang benar?",
          "Cari ruang terbuka yang menghadap Balai Raya Semarak."
        ]
      ]
    },
    "en": {
      "highlights": "Balai Raya Semarak is a landmark for seeing how the square relates to the surrounding civic buildings.",
      "route": [
        "Approach from the open Jalan Ahmad Yani side",
        "Pause at the square before continuing towards Jalan Veteran"
      ],
      "photo": "Frame the square and Balai Raya Semarak from the edge of the open space.",
      "faq": [
        [
          "What landmark confirms I am at the right square?",
          "Look for the open space facing Balai Raya Semarak."
        ]
      ]
    }
  },
  "gedung-pengadilan-kuno": {
    "id": {
      "highlights": "Fasad dua lantai memberi titik awal untuk membaca riwayat gedung sebagai kantor pemerintahan dan pengadilan Landraat.",
      "route": [
        "Masuk ke kawasan Kampung Cina dari jalan umum",
        "Berhenti di depan fasad sebelum menuju Gudang Garam Lama"
      ],
      "photo": "Ambil foto dari trotoar untuk memasukkan kedua lantai dalam satu bingkai.",
      "faq": [
        [
          "Apa yang membedakan gedung ini dari gudang di sebelahnya?",
          "Gedung ini pernah dipakai sebagai pengadilan; gudang garam mempunyai fungsi penyimpanan."
        ]
      ]
    },
    "en": {
      "highlights": "The two-storey facade is a starting point for understanding the building’s past as a municipal office and Landraat court.",
      "route": [
        "Enter Chinatown via the public street",
        "Pause in front of the facade before continuing to the Old Salt Warehouse"
      ],
      "photo": "Shoot from the pavement to include both storeys in the frame.",
      "faq": [
        [
          "How does it differ from the warehouse next door?",
          "This building served as a court; the salt warehouse was used for storage."
        ]
      ]
    }
  },
  "gudang-garam-lama": {
    "id": {
      "highlights": "Lihat posisi gudang garam di sisi gedung pengadilan untuk memahami pemisahan fungsi penyimpanan dan pemerintahan di kota lama.",
      "route": [
        "Gunakan Gedung Pengadilan Kuno sebagai patokan",
        "Amati bangunan di sebelahnya dari ruang publik"
      ],
      "photo": "Masukkan tepi gedung pengadilan dalam bingkai bila sudut dari jalan memungkinkan.",
      "faq": [
        [
          "Apakah ini gudang candu lama?",
          "Catatan sejarah membedakan gudang garam dari gudang candu di sisi lain gedung pengadilan."
        ]
      ]
    },
    "en": {
      "highlights": "Look at the salt warehouse beside the courthouse to see how storage and civic functions occupied separate buildings in the old town.",
      "route": [
        "Use the Old Courthouse as your landmark",
        "View the neighbouring building from public space"
      ],
      "photo": "Include the edge of the courthouse in the frame when the street viewpoint allows.",
      "faq": [
        [
          "Is this the former opium store?",
          "The local history distinguishes the salt warehouse from the opium store on the other side of the courthouse."
        ]
      ]
    }
  }
};
