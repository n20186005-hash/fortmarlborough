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
};
