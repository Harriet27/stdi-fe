"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Building2,
  ChevronDown,
  MapPin,
  MessageCircle,
  RotateCcw,
  Search,
  Sparkles,
  UserCheck,
  Users,
  X,
} from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";

export interface ViharaRecord {
  id: number;
  no: number;
  namaVihara: string;
  smb: string | null;
  alamat: string;
  pengurus: string | null;
  noWa: string | null;
  kota: string;
  kepalaVihara: string | null;
}

export const VIHARA_LIST: ViharaRecord[] = [
  {
    id: 1,
    no: 1,
    namaVihara: "Wisma Samana",
    smb: null,
    alamat:
      "Jl. Raya Uluwatu Jl. Pura Masuka Gg. Jepun, Ungasan, South Kuta, Badung Regency, Bali 80361",
    pengurus: "Winda",
    noWa: "85881269015",
    kota: "Bali",
    kepalaVihara: "YM. Bhikkhu Kamsai Sumano Mahathera",
  },
  {
    id: 2,
    no: 2,
    namaVihara: "Pusat Meditasi Vipassana Graha",
    smb: null,
    alamat:
      "Jalan Kolonel Masturi No. 69 Desa Sukajaya, kecamatan Lembang, Kabupaten Bandung Barat, Jawa Barat 40391",
    pengurus: "Ling Ling",
    noWa: "818427058",
    kota: "Bandung",
    kepalaVihara: "YM. Bhikkhu Wongsin Labhiko Mahathera",
  },
  {
    id: 3,
    no: 3,
    namaVihara: "Cetiya Bangka Dhammaram",
    smb: null,
    alamat:
      "Jl RE Martadinata No.104.Kel Gedung Nasional.Kec Taman Sari.Pangkalpinang",
    pengurus: "Bu Tuti / Toto",
    noWa: "816850560/ +62 812 7177077",
    kota: "Bangka",
    kepalaVihara: "YM. Bhikkhu Mahavirat Mahathera",
  },
  {
    id: 4,
    no: 4,
    namaVihara: "Vihara Jaya manggala",
    smb: "SMB PUNNAMANGGALA",
    alamat:
      "Dusun Sidomukti, Yosomulyo, Kec. Gambiran, Kabupaten Banyuwangi, Jawa Timur",
    pengurus: null,
    noWa: null,
    kota: "Banyuwangi",
    kepalaVihara: "YM. Bhikkhu Kalyanadhammo",
  },
  {
    id: 5,
    no: 5,
    namaVihara: "Vihara Dhamma Karuna",
    smb: "SMB DHAMMA KARUNA",
    alamat: "Sumberrejo, Wringin Agung, Kec. Gambiran, Kabupaten Banyuwangi",
    pengurus: null,
    noWa: null,
    kota: "Banyuwangi",
    kepalaVihara: "YM. Bhikkhu Kalyanadhammo",
  },
  {
    id: 6,
    no: 6,
    namaVihara: "Vihara Buddha Jayanti",
    smb: "SMB BUDDHA JAYANTI",
    alamat: "Pesawahan, Cluring, Kec. Cluring, Kabupaten Banyuwangi",
    pengurus: null,
    noWa: null,
    kota: "Banyuwangi",
    kepalaVihara: "YM. Bhikkhu Kalyanadhammo",
  },
  {
    id: 7,
    no: 7,
    namaVihara: "Vihara Jati Dhamma Loka",
    smb: "SMB JATI DHAMMA LOKA",
    alamat: "Kutorejo, Kalipait, Kec. Tegaldlimo, Kabupaten Banyuwangi,",
    pengurus: null,
    noWa: null,
    kota: "Banyuwangi",
    kepalaVihara: "YM. Bhikkhu Kalyanadhammo",
  },
  {
    id: 8,
    no: 8,
    namaVihara: "Pondok Meditasi Asri Jakasampurna",
    smb: null,
    alamat:
      "Assyafiiyah Gg. Bugis No.100, RT.06/RW.21, Kampung Dua, Jakasampurna, Kec. Bekasi Barat, Kota Bekasi, Jawa Barat 17145",
    pengurus: "Yenny",
    noWa: "811969109",
    kota: "Bekasi",
    kepalaVihara: "YM. Bhikkhu Tawatchai (Tawan)",
  },
  {
    id: 9,
    no: 9,
    namaVihara: "Vihara Buddha Jayanti",
    smb: null,
    alamat: "Jalan, Pusaka Rakyat, Tarumajaya, Bekasi Regency",
    pengurus: "Rasna",
    noWa: null,
    kota: "Bekasi",
    kepalaVihara: "YM. Bhikkhu Apinan",
  },
  {
    id: 10,
    no: 10,
    namaVihara: "Pusdiklat Buddha Belitung",
    smb: null,
    alamat: "Tanjung Pandan , Paal Satu kabupatem belitung",
    pengurus: "call centre / Alissa",
    noWa: "877775900",
    kota: "Belitung",
    kepalaVihara: "YM. Bhikkhu Dhammavuddho",
  },
  {
    id: 11,
    no: 11,
    namaVihara: "Vihara Mahavirya Arama",
    smb: null,
    alamat: "Jl. Raya puncak 56-1A kp Gadog, Pandan sari, Ciawi , Bogor",
    pengurus: "Margo",
    noWa: "811898887",
    kota: "Bogor",
    kepalaVihara: "YM. Bhikkhu Subin Mahathera",
  },
  {
    id: 12,
    no: 12,
    namaVihara: "Pondok Pelangi 1 dan 2",
    smb: null,
    alamat: "Mega Mendung",
    pengurus: "Windah",
    noWa: "85881269015",
    kota: "Bogor",
    kepalaVihara: "YM. Bhikkhu Kamsai Sumano Mahathera",
  },
  {
    id: 13,
    no: 13,
    namaVihara: "Santi Sukha Arama",
    smb: null,
    alamat: "Desa Barengkok, Kecamatan Tenjo Parung Panjang Bogor",
    pengurus: "Meichi Beng",
    noWa: null,
    kota: "Bogor",
    kepalaVihara: "YM. Bhikkhu Athakovido",
  },
  {
    id: 14,
    no: 14,
    namaVihara: "Vihara Indonesia Bodhgaya",
    smb: null,
    alamat: "Sujata By Pass Road , Bodhgaya Gaya Bihar pin 823231, India",
    pengurus: "Johan",
    noWa: "87885883357",
    kota: "India",
    kepalaVihara: "YM. Bhikkhu Jok Kwi Saccananno",
  },
  {
    id: 15,
    no: 15,
    namaVihara: "Vihara Buddha Dharma Citaviriyo",
    smb: "SMB BUDDHA DHARMA CITAVIRIYO",
    alamat:
      "Komplek TOHO blok N1-N3, RT.1/RW.3, Kamal Muara, Kec. Penjaringan, Kota Jkt Utara, Daerah Khusus Ibukota Jakarta 14470",
    pengurus: "Budi",
    noWa: "816816189",
    kota: "Jakarta",
    kepalaVihara: "YM. Bhikkhu Rungdet",
  },
  {
    id: 16,
    no: 16,
    namaVihara: "Cetiya Pannasikkha",
    smb: "SMB PANNASIKKHA",
    alamat:
      "Ruko Mutiara taman palem blok A3 no 11 & 15, Cengkareng, Jakbar",
    pengurus: "Susy",
    noWa: "87881412986",
    kota: "Jakarta",
    kepalaVihara: "YM. Bhikkhu Dhammavuddho",
  },
  {
    id: 17,
    no: 17,
    namaVihara: "Vihara Samakhidam",
    smb: "SMB SAMAKHIDHAM",
    alamat: "Taman palem lestari, blok C 11 No.19, Cengkareng, Jakarta barat",
    pengurus: "Siti",
    noWa: "8197878998",
    kota: "Jakarta",
    kepalaVihara: "YM. Bhikkhu Kamsai Sumano Mahathera",
  },
  {
    id: 18,
    no: 18,
    namaVihara: "Vihara Buddha Metta Arama",
    smb: "SMB BUDDHA METTA ARAMA",
    alamat: "Jalan Terusan Lembang no D59, Menteng Jakarta Pusat",
    pengurus: "Ko Kimling",
    noWa: "82113626546",
    kota: "Jakarta",
    kepalaVihara: "YM. Bhikkhu Kamsai Sumano Mahathera",
  },
  {
    id: 19,
    no: 19,
    namaVihara: "Cetiya Tiratana Parami",
    smb: null,
    alamat:
      "Jl. Gading Kirana Utara F10 N0. 9, RT.11/RW.8, West Kelapa Gading, Kelapa Gading, North Jakarta City, Jakarta 14240",
    pengurus: "Helen",
    noWa: "817779398",
    kota: "Jakarta",
    kepalaVihara: "YM. Bhikkhu Khampun Mahathera",
  },
  {
    id: 20,
    no: 20,
    namaVihara: "Cetiya Davaravati",
    smb: null,
    alamat: "Roxy",
    pengurus: "Afu",
    noWa: "81808099833",
    kota: "Jakarta",
    kepalaVihara: "YM. Bhikkhu Kamsai Sumano Mahathera",
  },
  {
    id: 21,
    no: 21,
    namaVihara: "Vihara Vimuttara Jambi",
    smb: "SMB VIMUTTARA",
    alamat:
      "Jalan Hayam Wuruk Lorong Teratai No. 6-7 RT.035 RW.00, Kelurahan Jelutung, Kecamatan Jelutung, Jambi 36136",
    pengurus: "Widya",
    noWa: "811743595",
    kota: "Jambi",
    kepalaVihara: null,
  },
  {
    id: 22,
    no: 22,
    namaVihara: "Vihara Eka Dhamma Loka",
    smb: "SMB EKA DHAMMA LOKA",
    alamat: "Kunir Rt 03/01 Keling ,Jepara.",
    pengurus: null,
    noWa: null,
    kota: "Jepara",
    kepalaVihara: "YM. Bhikkhu Yatiko",
  },
  {
    id: 23,
    no: 23,
    namaVihara: "Vihara Giri Dhamma santi",
    smb: null,
    alamat: "Kunir, Rt 02/01 Keling ,Jepara.",
    pengurus: null,
    noWa: null,
    kota: "Jepara",
    kepalaVihara: "YM. Bhikkhu Yatiko",
  },
  {
    id: 24,
    no: 24,
    namaVihara: "Vihara Loka Dhamma Cakka 2",
    smb: null,
    alamat: "(Ds.tunahan RT.16/05 kec.keling kab Jepara Jawa tengah)",
    pengurus: null,
    noWa: null,
    kota: "Jepara",
    kepalaVihara: "YM. Bhikkhu Yatiko",
  },
  {
    id: 25,
    no: 25,
    namaVihara: "Pondok Meditasi Bhante Win Borobudur",
    smb: null,
    alamat:
      "Jl. Klangon no. 3 Rt 1 Rw 5 Dusun, Gg. Barepan, Dusun 2, Wanurejo, Borobudur, Magelang, jateng 56553",
    pengurus: "Dedy",
    noWa: "81328187778",
    kota: "Magelang",
    kepalaVihara: "YM. Bhikkhu Wongsin Labhiko Mahathera",
  },
  {
    id: 26,
    no: 26,
    namaVihara: "Vihara Dhammadipa Manado",
    smb: "SMB DHAMMADIPA MANADO",
    alamat:
      "Jl. Sudirman No. 52 Kel. Lawangirung Kec. Wenang Kota Manado-Sulawesi Utara",
    pengurus: "Virya",
    noWa: "81243588925",
    kota: "Manado",
    kepalaVihara: "YM. Bhikkhu Cittasanto",
  },
  {
    id: 27,
    no: 27,
    namaVihara: "Cetiya Labhiko Medan",
    smb: null,
    alamat:
      "Jl aksara baru, komplek ruko aksara baru 1 blok c no 185 Kode pos 20231 Percut sei tuan Medan, sumatra utara",
    pengurus: "Cristin / Hardy",
    noWa: "85362010001 / +62 811-644-141",
    kota: "Medan",
    kepalaVihara: "YM. Bhikkhu Maha Natapong Mahathera",
  },
  {
    id: 28,
    no: 28,
    namaVihara: "Kebun Persahabatan Puwakarta",
    smb: null,
    alamat:
      "Jl. Kapten Halim, Salam Mulya, Pd. Salam, Kabupaten Purwakarta, Jawa Barat",
    pengurus: "Winda",
    noWa: "85881269015",
    kota: "Puwakarta",
    kepalaVihara: "YM. Bhikkhu Kamsai Sumano Mahathera",
  },
  {
    id: 29,
    no: 29,
    namaVihara: "Vihara Viriya Dhamma",
    smb: "SMB VIRIYA DHAMMA",
    alamat: "semarang, getasan, sumogawe, wates",
    pengurus: null,
    noWa: null,
    kota: "Semarang",
    kepalaVihara: null,
  },
  {
    id: 30,
    no: 30,
    namaVihara: "Cetiya Dharmawidya",
    smb: null,
    alamat:
      "Jl. Iskandar Muda No. 90 , sewan Rawa Kucing ( Area Sekolah Dharma Widya )",
    pengurus: "Hendrik",
    noWa: "83898400408",
    kota: "Sewan",
    kepalaVihara: "YM. Bhikkhu Kamsai Sumano Mahathera",
  },
  {
    id: 31,
    no: 31,
    namaVihara: "Cetiya Brahmavihara",
    smb: null,
    alamat:
      "Jl. H. Moh. Radi No.90, Sodong, Tigaraksa Kec., Tangerang, Banten 15720",
    pengurus: null,
    noWa: null,
    kota: "Sodong",
    kepalaVihara: "YM. Bhikkhu Kosalo",
  },
  {
    id: 32,
    no: 32,
    namaVihara: "Cetiya Dhammadayada.",
    smb: null,
    alamat: "Kp. Nagrog, Ds. Curug Wetan No.29. Kabupaten Tangerang, 15810",
    pengurus: "Jessica",
    noWa: "82111114758",
    kota: "Tangerang",
    kepalaVihara: "YM. Bhikkhu Kamsai Sumano Mahathera",
  },
  {
    id: 33,
    no: 33,
    namaVihara: "Vihara Siddharta",
    smb: "SMB CHOTTIPANO",
    alamat:
      "Jln Manunggal V no 22. Perigi baru Kec . Pondok Aren. Tanggerang selatan. Prov .Banten",
    pengurus: "call centre",
    noWa: "87777216915",
    kota: "Tangerang",
    kepalaVihara: "YM. Bhikkhu Abhipunno Thera",
  },
  {
    id: 34,
    no: 34,
    namaVihara: "Cetiya Amaravati",
    smb: "SMB PATAKHANANDA",
    alamat:
      "Jln. Otista Gang Setia Simpati 1 Nomor 2 Rt. 001 / Rw. 008 Kel. Gerendeng Kec. Karawaci Tangerang",
    pengurus: "Loli Tan",
    noWa: "87780466726",
    kota: "Tangerang",
    kepalaVihara: null,
  },
  {
    id: 35,
    no: 35,
    namaVihara: "Cetiya Mahakusala Poris",
    smb: null,
    alamat: "Ruko Paradise 3 Blok B2 No 1, Tangerang",
    pengurus: "Suryana",
    noWa: "87781131678",
    kota: "Tangerang",
    kepalaVihara: "YM. Bhikkhu woraphol",
  },
  {
    id: 36,
    no: 36,
    namaVihara: "Cetiya Buddha Jaya Manggala",
    smb: null,
    alamat:
      "Jl. Gading Golf Boulevard, Ruko Crystal 1 Jl. Boulevard Raya Gading Serpong No.27, West Pakulonan, Tangerang Regency, Banten",
    pengurus: "Winarni / Cin Oi",
    noWa: "8161836821",
    kota: "Tangerang",
    kepalaVihara: "YM. Bhikkhu Prasan Mahathera",
  },
  {
    id: 37,
    no: 37,
    namaVihara: "Nekkhama Forest Meditation Centre",
    smb: null,
    alamat: "Sodong , Tigaraksa . kecamatan Tangerang Banten 15720",
    pengurus: null,
    noWa: null,
    kota: "Tangerang",
    kepalaVihara: "YM. Bhikkhu Kosalo Thera",
  },
  {
    id: 38,
    no: 38,
    namaVihara: "Vihara Sangha Metta Arama",
    smb: null,
    alamat: "Dsn cendono Ds getas",
    pengurus: "Ketua parwoto, wakil yahman",
    noWa: "085325987970",
    kota: "Temanggung",
    kepalaVihara: "YM. Bhikkhu Chandasilo",
  },
  {
    id: 39,
    no: 39,
    namaVihara: "Geblog",
    smb: null,
    alamat: "Dusun Geblok, DS. Tlogoungu, Temanggung",
    pengurus: "Suminto",
    noWa: "082137932663",
    kota: "Temanggung",
    kepalaVihara: "YM. Bhikkhu Chandasilo",
  },
  {
    id: 40,
    no: 40,
    namaVihara: "Vihara Sasana Bumi",
    smb: "SMB SASANA BUMI",
    alamat: "Dsn carikan Ds jumo",
    pengurus: "ramelan",
    noWa: "82324101140",
    kota: "Temanggung",
    kepalaVihara: "YM. Bhikkhu Chandasilo",
  },
  {
    id: 41,
    no: 41,
    namaVihara: "Vihara Dhamma viriya",
    smb: "SMB DHAMMA VIRIYA",
    alamat: "Dsn kalisat desa kalimanggis",
    pengurus: "kabul",
    noWa: "081249176656",
    kota: "Temanggung",
    kepalaVihara: "YM. Bhikkhu Chandasilo",
  },
  {
    id: 42,
    no: 42,
    namaVihara: "Vihara Buddha santi",
    smb: null,
    alamat: "Dsn ngasalan Ds getas",
    pengurus: "suradi",
    noWa: "82327902385",
    kota: "Temanggung",
    kepalaVihara: "YM. Bhikkhu Chandasilo",
  },
  {
    id: 43,
    no: 43,
    namaVihara: "Vihara Dhammalaksana",
    smb: null,
    alamat: "Dsn : Bugen Ds Geblog",
    pengurus: "Suyadi Suryaputra",
    noWa: "085292943739/ 081227131728.",
    kota: "Temanggung",
    kepalaVihara: "YM. Bhikkhu Subhacaro",
  },
  {
    id: 44,
    no: 44,
    namaVihara: "Vihara Dhamma wirya adiguna",
    smb: "SMB DHAMMA WIRYA ADIGUNA",
    alamat: "Dsn : Joho Ds Gandon",
    pengurus: "Budiyono",
    noWa: "085290663735 / 085228109511.",
    kota: "Temanggung",
    kepalaVihara: "YM. Bhikkhu Subhacaro",
  },
  {
    id: 45,
    no: 45,
    namaVihara: "Vihara Buddha Gaya",
    smb: "SMB BUDDHA GAYA",
    alamat: "Dsn batur Ds kaloran",
    pengurus: "Wariyadi",
    noWa: "83872578191",
    kota: "Temanggung",
    kepalaVihara: "YM. Bhikkhu Subhacaro",
  },
  {
    id: 46,
    no: 46,
    namaVihara: "Wisma bhikkhu jaya vijaya",
    smb: "SMB BHIKKHU JAYA VIJAYA",
    alamat: "Dsn krajan Ds kalimanggis",
    pengurus: "hadi sukanto",
    noWa: "085695279196",
    kota: "Temanggung",
    kepalaVihara: "YM. Bhikkhu Subhacaro",
  },
  {
    id: 47,
    no: 47,
    namaVihara: "Vihara Dhamma kartika",
    smb: "SMB DHAMMA ABHISAMAYA",
    alamat: "Dsn : Gembeb Ds kaloran",
    pengurus: "Jumadi",
    noWa: "085742061142",
    kota: "Temanggung",
    kepalaVihara: "YM. Bhikkhu Thitasado Thera",
  },
  {
    id: 48,
    no: 48,
    namaVihara: "Vihara Dhamma surya putra",
    smb: "SMB DHAMMA SURYA PUTRA",
    alamat: "Dsn kebon dalem Ds kemiri",
    pengurus: "siswohadicarito",
    noWa: "081390571175",
    kota: "Temanggung",
    kepalaVihara: "YM. Bhikkhu Thitasado Thera",
  },
  {
    id: 49,
    no: 49,
    namaVihara: "Vihara Dhamma gayasih",
    smb: "SMB DHAMMA GAYASIH",
    alamat: "Dsn nglarangan Ds getas",
    pengurus: "wargino/bowo",
    noWa: "082146482463/081215696669",
    kota: "Temanggung",
    kepalaVihara: "YM. Bhikkhu Thitasado Thera",
  },
  {
    id: 50,
    no: 50,
    namaVihara: "Vihara Siripiya Khanti Manggala",
    smb: null,
    alamat: "Dsn pringkudo Ds kalimanggis",
    pengurus: "Pariyanto",
    noWa: "085223570105",
    kota: "Temanggung",
    kepalaVihara: "YM. Bhikkhu Thitasado Thera",
  },
  {
    id: 51,
    no: 51,
    namaVihara: "Vihara Budhi daya",
    smb: "SMB BUDHI DAYA",
    alamat: "Dsn jlegong",
    pengurus: "suyitno",
    noWa: "081227795909",
    kota: "Temanggung",
    kepalaVihara: "YM. Bhikkhu Thitasado Thera",
  },
  {
    id: 52,
    no: 52,
    namaVihara: "Vihara viriya dhamma santi",
    smb: "SMB SAVAKA BUDDHA VIRIYA",
    alamat:
      "Jl. Selangu, Rt. 04, Dsn. Otak Lendang, Ds. Akar-akar, Kec. Bayan, Kab. Lombok Utara, Kode Pos 83354.",
    pengurus:
      "1. Romo Pandita Melti/Padipadharo. 2. Upacarika Suparman/Gandha metta 3. Upacarika Astawadi dan 4. Upacarika Metta Rosalina.",
    noWa: null,
    kota: "Lombok",
    kepalaVihara: null,
  },
  {
    id: 53,
    no: 53,
    namaVihara: "Vihara Dhammasala Metta Gotami",
    smb: "SMB METTA GOTAMI",
    alamat: "Cijantra, Pagedangan, Tangerang Regency, Banten 15336",
    pengurus: null,
    noWa: null,
    kota: "Tangerang",
    kepalaVihara: null,
  },
  {
    id: 54,
    no: 54,
    namaVihara: "Vihara Dharma Chandra Kwan Tee Bio",
    smb: null,
    alamat:
      "tegal Alur, Kec. Kalideres, Kota Jakarta Barat, Daerah Khusus Ibukota Jakarta 11820",
    pengurus: null,
    noWa: null,
    kota: "Jakarta",
    kepalaVihara: null,
  },
  {
    id: 55,
    no: 55,
    namaVihara: "Vihara Sangha Metta Arama (Bogor)",
    smb: null,
    alamat: "tonjong, Tajur Halang, Bogor Regency, West Java 16320",
    pengurus: null,
    noWa: null,
    kota: "Bogor",
    kepalaVihara: null,
  },
  {
    id: 56,
    no: 56,
    namaVihara: "Buddhist Meditation Center (BMC)",
    smb: null,
    alamat: "Komp. Asia Mega Mas Blok P No.16, Medan, Sumatera Utara",
    pengurus: null,
    noWa: null,
    kota: "Medan",
    kepalaVihara: "YM. Bhikkhu Thitasado",
  },
  {
    id: 57,
    no: 57,
    namaVihara: "Cetiya Attha Naga Vimutti",
    smb: null,
    alamat:
      "Tj. Burung, Kandang Genteng, Tj. Burung, Kec. Teluknaga, Kabupaten Tangerang, Banten 15510",
    pengurus: null,
    noWa: null,
    kota: "Tangerang",
    kepalaVihara: "YM. Bhikkhu Rungdet",
  },
  {
    id: 58,
    no: 58,
    namaVihara: "Vihara Cycloop",
    smb: null,
    alamat:
      "Jl. Youmakhe, Hinekombe, Kec. Sentani, Kabupaten Jayapura, Papua 99352",
    pengurus: null,
    noWa: null,
    kota: "Papua",
    kepalaVihara: "YM. Bhikkhu Kittipanno",
  },
  {
    id: 59,
    no: 59,
    namaVihara: "Vihara Dhamma Metta Arama",
    smb: null,
    alamat: "Pekan Baru",
    pengurus: null,
    noWa: null,
    kota: "Riau",
    kepalaVihara: null,
  },
  {
    id: 60,
    no: 20,
    namaVihara: "Cetiya Anathapindika",
    smb: "SMB KALA",
    alamat:
      "Ruko CBD Palm Blok C No.1, kel. Pegadungan, Kec. Kalideres, Jakarta Barat 11830",
    pengurus: "Romo Thio",
    noWa: "87740556558",
    kota: "Jakarta",
    kepalaVihara: "YM. Bhikkhu Abhasaro",
  },
];

