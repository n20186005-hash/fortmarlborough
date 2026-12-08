const xtra = "https://www.google.com/travel/hotels/entity/CgoIj-2Mv4zz6fEzEAE?ts=CAEaBAoCGgAqBAoAGgA";
const sinar = "https://www.google.com/travel/hotels/entity/ChoI3paVvtrpku6cARoNL2cvMTFjbGxnbWQxZBAB";
export const ratings: Record<string, { score: number; count: number; source: string; publisher?: string; snapshot?: string }> = {
  "pantai-tapak-paderi": { score: 4.4, count: 459, source: xtra },
  "museum-bengkulu": { score: 4.5, count: 368, source: xtra },
  "rumah-fatmawati": { score: 4.7, count: 1286, source: xtra },
  "tugu-thomas-parr": { score: 4.3, count: 486, source: xtra },
  "danau-dendam-tak-sudah": { score: 4.2, count: 349, source: xtra },
  "pantai-pasir-putih": { score: 4.5, count: 2537, source: xtra },
  "pantai-berkas": { score: 4.6, count: 175, source: sinar },
  "pantai-sungai-suci": { score: 4.6, count: 406, source: sinar },
  "makam-inggris": { score: 4.2, count: 37, source: "https://wanderlog.com/place/details/599475/the-british-colonial-cemetery", publisher: "Wanderlog" },
  "pantai-panjang": { score: 4.4, count: 8462, source: xtra },
  "pantai-jakat": { score: 4.2, count: 613, source: xtra },
  "pulau-tikus": { score: 4.4, count: 227, source: "https://locy.app/ms/guides/bengkulu/places/tikus-island/", publisher: "Locy" },
  "bukit-kaba": { score: 4.6, count: 442, source: "https://www.google.co.id/travel/hotels/entity/CgwI-ezvparmpfdWGgAQAQ" },
  "suban-air-panas": { score: 4.3, count: 2228, source: "https://www.google.co.id/travel/hotels/entity/CgoI3rvC_4rPs9gOEAE" },
  "danau-mas-harun-bastari": { score: 4.2, count: 1316, source: "https://www.google.co.id/travel/hotels/entity/CgoI3rvC_4rPs9gOEAE" },
  "air-terjun-palak-siring": { score: 4.4, count: 514, source: "https://apabuka.com/place/palak-siring-kemumu", publisher: "ApaBuka", snapshot: "2022-08-25" },
  "pantai-linau": { score: 4.5, count: 679, source: "https://wanderlog.com/place/details/561426/pantai-linau", publisher: "Wanderlog" },
  "pantai-way-hawang": { score: 4.5, count: 76, source: "https://apabuka.com/place/pantai-way-hawang", publisher: "ApaBuka", snapshot: "2022-08-27" },
  "pantai-laguna": { score: 4.5, count: 677, source: "https://www.google.com/maps/place/Pantai+Laguna+Samudera/@-4.9159052,103.5332381,4788m/data=!3m2!1e3!4b1!4m6!3m5!1s0x2e37fffb7e6a511d:0x8f7b7bc7fdf83782!8m2!3d-4.9159053!4d103.5332381!16s%2Fg%2F11ckr6dk05", publisher: "Google Maps" },
  "sebelat": { score: 4.6, count: 52, source: "https://www.google.com/maps/place/PUSAT+LATIHAN+GAJAH+SEBLAT/@-3.1436486,101.7043071,1200m/data=!3m2!1e3!4b1!4m6!3m5!1s0x2e33c9a31773e5d5:0x24cd84d311339514!8m2!3d-3.143654!4d101.7068874!16s%2Fg%2F11jbdg7hg8!5m1!1e2", publisher: "Google Maps" },
  "air-terjun-pemandian-punai": { score: 5, count: 2, source: "https://www.google.com/maps/place/Air+terjun+pemandian+punai/@-3.508738,102.6936973,1199m/data=!3m2!1e3!4b1!4m6!3m5!1s0x2e312fb41330dc49:0x834b3a3c694f0f8a!8m2!3d-3.5087434!4d102.6962776!16s%2Fg%2F11k7kb96jt!5m1!1e2", publisher: "Google Maps" },
  "makam-sentot-alibasyah": { score: 4.2, count: 45, source: "https://www.google.com/maps/place/Makam+Sentot+Alibasyah/@-3.7889659,102.2608424,1199m/data=!3m2!1e3!4b1!4m6!3m5!1s0x2e36b0250a655725:0x1f91f6177db9bdcf!8m2!3d-3.7889713!4d102.2634227!16s%2Fg%2F11cjh_tb_d!5m1!1e2", publisher: "Google Maps" },
  "makam-karabela": { score: 5, count: 2, source: "https://www.google.com/maps/place/Makam+Karbala+-+Imam+Senggolo+(Syeikh+Burhanuddin)+Tabut+Bengcoolen/@-3.8000282,102.2781852,1199m/data=!3m2!1e3!4b1!4m6!3m5!1s0x2e36b1003e598b31:0x9b946c2e9149780!8m2!3d-3.8000336!4d102.2807655!16s%2Fg%2F11ntdgfyzn!5m1!1e2", publisher: "Google Maps" },
  "muara-jenggalu": { score: 5, count: 1, source: "https://www.google.com/maps/place/Muara+jenggalu/data=!4m7!3m6!1s0x2e36bb0050aa2fd9:0xd972dfb1c26df3a5!8m2!3d-3.8520183!4d102.3019926!16s%2Fg%2F11nbtpsz14!19sChIJ2S-qUAC7Ni4RpfNtwrHfctk", publisher: "Google Maps" },
};