interface DropdownOption {
  value: string;
  label: string;
  count: number;
}

interface SearchableDropdownProps {
  label: string;
  placeholder: string;
  allLabel: string;
  totalCount: number;
  options: DropdownOption[];
  value: string;
  onChange: (nextValue: string) => void;
}

function SearchableDropdown({
  label,
  placeholder,
  allLabel,
  totalCount,
  options,
  value,
  onChange,
}: SearchableDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const containerRef = useRef<HTMLDivElement | null>(null);

  const selectedOption = useMemo(
    () => options.find((opt) => opt.value === value) ?? null,
    [options, value]
  );

  const filteredOptions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter((opt) => opt.label.toLowerCase().includes(q));
  }, [options, query]);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
        setQuery("");
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const inputDisplayValue = isOpen
    ? query
    : selectedOption
    ? selectedOption.label
    : "";

  return (
    <div ref={containerRef} style={{ position: "relative", flex: "1 1 260px" }}>
      <label
        style={{
          display: "block",
          fontSize: "0.75rem",
          fontWeight: 700,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          color: "#64748b",
          marginBottom: "0.45rem",
        }}
      >
        {label}
      </label>

      <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
        <input
          type="text"
          role="combobox"
          aria-expanded={isOpen}
          aria-label={label}
          value={inputDisplayValue}
          placeholder={placeholder}
          onFocus={() => {
            setIsOpen(true);
            setQuery("");
          }}
          onChange={(e) => {
            setQuery(e.target.value);
            if (!isOpen) setIsOpen(true);
          }}
          style={{
            width: "100%",
            padding: "0.68rem 4.25rem 0.68rem 0.95rem",
            borderRadius: "12px",
            border: isOpen ? "1px solid #043b3b" : "1px solid #cbd5e1",
            backgroundColor: "#f8fafc",
            color: "#0f172a",
            fontSize: "0.9rem",
            fontWeight: value !== "Semua" && !isOpen ? 600 : 400,
            outline: "none",
            boxShadow: isOpen ? "0 0 0 3px rgba(4, 59, 59, 0.08)" : "none",
          }}
        />

        {value !== "Semua" && (
          <button
            type="button"
            aria-label={`Hapus filter ${label}`}
            onClick={(e) => {
              e.stopPropagation();
              onChange("Semua");
              setQuery("");
            }}
            style={{
              position: "absolute",
              right: "2.1rem",
              width: "1.45rem",
              height: "1.45rem",
              borderRadius: "9999px",
              border: "none",
              background: "#e2e8f0",
              color: "#334155",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
            }}
          >
            <X size={12} />
          </button>
        )}

        <button
          type="button"
          aria-label={`Buka daftar ${label}`}
          onClick={() => {
            setIsOpen((prev) => {
              const next = !prev;
              if (next) setQuery("");
              return next;
            });
          }}
          style={{
            position: "absolute",
            right: "0.55rem",
            width: "1.5rem",
            height: "1.5rem",
            border: "none",
            background: "transparent",
            color: "#64748b",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
          }}
        >
          <ChevronDown
            size={16}
            style={{
              transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
              transition: "transform 150ms ease",
            }}
          />
        </button>
      </div>

      {isOpen && (
        <div
          role="listbox"
          style={{
            position: "absolute",
            top: "calc(100% + 0.35rem)",
            left: 0,
            right: 0,
            maxHeight: "260px",
            overflowY: "auto",
            borderRadius: "14px",
            border: "1px solid #cbd5e1",
            backgroundColor: "#ffffff",
            boxShadow: "0 16px 36px rgba(15, 23, 42, 0.14)",
            zIndex: 30,
            padding: "0.35rem",
          }}
        >
          <button
            type="button"
            role="option"
            aria-selected={value === "Semua"}
            onClick={() => {
              onChange("Semua");
              setQuery("");
              setIsOpen(false);
            }}
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "0.55rem 0.75rem",
              borderRadius: "10px",
              border: "none",
              backgroundColor: value === "Semua" ? "#e6f2f1" : "transparent",
              color: value === "Semua" ? "#043b3b" : "#0f172a",
              fontWeight: value === "Semua" ? 700 : 500,
              fontSize: "0.86rem",
              textAlign: "left",
              cursor: "pointer",
            }}
          >
            <span>{allLabel}</span>
            <span
              style={{
                fontSize: "0.75rem",
                fontWeight: 700,
                padding: "0.1rem 0.45rem",
                borderRadius: "9999px",
                backgroundColor: "#f1f5f9",
                color: "#475569",
              }}
            >
              {totalCount}
            </span>
          </button>

          {filteredOptions.length === 0 ? (
            <div
              style={{
                padding: "0.85rem",
                fontSize: "0.84rem",
                color: "#64748b",
                textAlign: "center",
              }}
            >
              Tidak ada pilihan cocok untuk &ldquo;{query}&rdquo;
            </div>
          ) : (
            filteredOptions.map((opt) => {
              const isSelected = value === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => {
                    onChange(opt.value);
                    setQuery("");
                    setIsOpen(false);
                  }}
                  style={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "0.5rem",
                    padding: "0.55rem 0.75rem",
                    borderRadius: "10px",
                    border: "none",
                    backgroundColor: isSelected ? "#e6f2f1" : "transparent",
                    color: isSelected ? "#043b3b" : "#1e293b",
                    fontWeight: isSelected ? 700 : 500,
                    fontSize: "0.86rem",
                    textAlign: "left",
                    cursor: "pointer",
                  }}
                >
                  <span>{opt.label}</span>
                  <span
                    style={{
                      fontSize: "0.75rem",
                      fontWeight: 700,
                      padding: "0.1rem 0.45rem",
                      borderRadius: "9999px",
                      backgroundColor: isSelected ? "#043b3b" : "#f1f5f9",
                      color: isSelected ? "#ffffff" : "#475569",
                      flexShrink: 0,
                    }}
                  >
                    {opt.count}
                  </span>
                </button>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}

function buildWhatsAppHref(rawWa: string | null): string | null {
  if (!rawWa) return null;
  const firstPart = rawWa.split("/")[0].trim();
  const digits = firstPart.replace(/\D/g, "");
  if (!digits) return null;
  const normalized = digits.startsWith("0") ? `62${digits.slice(1)}` : digits;
  return `https://wa.me/62${normalized}`;
}

export default function ViharaPage() {
  const [selectedKota, setSelectedKota] = useState<string>("Semua");
  const [selectedKepala, setSelectedKepala] = useState<string>("Semua");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const kotaOptions = useMemo<DropdownOption[]>(() => {
    const counts = new Map<string, number>();
    for (const item of VIHARA_LIST) {
      counts.set(item.kota, (counts.get(item.kota) ?? 0) + 1);
    }
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([kota, count]) => ({ value: kota, label: kota, count }));
  }, []);

  const kepalaOptions = useMemo<DropdownOption[]>(() => {
    const counts = new Map<string, number>();
    let missingCount = 0;

    for (const item of VIHARA_LIST) {
      if (item.kepalaVihara) {
        counts.set(
          item.kepalaVihara,
          (counts.get(item.kepalaVihara) ?? 0) + 1
        );
      } else {
        missingCount += 1;
      }
    }

    const list: DropdownOption[] = Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([kepala, count]) => ({ value: kepala, label: kepala, count }));

    if (missingCount > 0) {
      list.push({
        value: "Tanpa Kepala Vihara",
        label: "Belum Tercatat",
        count: missingCount,
      });
    }

    return list;
  }, []);

  const filteredVihara = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return VIHARA_LIST.filter((item) => {
      const matchesKota = selectedKota === "Semua" || item.kota === selectedKota;
      const matchesKepala =
        selectedKepala === "Semua" ||
        (selectedKepala === "Tanpa Kepala Vihara"
          ? !item.kepalaVihara
          : item.kepalaVihara === selectedKepala);

      const matchesSearch =
        !q ||
        item.namaVihara.toLowerCase().includes(q) ||
        item.alamat.toLowerCase().includes(q) ||
        item.kota.toLowerCase().includes(q) ||
        (item.kepalaVihara && item.kepalaVihara.toLowerCase().includes(q)) ||
        (item.smb && item.smb.toLowerCase().includes(q)) ||
        (item.pengurus && item.pengurus.toLowerCase().includes(q));

      return matchesKota && matchesKepala && matchesSearch;
    });
  }, [selectedKota, selectedKepala, searchQuery]);

  const hasActiveFilters =
    selectedKota !== "Semua" ||
    selectedKepala !== "Semua" ||
    searchQuery.trim().length > 0;

  const resetFilters = () => {
    setSelectedKota("Semua");
    setSelectedKepala("Semua");
    setSearchQuery("");
  };

  return (
    <main className="subpage">
      <SiteHeader />

      {/* Editorial Header */}
      <section className="subpage-hero wrap">
        <div className="section-index">
          JEJARING VIHARA <span>/</span> NAUNGAN STDI 2025
        </div>
        <h1>
          Ruang berlatih &amp; bertumbuh
          <br />
          <em>di berbagai daerah.</em>
        </h1>
        <p>
          Daftar Vihara, Cetiya, Wisma, dan Pusat Meditasi di bawah naungan
          Sangha Theravada Dhammayut Indonesia (STDI) lengkap dengan wilayah
          kota serta Kepala Vihara.
        </p>

        {/* Summary Metrics Strip */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: "0.85rem",
            marginTop: "1.75rem",
          }}
        >
          <div
            style={{
              padding: "1rem 1.2rem",
              borderRadius: "14px",
              border: "1px solid rgba(4, 59, 59, 0.12)",
              background: "rgba(255, 255, 255, 0.85)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.45rem",
                fontSize: "0.75rem",
                fontWeight: 700,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                color: "#475569",
              }}
            >
              <Building2 size={14} />
              <span>Total Vihara Terdaftar</span>
            </div>
            <div
              style={{
                fontSize: "1.65rem",
                fontWeight: 700,
                color: "#043b3b",
                marginTop: "0.25rem",
              }}
            >
              {VIHARA_LIST.length}
            </div>
          </div>

          <div
            style={{
              padding: "1rem 1.2rem",
              borderRadius: "14px",
              border: "1px solid rgba(4, 59, 59, 0.12)",
              background: "rgba(255, 255, 255, 0.85)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.45rem",
                fontSize: "0.75rem",
                fontWeight: 700,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                color: "#475569",
              }}
            >
              <MapPin size={14} />
              <span>Wilayah / Kota</span>
            </div>
            <div
              style={{
                fontSize: "1.65rem",
                fontWeight: 700,
                color: "#043b3b",
                marginTop: "0.25rem",
              }}
            >
              {kotaOptions.length}
            </div>
          </div>

          <div
            style={{
              padding: "1rem 1.2rem",
              borderRadius: "14px",
              border: "1px solid rgba(4, 59, 59, 0.12)",
              background: "rgba(255, 255, 255, 0.85)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.45rem",
                fontSize: "0.75rem",
                fontWeight: 700,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                color: "#475569",
              }}
            >
              <UserCheck size={14} />
              <span>Kepala Vihara</span>
            </div>
            <div
              style={{
                fontSize: "1.65rem",
                fontWeight: 700,
                color: "#043b3b",
                marginTop: "0.25rem",
              }}
            >
              {kepalaOptions.filter((o) => o.value !== "Tanpa Kepala Vihara").length}
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Directory Section */}
      <section
        className="wrap"
        style={{ paddingTop: "1.5rem", paddingBottom: "4.5rem" }}
      >
        <div
          style={{
            padding: "1.5rem",
            borderRadius: "20px",
            border: "1px solid rgba(15, 23, 42, 0.08)",
            background: "#ffffff",
            boxShadow: "0 10px 30px rgba(4, 59, 59, 0.04)",
            marginBottom: "2.25rem",
            display: "flex",
            flexDirection: "column",
            gap: "1.2rem",
          }}
        >
          {/* Row 1: Searchable Dropdowns for Kota & Kepala Vihara */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "1rem",
              alignItems: "flex-end",
            }}
          >
            <SearchableDropdown
              label="Filter Wilayah (Kota)"
              placeholder="Ketik atau pilih kota (cth: Jakarta, Tangerang, Temanggung)..."
              allLabel="Semua Kota"
              totalCount={VIHARA_LIST.length}
              options={kotaOptions}
              value={selectedKota}
              onChange={setSelectedKota}
            />

            <SearchableDropdown
              label="Filter Kepala Vihara"
              placeholder="Ketik atau pilih nama Bhikkhu / Kepala Vihara..."
              allLabel="Semua Kepala Vihara"
              totalCount={VIHARA_LIST.length}
              options={kepalaOptions}
              value={selectedKepala}
              onChange={setSelectedKepala}
            />
          </div>

          {/* Row 2: Keyword Search + Count + Reset */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "1rem",
              paddingTop: "0.25rem",
            }}
          >
            <div
              style={{
                position: "relative",
                flex: "1 1 280px",
                maxWidth: "460px",
              }}
            >
              <Search
                size={16}
                style={{
                  position: "absolute",
                  left: "0.9rem",
                  top: "50%",
                  transform: "translateY(-50%)",
                  color: "#64748b",
                  pointerEvents: "none",
                }}
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari nama vihara, alamat, SMB, atau pengurus..."
                aria-label="Cari vihara"
                style={{
                  width: "100%",
                  padding: "0.62rem 0.9rem 0.62rem 2.45rem",
                  borderRadius: "9999px",
                  border: "1px solid #cbd5e1",
                  fontSize: "0.88rem",
                  color: "#0f172a",
                  background: "#f8fafc",
                  outline: "none",
                }}
              />
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.75rem",
                flexWrap: "wrap",
              }}
            >
              <span
                style={{
                  fontSize: "0.875rem",
                  color: "#475569",
                  fontWeight: 500,
                }}
              >
                Menampilkan{" "}
                <strong style={{ color: "#043b3b" }}>
                  {filteredVihara.length}
                </strong>{" "}
                dari {VIHARA_LIST.length} vihara
              </span>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.4rem",
                    padding: "0.45rem 0.9rem",
                    borderRadius: "9999px",
                    border: "1px solid #cbd5e1",
                    background: "#ffffff",
                    color: "#0f172a",
                    fontSize: "0.82rem",
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  <RotateCcw size={13} />
                  <span>Reset Filter</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Cards Grid */}
        {filteredVihara.length === 0 ? (
          <div
            style={{
              padding: "3.5rem 1.5rem",
              textAlign: "center",
              borderRadius: "20px",
              border: "1px dashed #cbd5e1",
              background: "#ffffff",
            }}
          >
            <p
              style={{
                margin: "0 0 0.5rem",
                fontSize: "1.05rem",
                fontWeight: 600,
                color: "#0f172a",
              }}
            >
              Tidak ada vihara yang cocok dengan filter saat ini.
            </p>
            <p
              style={{
                margin: "0 0 1.25rem",
                fontSize: "0.9rem",
                color: "#64748b",
              }}
            >
              Coba pilih kota atau kepala vihara lain, atau reset semua filter.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              style={{
                padding: "0.6rem 1.25rem",
                borderRadius: "9999px",
                border: "1px solid #043b3b",
                background: "#043b3b",
                color: "#ffffff",
                fontWeight: 600,
                fontSize: "0.88rem",
                cursor: "pointer",
              }}
            >
              Tampilkan Semua Vihara
            </button>
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
              gap: "1.35rem",
            }}
          >
            {filteredVihara.map((vihara, index) => {
              const waHref = buildWhatsAppHref(vihara.noWa);

              return (
                <article
                  key={vihara.id}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    gap: "1rem",
                    padding: "1.45rem",
                    borderRadius: "18px",
                    border: "1px solid rgba(15, 23, 42, 0.08)",
                    background: "#ffffff",
                    boxShadow: "0 6px 20px rgba(15, 23, 42, 0.035)",
                  }}
                >
                  <div>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "0.5rem",
                        marginBottom: "0.75rem",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "0.75rem",
                          fontWeight: 700,
                          letterSpacing: "0.08em",
                          color: "#64748b",
                        }}
                      >
                        #{String(index + 1).padStart(2, "0")} · NO. {vihara.no}
                      </span>

                      <span
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "0.3rem",
                          padding: "0.25rem 0.7rem",
                          borderRadius: "9999px",
                          fontSize: "0.75rem",
                          fontWeight: 700,
                          backgroundColor: "#e6f2f1",
                          color: "#043b3b",
                        }}
                      >
                        <MapPin size={12} />
                        {vihara.kota}
                      </span>
                    </div>

                    <h2
                      style={{
                        margin: "0 0 0.5rem",
                        fontSize: "1.2rem",
                        lineHeight: 1.3,
                        color: "#0f172a",
                      }}
                    >
                      {vihara.namaVihara}
                    </h2>

                    {vihara.smb && (
                      <div
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "0.35rem",
                          padding: "0.25rem 0.65rem",
                          borderRadius: "8px",
                          fontSize: "0.74rem",
                          fontWeight: 600,
                          backgroundColor: "#fef9ec",
                          color: "#92400e",
                          border: "1px solid #fde68a",
                          marginBottom: "0.75rem",
                        }}
                      >
                        <Sparkles size={12} />
                        <span>{vihara.smb}</span>
                      </div>
                    )}

                    <p
                      style={{
                        margin: 0,
                        fontSize: "0.88rem",
                        lineHeight: 1.55,
                        color: "#475569",
                      }}
                    >
                      {vihara.alamat}
                    </p>
                  </div>

                  <div
                    style={{
                      paddingTop: "0.95rem",
                      borderTop: "1px solid rgba(15, 23, 42, 0.07)",
                      display: "flex",
                      flexDirection: "column",
                      gap: "0.55rem",
                      fontSize: "0.84rem",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        justifyContent: "space-between",
                        gap: "0.75rem",
                      }}
                    >
                      <span
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "0.35rem",
                          color: "#64748b",
                          flexShrink: 0,
                        }}
                      >
                        <UserCheck size={14} />
                        <span>Kepala Vihara</span>
                      </span>
                      <strong
                        style={{
                          color: vihara.kepalaVihara ? "#0f172a" : "#94a3b8",
                          fontWeight: vihara.kepalaVihara ? 600 : 400,
                          textAlign: "right",
                        }}
                      >
                        {vihara.kepalaVihara ?? "—"}
                      </strong>
                    </div>

                    <div
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        justifyContent: "space-between",
                        gap: "0.75rem",
                      }}
                    >
                      <span
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "0.35rem",
                          color: "#64748b",
                          flexShrink: 0,
                        }}
                      >
                        <Users size={14} />
                        <span>Pengurus</span>
                      </span>
                      <span
                        style={{
                          color: vihara.pengurus ? "#334155" : "#94a3b8",
                          textAlign: "right",
                        }}
                      >
                        {vihara.pengurus ?? "—"}
                      </span>
                    </div>

                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "0.75rem",
                      }}
                    >
                      <span
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "0.35rem",
                          color: "#64748b",
                          flexShrink: 0,
                        }}
                      >
                        <MessageCircle size={14} />
                        <span>No. WA</span>
                      </span>
                      {vihara.noWa ? (
                        waHref ? (
                          <a
                            href={waHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                              color: "#043b3b",
                              fontWeight: 600,
                              textDecoration: "underline",
                            }}
                          >
                            0{vihara.noWa}
                          </a>
                        ) : (
                          <span style={{ color: "#334155" }}>0{vihara.noWa}</span>
                        )
                      ) : (
                        <span style={{ color: "#94a3b8" }}>—</span>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      <SiteFooter />
    </main>
  );
}