export const visits: Record<string, { id: string; en: string; source: string }> = {
  "pantai-tapak-paderi": {
    id: "Dari benteng, turun ke sisi pesisir melalui koridor Jalan Bencoolen dan masuk lewat akses publik di Jalan Pantai Tapak Paderi.",
    en: "From the fort, head down toward the waterfront along the Jalan Bencoolen corridor and use the public approach on Jalan Pantai Tapak Paderi.",
    source: "https://peraturan.bpk.go.id/Download/181777/5694254.%20PERDA%20NO.%204%20TAHUN%202021%20ttg%20RENCANA%20TATA%20RUANG%20WILAYAH%20KOTA%20BENGKULU%202021%20-%202041%20oke-dikonversi%20%281%29-dikompresi.pdf#page=19",
  },
  "museum-bengkulu": {
    id: "Datang ke UPTD Museum Negeri Bengkulu di Jalan Pembangunan No. 8. Dinas Pendidikan dan Kebudayaan Provinsi Bengkulu mengelola museum milik pemerintah provinsi ini.",
    en: "Use the visitor approach at UPTD Museum Negeri Bengkulu, Jalan Pembangunan No. 8. The Bengkulu Province Education and Culture Office manages the provincially owned museum.",
    source: "https://museum.kemenbud.go.id/museum/profile/uptd%2Bmuseum%2Bnegeri%2Bbengkulu",
  },
  "makam-inggris": {
    id: "Dekati kompleks dari Jalan Veteran di Jitra. Bila gerbang tertutup, lihat dari jalan dan hubungi Dinas Pariwisata Kota Bengkulu, kontak yang tercantum di Sisparnas.",
    en: "Approach the cemetery on Jalan Veteran in Jitra. If the gate is closed, view it from the street and contact the Bengkulu City Tourism Office listed in Sisparnas.",
    source: "https://sisparnas.kemenpar.go.id/p/4471",
  },
  "air-terjun-palak-siring": {
    id: "Hubungi Kampung Wisata Kemumu di Jalan Jenderal A. Yani, Kelurahan Kemumu, untuk titik temu dan arah ke jalur. Direktori JaDESTA mencantumkan harga mulai Rp5.000.",
    en: "Contact Kampung Wisata Kemumu on Jalan Jenderal A. Yani, Kemumu, for the meeting point and trail approach. The JaDESTA listing quotes prices from Rp5,000.",
    source: "https://jadesta.kemenpar.go.id/atraksi/air_terjun_palak_siring",
  },
  "danau-mas-harun-bastari": {
    id: "Arahkan kendaraan ke Karang Jaya, Selupu Rejang, untuk mencapai sisi danau.",
    en: "Head to Karang Jaya, Selupu Rejang, for access to the lake.",
    source: "https://commons.wikimedia.org/wiki/File:Danau_Mas_Harun_Bastari_-_Selupu_Rejang,_Rejang_Lebong,_BK_(20_July_2020).jpg",
  },
  "pantai-sungai-suci": {
    id: "Gunakan Desa Pasar Pedati, Kecamatan Pondok Kelapa, sebagai patokan menuju akses pantai.",
    en: "Use Pasar Pedati village, Pondok Kelapa district, as your landmark for the beach approach.",
    source: "https://www.detik.com/sumbagsel/wisata/d-8248382/serunya-berswafoto-di-pantai-sungai-suci-bengkulu-mirip-tanah-lot-bali",
  },
  "pantai-linau": {
    id: "Gunakan Desa Linau, Kabupaten Kaur, sebagai patokan turun dari jalan utama.",
    en: "Use Linau village, Kaur Regency, to identify the turn from the main road.",
    source: "https://sisparnas.kemenpar.go.id/p/6108",
  },
  "pantai-way-hawang": {
    id: "Arahkan kendaraan ke Desa Way Hawang, Kabupaten Kaur, lalu cari penanda pantai dengan nama yang sama.",
    en: "Drive to Way Hawang village in Kaur Regency and look for the beach sign bearing the same name.",
    source: "https://sisparnas.kemenpar.go.id/p/6106",
  },
  "bungker-kampung-klawi": {
    id: "Pin menunjuk Bunker Kampung Klawi 1 dalam daftar cagar budaya. Pintu barat tertutup tanah; amati dari jalan umum.",
    en: "The pin marks Bunker Kampung Klawi 1 in the heritage register. Its west entrance is blocked by earth, so view it from the public road.",
    source: "https://budaya.data.kemdikbud.go.id/cagarbudaya/objek/KB001540",
  },
  "bungker-sukamerindu": {
    id: "Pin menunjuk Bunker Sukamerindu 1 dalam daftar cagar budaya. Struktur berada di kebun warga; tetap di ruang publik dan mintalah izin sebelum memasuki lahan.",
    en: "The pin marks Bunker Sukamerindu 1 in the heritage register. The structure is on a privately owned coconut plot. Stay in public areas and ask permission before entering the property.",
    source: "https://budaya.data.kemdikbud.go.id/cagarbudaya/objek/KB001543",
  },
};

export const mapPins: Record<string, string> = {
  "bungker-kampung-klawi": "https://www.google.com/maps/search/?api=1&query=-3.781394,102.266764",
  "bungker-sukamerindu": "https://www.google.com/maps/search/?api=1&query=-3.783635,102.269223",
  "goa-kacamata": "https://www.google.com/maps/place/V5PP%2B79F,+Lebong+Tambang,+Kec.+Lebong+Utara,+Kabupaten+Lebong,+Bengkulu,+Indonesia/data=!4m5!3m4!1s0x2e317bc2e473254b:0x19d2343a541851a1!8m2!3d-3.1143125!4d102.1859219",
};
