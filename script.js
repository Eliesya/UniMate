'use strict';

/* ============================================
   UniMate - Modern Script
   ============================================ */

let currentLang = localStorage.getItem('language') || 'ms';

const i18n = {
  ms: {
    // General
    splash_subtitle: "Panduan Pelajar Baharu",
    search_placeholder: "Cari dalam semua bahagian...",
    btn_start: "Mulakan",
    btn_back: "Kembali",
    btn_calc: "Kira Bajet",
    btn_history: "Sejarah",
    btn_clear: "Padam",
    btn_open_map: "Buka Google Maps",
    btn_login: "Log Masuk",
    btn_register: "Daftar",
    btn_register_now: "Daftar Sekarang",
    btn_login_submit: "Log Masuk",
    btn_guest: "Teroka sebagai Tetamu",
    menu_guest: "Daftar atau log masuk untuk pengalaman penuh.",
    menu_guest_login: "Log Masuk",
    skip_link: "Langkau ke kandungan utama",
    
    // Hero
    hero_badge: "Selamat Datang",
    hero_title1: "Panduan Pelajar",
    hero_title2: "Teman AI",
    hero_subtitle: "Semua yang anda perlu tahu sebagai pelajar baharu, dalam satu aplikasi.",
    hero_stat_support: "Sokongan AI",
    hero_stat_students: "Pelajar",
    hero_stat_faculties: "Fakulti",
    hero_try_ai: "Cuba AI Assistant",
    hero_register_prompt: "Belum ada akaun?",
    chat_preview_online: "Dalam talian",
    chat_preview_msg1: "Hai! Saya UniMate. Tanya apa-apa tentang kampus, kursus, atau kehidupan pelajar!",
    chat_preview_msg2: "Di mana kafeteria terdekat?",
    chat_preview_msg3: "Kafeteria terdekat ialah Kafeteria Al-Ghazal, lebih kurang 2 minit dari pintu utama Pauh Putra. Nak saya tunjukkan di peta?",
    chat_preview_input: "Tanya apa-apa...",
    btn_install: "Pasang Aplikasi",
    
    // Auth - Register
    reg_title: "Daftar Akaun",
    reg_desc: "Cipta akaun anda untuk mula menggunakan panduan pelajar UniMAP",
    reg_name: "Nama Penuh",
    reg_name_ph: "Ahmad bin Ali",
    reg_email: "E-mel",
    reg_email_ph: "ahmad@siswa.unimap.edu.my",
    reg_password: "Kata Laluan",
    reg_password_ph: "Minimum 6 aksara",
    reg_confirm: "Sahkan Kata Laluan",
    reg_confirm_ph: "Masukkan semula kata laluan",
    reg_have_account: "Sudah ada akaun?",
    
    // Auth - Login
    login_title: "Log Masuk",
    login_desc: "Selamat kembali! Masukkan butiran anda untuk log masuk",
    login_email: "E-mel",
    login_email_ph: "ahmad@siswa.unimap.edu.my",
    login_password: "Kata Laluan",
    login_password_ph: "Masukkan kata laluan",
    login_no_account: "Belum ada akaun?",
    
    // Auth - Errors
    auth_err_name: "Sila masukkan nama anda",
    auth_err_email: "Sila masukkan e-mel yang sah",
    auth_err_password: "Kata laluan mestilah sekurang-kurangnya 6 aksara",
    auth_err_confirm: "Kata laluan tidak sepadan",
    auth_err_login: "E-mel atau kata laluan salah",
    auth_err_exists: "E-mel ini sudah didaftarkan",
    auth_success_register: "Pendaftaran berjaya! Selamat datang.",
    auth_success_login: "Log masuk berjaya! Selamat datang.",
    auth_logout: "Anda telah log keluar",
    
    // Navigation
    menu_title: "Menu Utama",
    menu_desc: "Pilih bahagian untuk mula meneroka panduan pelajar UniMAP",
    menu_hero_badge: "Panduan Pelajar",
    menu_hero_subtitle: "Apa yang anda ingin teroka hari ini?",
    menu_greeting_morning: "Selamat Pagi!",
    menu_greeting_afternoon: "Selamat Tengahari!",
    menu_greeting_evening: "Selamat Petang!",
    menu_greeting_night: "Selamat Malam!",
    menu_featured_chatbot_desc: "Tanya apa-apa tentang kampus, fakulti, atau kehidupan di UniMAP",
    menu_cat_navigasi: "Navigasi",
    menu_cat_kehidupan: "Kehidupan",
    menu_cat_pentadbiran: "Pentadbiran",
    menu_card_peta_desc: "Lokasi & arah kolej",
    menu_card_kursus_desc: "Fakulti & program",
    menu_card_tips_desc: "Panduan dari senior",
    menu_card_kewangan_desc: "Rancang bajet bulanan",
    menu_card_makanan_desc: "Kedai & restoran",
    menu_card_kemudahan_desc: "Kolej, kantin, gym",
    menu_card_faq_desc: "Soalan lazim",
    menu_card_perkhidmatan_desc: "Nombor & contact",
    nav_home: "Utama",
    nav_menu: "Menu",
    nav_tips: "Tips Kehidupan",
    nav_tips_short: "Tips",
    nav_faq: "FAQ",
    nav_bot: "UniMate",
    nav_bot_short: "Chat AI",
    nav_map: "Peta Kampus",
    nav_map_short: "Peta",
    nav_facilities: "Kemudahan",
    nav_facilities_short: "Kemudah",
    nav_courses: "Panduan Kursus",
    nav_courses_short: "Kursus",
    nav_finance: "Tips Kewangan",
    nav_finance_short: "Kewangan",
    food_title: "Panduan Makanan",
    food_title_short: "Makanan",
    food_desc: "Pilihan makanan di sekitar kampus UniMAP",
    food_tab_cafeteria: "Kafeteria",
    food_tab_nearby: "Kedai Berdekatan",
    food_tab_delivery: "Penghantaran",
    food_hours: "Waktu Operasi",
    food_price: "Harga",
    food_location: "Lokasi",
    food_rating: "Penilaian",
    food_budget_tip: "Tips Bajet Makanan",
    food_budget_cheap: "RM 5 ke bawah: Kafeteria kolej / Roti canai",
    food_budget_medium: "RM 5 hingga RM 15: Kafeteria utama / Warung",
    food_budget_high: "RM 15+: Kedai makan luar / penghantaran makanan",
    food_delivery_available: "Tersedia",
    food_delivery_unavailable: "Tidak tersedia",
    srv_title: "Direktori Perkhidmatan",
    srv_title_short: "Perkhidmatan",
    srv_desc: "Nombor dan lokasi perkhidmatan universiti",
    srv_search_placeholder: "Cari perkhidmatan...",
    srv_count: "perkhidmatan",
    srv_tab_academic: "Akademik",
    srv_tab_student: "Hal Ehwal Pelajar",
    srv_tab_support: "Sokongan",
    srv_tab_finance: "Kewangan",
    srv_phone: "Telefon",
    srv_email: "E-mel",
    srv_hours: "Waktu Operasi",
    srv_services: "Perkhidmatan",
    srv_get_directions: "Dapatkan Arah",
    srv_call: "Telefon",
    srv_message: "Mesej",
    srv_message_subject: "Pertanyaan mengenai",
    srv_no_phone: "Nombor telefon tidak tersedia.",
    srv_no_email: "E-mel tidak tersedia.",
    srv_no_results: "Tiada perkhidmatan yang sepadan.",

    // Map
    map_title: "Peta Kampus",
    map_desc: "Navigasi ke lokasi kampus, kolej kediaman & kemudahan UniMAP",
    map_interactive_label: "Peta interaktif UniMAP",
    map_loading: "Memuatkan peta...",
    map_zoom_in: "Zum masuk",
    map_zoom_out: "Zum keluar",
    map_locate_me: "Cari lokasi saya",
    map_locate_me_short: "Lokasi saya",
    map_legend: "Petunjuk",
    map_user_location: "Lokasi Anda",
    map_user_location_desc: "Anda berada di sini",
    map_location_error: "Tidak dapat mendapatkan lokasi anda",
    map_geolocation_unsupported: "Geolokasi tidak disokong oleh pelayar ini",
    map_unavailable: "Peta tidak dapat dimuatkan sekarang.",
    map_colleges_title: "Kolej",
    map_colleges_desc: "Pilih kolej untuk dapatkan arah",
    map_faculties_title: "Fakulti",
    map_faculties_desc: "Semak lokasi fakulti anda di kampus mana",
    map_services_title: "Perkhidmatan",
    map_important_title: "Penting",
    btn_get_directions: "Dapatkan Arah",
    map_colleges_desc: "Pilih kolej untuk dapatkan arah",
    map_faculties_title: "Fakulti & Kampus",
    map_faculties_desc: "Semak lokasi fakulti anda di kampus mana",
    map_college_pfi_name: "Kolej Tuanku Tengku Fauziah",
    map_college_ksa_name: "Kolej Simpang Ampat",
    map_college_bumita_name: "Kolej Pauh Putra (Bumita)",
    map_college_tsag_name: "Kolej Wang Ulu",
    map_college_hours_uniciti: "Isnin hingga Jumaat (10am-6pm)<br>Sabtu dan Ahad (Tutup)",
    map_college_hours_weekday: "Isnin hingga Jumaat (8am-5pm)<br>Sabtu dan Ahad (Tutup)",
    map_college_hours_bumita: "Isnin hingga Jumaat (8am-4.30pm)<br>Sabtu dan Ahad (Tutup)",
    map_college_hours_none: "Waktu Operasi: -",
    map_fac_fpk_full: "Perniagaan & Komunikasi",
    map_fac_fkc_full: "Komputeran Pintar",
    map_fac_ftkee_full: "Kejuruteraan Elektrik & Elektronik",
    map_fac_fkt_full: "Kejuruteraan Awam",
    map_fac_fkmp_full: "Mekanikal & Pembuatan",
    map_fac_fsktm_full: "Sains Komputer & IT",
    map_fac_fist_full: "Industri Sains & Teknologi",
    map_fac_fpt_full: "Pengurusan Teknologi",
    map_fac_fkta_full: "Kejuruteraan & Teknologi Awam",
    map_fac_fkten_full: "Teknologi Elektronik",
    map_fac_fkte_full: "Kejuruteraan & Teknologi Elektrik",
    map_fac_fktk_full: "Kejuruteraan & Teknologi Kimia",
    map_fac_fktm_full: "Kejuruteraan & Teknologi Mekanikal",
    map_fac_fpka: "Fakulti Perniagaan & Komunikasi",
    map_fac_fpka_campus: "UniCITI Alam",
    map_fac_fkc: "FKC (Komputeran Pintar)",
    map_fac_fkc_campus: "UniCITI Alam",
    map_fac_ftkee: "FTKEE (Kejuruteraan Elektrik & Elektronik)",
    map_fac_ftkee_campus: "Jejawi",
    map_fac_fkt: "FKT (Kejuruteraan Awam)",
    map_fac_fkt_campus: "Pauh Putra",
    map_fac_fkmp: "FKMP (Kejuruteraan Mekanikal & Pembuatan)",
    map_fac_fkmp_campus: "Pauh Putra",
    map_fac_fsktm: "FSKTM (Sains Komputer & IT)",
    map_fac_fsktm_campus: "Pauh Putra",
    map_fac_fist: "FIST (Industri Sains & Teknologi)",
    map_fac_fist_campus: "Pauh Putra",
    map_fac_fpt: "FPT (Pengurusan Teknologi)",
    map_fac_fpt_campus: "Pauh Putra",
    map_fac_fkta: "Fakulti Kejuruteraan & Teknologi Awam",
    map_fac_fkta_campus: "Pauh Putra",
    map_fac_fkten: "FKTen (Kejuruteraan Teknologi Elektronik)",
    map_fac_fkten_campus: "Pauh Putra",
    map_fac_fkte: "Fakulti Kejuruteraan & Teknologi Elektrik",
    map_fac_fkte_campus: "Pauh Putra",
    map_fac_fktk: "Fakulti Kejuruteraan & Teknologi Kimia",
    map_fac_fktk_campus: "Pauh Putra",
    map_fac_fktm: "Fakulti Kejuruteraan & Teknologi Mekanikal",
    map_fac_fktm_campus: "Pauh Putra",
    map_fac_note: "💡 Tip: Setiap kampus disambung dengan bas percuma antara kampus.",
    map_transport_title: "Perhentian Bas & Pengangkutan",
    map_transport_desc: "Lokasi perhentian bas shuttle antara kampus",
    map_bus_pp_pauh: "Pauh Putra → Hentian Utama",
    map_bus_pp_jejawi: "Pauh Putra → Jejawi",
    map_bus_uniciti: "UniCITI Alam → Pauh Putra",
    map_bus_pp_pauh_desc: "Bas ulang-alik ke Kangar & UniCITI",
    map_bus_pp_jejawi_desc: "Bas ke kompleks makmal FTKEE",
    map_bus_uniciti_desc: "Bas untuk pelajar FPK & FKC",
    map_bus_uniciti: "Laluan Bas: UNICITI ALAM",
    map_bus_uniciti_desc: "Route ke kolej UniCITI Alam",
    map_bus_pfi: "Laluan Bas: Kolej Tuanku Tengku Fauziah",
    map_bus_ksa: "Laluan Bas: Kolej Simpang Ampat",
    map_bus_bumita: "Laluan Bas: Kolej Pauh Putra (Bumita)",
    map_bus_tsag: "Laluan Bas: Kolej Wang Ulu",
    map_bus_pfi_desc: "Route ke Kolej Tuanku Tengku Fauziah (PFI)",
    map_bus_ksa_desc: "Route ke Kolej Simpang Ampat",
    map_bus_bumita_desc: "Route ke Kolej Pauh Putra (Bumita)",
    map_bus_tsag_desc: "Route ke Kolej Wang Ulu",
    map_bus_schedule: "Jadual bas: 7:00 pagi hingga 10:00 malam (Setiap 30 hingga 60 minit)",
    map_services_title: "Perkhidmatan Praktikal",
    map_services_desc: "Kedai & perkhidmatan penting berdekatan kampus",
    map_service_atm: "ATM / Bank",
    map_service_atm_desc: "Bank Islam, CIMB, Maybank berdekatan Kangar",
    map_service_print: "Kedai Percetakan",
    map_service_print_desc: "Kedai print untuk assignment dan projek",
    map_service_mart: "Kedai Runcit / Serbaneka",
    map_service_mart_desc: "Barangan keperluan harian berdekatan kolej",
    map_service_laundry: "Dobi",
    map_service_laundry_desc: "Dobi self-service dan cucian profesional",
    map_service_surau: "Surau / Masjid",
    map_service_surau_desc: "Tempat solat untuk pelajar",
    map_practical_choose_category: "Pilih kategori perkhidmatan",
    map_practical_choose_college: "Pilih kolej kediaman",
    map_practical_list_title: "Senarai berdekatan",
    map_practical_empty: "Pilih kategori dahulu, kemudian pilih kolej untuk lihat senarai.",
    map_practical_view_list: "Lihat senarai",
    map_security_title: "Keselamatan & Kecemasan",
    map_security_desc: "Nombor penting untuk keselamatan anda",
    map_security_guard: "Jabatan Keselamatan UniMAP",
    map_security_number: "04-979-8555 (24 jam)",
    map_security_location: "Terdapat di setiap pintu masuk kampus utama",
    map_security_hours: "8.10 pagi hingga 5.10 petang (kecuali cuti umum)",
    map_emergency_title: "Pusat Kesihatan Universiti (UniMAP)",
    map_emergency_number: "Waktu pejabat: 8:00 pagi hingga 5:00 petang",
    map_emergency_hospital: "Hospital Tuanku Fauziah, Kangar",
    map_emergency_hours: "Untuk kecemasan di luar waktu pejabat",
    map_clinic_hours: "8 pagi hingga 5 petang (kecuali cuti umum)",
    map_after_hours_emergency: "Untuk kecemasan di luar waktu pejabat → Hospital Tuanku Fauziah, Kangar",
    map_parking_title: "Maklumat Parkir",
    map_parking_desc: "Peraturan & kawasan parking untuk pelajar",
    map_parking_rule1: "Tahun 1: Tidak dibenarkan bawa kenderaan sendiri",
    map_parking_rule2: "Tahun 2+: Perlu daftar & dapat pelekat parking",
    map_parking_location: "Tersedia di semua kolej & kampus",
    map_venue_title: "Dewan Tuanku Canselor (DTC)",
    map_venue_desc: "Lokasi pendaftaran & orientasi pelajar baharu",
    map_venue_name: "Dewan Tuanku Canselor (DTC) UniMAP",
    map_venue_location: "Kampus Pauh Putra, Arau",
    map_venue_tip: "📍 Tempat Minggu Orientasi & Pendaftaran dijalankan",

    // Tips
    tips_title: "Tips Kehidupan (Pelajar Baharu)",
    tips_desc: "Panduan berguna dari senior untuk pengalaman terbaik di UniMAP",
    tips_cat_academic: "Akademik",
    tips_cat_life: "Kehidupan",
    tips_cat_finance: "Kewangan",
    tips_cat_social: "Sosial",

    // Facilities
    fac_title: "Kemudahan",
    fac_desc: "Terokai lokasi kemudahan penting di sekitar kampus UniMAP",
    fac_get_directions: "Dapatkan Arah",

    // Kampus 1: UniCITI Alam
    fac_campus1_title: "Kampus UniCITI Alam",
    fac_campus1_subtitle: "Hab utama bagi program teknologi dan pengurusan (Sungai Chuchuh, Padang Besar)",
    fac_campus1_faculties: "Fakulti Baru",
    fac_campus1_faculties_desc: "Menempatkan sepenuhnya Fakulti Perniagaan & Komunikasi (FPK) serta Fakulti Teknologi Kejuruteraan",
    fac_campus1_academic: "Akademik",
    fac_campus1_academic_desc: "Pejabat pentadbiran FPK, bilik kuliah moden, dan makmal teknologi",
    fac_campus1_residence: "Kediaman",
    fac_campus1_residence_desc: "Kolej Kediaman UniCITI Alam (Apartmen pelajar dengan kemudahan kedai dan kafeteria di bawahnya)",
    fac_campus1_social: "Kemudahan Sosial",
    fac_campus1_social_desc: "Pusat perniagaan, gimnasium mini, dan kawasan aktiviti pelajar",

    // Kampus 2: Pauh Putra
    fac_campus2_title: "Kampus Alam Pauh Putra",
    fac_campus2_subtitle: "Pusat pentadbiran dan teknikal terbesar (Kampus Induk, Arau)",
    fac_campus2_admin: "Pentadbiran & Rujukan",
    fac_campus2_admin_desc: "Bangunan Canselori dan Perpustakaan Tuanku Syed Faizuddin Putra (PTSFP)",
    fac_campus2_sports: "Sukan",
    fac_campus2_sports_desc: "Stadium Syed Sirajuddin Areeb Putra, gelanggang skuasy, tenis, dan padang woodball",
    fac_campus2_academic: "Akademik",
    fac_campus2_academic_desc: "Fakulti-fakulti Kejuruteraan, Pusat Kejuruteraan, dan Kompleks Dewan Ilmu",
    fac_campus2_residence: "Kediaman",
    fac_campus2_residence_desc: "Kolej Kediaman Bumita dan PFI",
    fac_campus2_health: "Kesihatan",
    fac_campus2_health_desc: "Pusat Kesihatan Universiti (Klinik Kampus)",

    // Kampus 3: Jejawi & Kangar
    fac_campus3_title: "Kampus Jejawi & Kangar",
    fac_campus3_jejawi: "Jejawi",
    fac_campus3_jejawi_desc: "Kompleks Jejawi 1, 2, & 3 yang memfokuskan kepada makmal-makmal kejuruteraan dan teknikal",
    fac_campus3_kangar: "Kangar",
    fac_campus3_kangar_desc: "Pusat Kebudayaan UniMAP (dahulunya FPK juga berada di kawasan sekitar Kangar, namun kini telah berpindah ke UniCITI)",
    fac_campus3_residence: "Kediaman",
    fac_campus3_residence_desc: "Kolej Kediaman Tan Sri Aishah Ghani (Wang Ulu) dan Kolej Kediaman Tun Abdullah Ahmad Badawi (Simpang Empat)",

    // Kampus 4: Pengangkutan
    fac_campus4_title: "Sistem Pengangkutan (Mobiliti)",
    fac_campus4_bus: "Bas Perantara",
    fac_campus4_bus_desc: "Menghubungkan terus Kampus UniCITI Alam (FPK) dengan Kampus Pauh Putra dan Jejawi setiap hari mengikut jadual kuliah",
    fac_campus4_bike: "U-Sikal",
    fac_campus4_bike_desc: "Stesen basikal di dalam Kampus Pauh Putra untuk memudahkan pergerakan antara fakulti dan kolej",

    // Kategori: Pembelajaran & Penyelidikan
    fac_cat_learning: "Kemudahan Pembelajaran & Penyelidikan",
    fac_learn_halls: "Dewan/Bilik Kuliah",
    fac_learn_halls_desc: "Dewan kuliah, bilik kuliah dan dewan peperiksaan",
    fac_learn_lib: "Perpustakaan PTSFP",
    fac_learn_lib_desc: "Perpustakaan Tuanku Syed Faizuddin Putra (PTSFP)",
    fac_learn_labs: "Makmal",
    fac_learn_labs_desc: "Makmal pengajaran dan penyelidikan yang khusus",
    fac_learn_factory: "Teaching Factory",
    fac_learn_factory_desc: "Pusat kejuruteraan dan kilang mengajar (teaching factory)",
    fac_learn_heart: "Terapi A-HEART",
    fac_learn_heart_desc: "Kemudahan terapi A-HEART untuk anak-anak autistik",

    // Kategori: Penginapan & Kehidupan
    fac_cat_living: "Penginapan & Kehidupan Pelajar",
    fac_live_college: "Kolej Kediaman",
    fac_live_college_desc: "Kolej kediaman pelajar di semua kampus",
    fac_live_cafeteria: "Kafeteria/Pusat Pelajar",
    fac_live_cafeteria_desc: "Kafeteria dan pusat pelajar untuk makan dan aktiviti",
    fac_live_clinic: "Klinik Kesihatan",
    fac_live_clinic_desc: "Klinik kesihatan dan perkhidmatan perubatan",

    // Kategori: Pengangkutan & Infrastruktur
    fac_cat_transport: "Pengangkutan & Infrastruktur",
    fac_trans_bus: "Bas UniMAP",
    fac_trans_bus_desc: "Sistem bas UniMAP (dilengkapi Wi-Fi) untuk pergerakan antara kampus (Pauh Putra, Sungai Chuchuh, Kangar, Jejawi)",
    fac_trans_bike: "U-Sikal",
    fac_trans_bike_desc: "Projek U-Sikal (kemudahan basikal) di Kampus Alam Pauh Putra",
    fac_trans_ict: "ICT & Internet",
    fac_trans_ict_desc: "Perkhidmatan ICT dan capaian internet yang lancar",

    // Kategori: Sukan & Rekreasi
    fac_cat_sports: "Pusat Sukan & Rekreasi",
    fac_sports_gym: "Gimnasium",
    fac_sports_gym_desc: "Gimnasium untuk senaman dan kecergasan",
    fac_sports_field: "Padang & Trek",
    fac_sports_field_desc: "Padang bola sepak dan trek olahraga",
    fac_sports_courts: "Gelanggang Permainan",
    fac_sports_courts_desc: "Bola tampar, bola jaring, tenis, skuasy, bola baling, petanque, bola keranjang, dan sepak takraw",
    fac_sports_woodball: "Padang Woodball",
    fac_sports_woodball_desc: "Padang woodball untuk aktiviti sukan luar",

    fac_note: "Maklumat disediakan sebagai panduan lokasi untuk membantu pelajar baharu.",

    // Courses
    crs_title: "Panduan Kursus",
    crs_desc: "Fakulti & program pengajian serta syarat kemasukan ke UniMAP",
    crs_requirements_title: "Syarat Kemasukan",
    crs_requirements_desc: "Kategori calon yang layak memohon program di UniMAP melalui UPUOnline",
    crs_req_spm_title: "LEPASAN SPM",
    crs_req_spm_a: "Kategori A", crs_req_spm_a_desc: "SPM Tahun Semasa",
    crs_req_spm_b: "Kategori B", crs_req_spm_b_desc: "SPM Bukan Tahun Semasa",
    crs_req_stpm_title: "LEPASAN STPM / SETARAF",
    crs_req_stpm_s: "Kategori S", crs_req_stpm_s_desc: "STPM Tahun Semasa (Sains)",
    crs_req_stpm_a: "Kategori A", crs_req_stpm_a_desc: "STPM Tahun Semasa (Sastera)",
    crs_req_stpm_t: "Kategori T", crs_req_stpm_t_desc: "STAM Tahun Semasa",
    crs_req_matrik_title: "Matrikulasi / Asasi:",
    crs_req_matrik_n: "Matrikulasi / Asasi Sains / Sains Komputer",
    crs_req_matrik_p: "Matrikulasi Perakaunan",
    crs_req_matrik_m: "Asasi Sains Sosial",
    crs_req_matrik_k: "Asasi Kejuruteraan",
    crs_req_matrik_j: "Matrikulasi Kejuruteraan",
    crs_req_matrik_v: "Asasi TVET Politeknik",
    crs_req_matrik_l: "TESL",
    crs_req_matrik_u: "Undang-undang",
    crs_req_diploma_title: "Diploma / Setaraf:",
    crs_req_diploma_g1: "Diploma Universiti Awam",
    crs_req_diploma_h: "Diploma Politeknik / Kolej Komuniti (Berkaitan)",
    crs_req_diploma_r: "Diploma Politeknik / Kolej Komuniti (Bidang Sama)",
    crs_req_note: "Rujuk <strong>e-Panduan UPUOnline</strong> di <a href=\"https://online.mohe.gov.my/epanduan/kategoriCalon\" target=\"_blank\" rel=\"noopener\">online.mohe.gov.my/epanduan</a> untuk senarai lengkap dan terkini.",
    crs_level_diploma: "Diploma",
    crs_level_bachelor: "Ijazah Sarjana Muda",
    crs_faculties_title: "Fakulti & Program Pengajian",
    crs_faculties_desc: "Senarai fakulti dan program pengajian di semua peringkat yang ditawarkan di UniMAP",
    crs_fkta: "Fakulti Kejuruteraan Teknologi Awam",
    crs_fkta_d1: "Kejuruteraan Alam Sekitar",
    crs_fkta_1: "Kejuruteraan Awam", crs_fkta_2: "Kejuruteraan Alam Sekitar", crs_fkta_3: "Teknologi Kejuruteraan Awam (Pembinaan)", crs_fkta_4: "Teknologi Binaan Bangunan",
    crs_fkten: "Fakulti Kejuruteraan Teknologi Elektronik",
    crs_fkten_d1: "Kejuruteraan Elektronik",
    crs_fkten_1: "Kejuruteraan Mikroelektronik", crs_fkten_2: "Kejuruteraan Elektronik Biomedik", crs_fkten_3: "Kejuruteraan Elektronik", crs_fkten_4: "Teknologi Automasi Elektronik Industri", crs_fkten_5: "Teknologi Kejuruteraan Elektronik (Sistem Elektronik)", crs_fkten_6: "Teknologi Kejuruteraan Elektronik (Reka Bentuk Telekomunikasi)",
    crs_fkte: "Fakulti Kejuruteraan Teknologi Elektrik",
    crs_fkte_d1: "Kejuruteraan Elektrik", crs_fkte_d2: "Kejuruteraan Mekatronik",
    crs_fkte_1: "Kejuruteraan Elektrik", crs_fkte_2: "Kejuruteraan Mekatronik", crs_fkte_3: "Teknologi Kejuruteraan Elektrik (Robotik & Automasi)", crs_fkte_4: "Teknologi Penyelenggaraan Sistem Elektrik", crs_fkte_5: "Teknologi Kejuruteraan Elektrik (Kuasa Industri)",
    crs_fktk: "Fakulti Kejuruteraan Teknologi Kimia",
    crs_fktk_d1: "Kejuruteraan Bahan", crs_fktk_d2: "Teknologi Kejuruteraan Kimia", crs_fktk_d3: "Teknologi Kejuruteraan Polimer",
    crs_fktk_1: "Kejuruteraan Kimia", crs_fktk_2: "Kejuruteraan Bahan", crs_fktk_3: "Kejuruteraan Polimer", crs_fktk_4: "Teknologi Kejuruteraan Kimia (Bioteknologi Industri)", crs_fktk_5: "Teknologi Kejuruteraan Kimia (Teknologi Makanan)", crs_fktk_6: "Teknologi Kejuruteraan Kimia (Proses Kimia Industri)",
    crs_fktm: "Fakulti Kejuruteraan Teknologi Mekanikal",
    crs_fktm_d1: "Kejuruteraan Pembuatan", crs_fktm_d2: "Teknologi Kejuruteraan Mekanikal",
    crs_fktm_1: "Kejuruteraan Mekanikal", crs_fktm_2: "Kejuruteraan Pembuatan", crs_fktm_3: "Kejuruteraan Pertanian", crs_fktm_4: "Teknologi Automotif", crs_fktm_5: "Teknologi Kimpalan", crs_fktm_6: "Teknologi Pemesinan Industri", crs_fktm_7: "Teknologi Kejuruteraan Mekanikal (Reka Bentuk Produk)", crs_fktm_8: "Teknologi Kejuruteraan Mekanikal (Pemprosesan Bahan)",
    crs_fpk: "Fakulti Perniagaan dan Komunikasi",
    crs_fpk_1: "Komunikasi Media Baharu", crs_fpk_2: "Perniagaan Antarabangsa", crs_fpk_3: "Keusahawanan Kejuruteraan", crs_fpk_4: "Teknologi Media Interaktif",
    crs_fkc: "Fakulti Komputeran Pintar",
    crs_fkc_d1: "Kejuruteraan Komputer",
    crs_fkc_1: "Sains Data (Kepintaran Buatan)", crs_fkc_2: "Kejuruteraan Komputer",
    crs_note: "Untuk maklumat terkini mengenai kursus, kredit, dan yuran, sila layari <a href=\"https://www.unimap.edu.my/index.php/ms/\" target=\"_blank\" rel=\"noopener\">portal UniMAP</a>.",

    // Finance
    fin_title: "Tips Kewangan",
    fin_desc: "Rancang dan urus perbelanjaan bulanan anda dengan bijak",
    fin_calc_title: "Kalkulator Bajet",
    fin_income: "Pendapatan (RM)",
    fin_food: "Makan (RM)",
    fin_transport: "Transport (RM)",
    fin_other: "Lain-lain (RM)",
    fin_food_lbl: "Makan",
    fin_transport_lbl: "Transport",
    fin_other_lbl: "Lain-lain",
    fin_balance_lbl: "Baki",

    // FAQ
    faq_title: "FAQ",
    faq_desc: "Soalan lazim pelajar baharu",
    faq_search: "Cari soalan...",
    faq_no_results: "Tiada soalan yang sepadan.",
    faq_q1: "Macam mana nak tengok jadual kelas?", faq_a1: "Anda boleh semak melalui portal pelajar UniMAP di <strong>studentportal.unimap.edu.my</strong> atau sistem e-learning UniMAP.",
    faq_q2: "Kolej jauh ke dari kelas?", faq_a2: "Bergantung lokasi kolej dan fakulti anda. Gunakan peta dalam sistem ini untuk navigasi. Kebanyakan kolej dalam jarak 5-15 minit dengan kenderaan.",
    faq_q3: "Macam mana nak jimat duit?", faq_a3: "Gunakan kalkulator bajet dalam app ini, masak sendiri bila boleh, dan manfaatkan diskaun pelajar. Elakkan beli barang yang tak perlu pada awal semester.",
    faq_q4: "Macam mana nak connect WiFi kampus?", faq_a4: "Pilih rangkaian <strong>UniMAP-WiFi</strong> dan log masuk menggunakan ID pelajar dan kata laluan portal anda. Jika ada masalah, hubungi Pusat ICT UniMAP.",
    faq_q5: "Bila tarikh pendaftaran kursus?", faq_a5: "Pendaftaran kursus biasanya dibuka 1-2 minggu sebelum semester bermula. Semak tarikh tepat di portal pelajar atau notis dari fakulti anda.",
    faq_q6: "Boleh bawa kereta ke kampus?", faq_a6: "Ya, tetapi anda perlu mendaftar kenderaan dan mendapatkan pelekat parkir dari Jabatan Keselamatan UniMAP. Pelajar tahun 1 mungkin ada sekatan tertentu.",
    faq_q7: "Apa buat kalau sakit?", faq_a7: "Pergi ke Pusat Kesihatan UniMAP (waktu pejabat). Rawatan asas percuma untuk pelajar. Untuk kecemasan di luar waktu, pergi ke Hospital Tuanku Fauziah, Kangar.",
    faq_q8: "Perpustakaan buka sampai pukul berapa?", faq_a8: "Perpustakaan UniMAP biasanya buka dari 8:00 pagi hingga 10:00 malam (Ahad-Khamis). Waktu mungkin berbeza semasa cuti semester dan peperiksaan.",
    faq_q9: "Macam mana nak mohon biasiswa/pinjaman?", faq_a9: "Mohon PTPTN melalui <strong>ptptn.gov.my</strong>. Untuk biasiswa lain (JPA, Yayasan Negeri, dll.), semak di Jabatan Hal Ehwal Pelajar atau portal masing-masing.",
    faq_q10: "Ada gym atau kemudahan sukan?", faq_a10: "Ya! Kompleks Sukan Syed Sirajuddin Areeb Putra menyediakan gym, kolam renang, gelanggang badminton, futsal, dan banyak lagi. Bawa kad pelajar untuk akses.",
    faq_q11: "Mana tempat beli barang keperluan?", faq_a11: "Terdapat kedai runcit berhampiran kolej. Untuk membeli-belah lebih besar, pergi ke Kangar (10-15 minit), ada Mydin, Billion, dan Giant.",
    faq_q12: "Macam mana nak join persatuan/kelab?", faq_a12: "Semasa Minggu Orientasi, akan ada pameran kelab dan persatuan. Anda juga boleh mendaftar melalui Jabatan Hal Ehwal Pelajar atau terus hubungi kelab yang diminati.",

// Chatbot
    bot_title: "UniMate",
    bot_desc: "Dapatkan jawapan pantas tentang kehidupan kampus UniMAP",
    bot_name: "UniMate",
    bot_status: "Sentiasa sedia membantu",
    bot_welcome: "Hai! Saya UniMate. Tanya je apa-apa berkaitan kampus, fakulti, atau kehidupan di UniMAP!",
    bot_input: "Tulis soalan di sini...",
    bot_input_label: "Tulis soalan anda",
    bot_send: "Hantar",
    bot_suggestion_hint: "Cuba tanya:",
    bot_chip_college: "Di mana kolej saya?",
    bot_chip_register_course: "Cara daftar kursus",
    bot_chip_what_unimap: "Apa itu UniMAP?",
    bot_chip_money_tips: "Tips jimat duit",
    bot_chip_wifi: "WiFi kampus",
    
    // Drawer
    btn_logout: "Log Keluar",
    dark_mode: "Mod Gelap",
    
    // Dynamic JS Strings
    toast_dark: "Mod gelap diaktifkan",
    toast_light: "Mod cerah diaktifkan",
    toast_budget_positive: "Sila masukkan nilai positif sahaja.",
    toast_budget_income: "Sila masukkan pendapatan bulanan anda.",
    toast_budget_calc: "Bajet dikira!",
    toast_budget_no_hist: "Tiada sejarah untuk dipadam.",
    toast_budget_cleared: "Sejarah berjaya dipadam.",
    budget_confirm: "Anda pasti nak padam semua sejarah bajet?",
    budget_res_good: "Syabas! Anda masih ada baki RM ",
    budget_res_warn: "⚖️ Bajet cukup-cukup sahaja, kena berjimat selepas ini.",
    budget_res_bad: "⚠️ Bajet tak cukup! Baki anda: -RM ",
    budget_res_welcome: "Selamat datang semula! Baki terakhir anda → RM ",
    budget_no_hist: "Tiada rekod sejarah bajet lagi.",
    budget_hist_title: "Rekod Sejarah Bajet:\n\n",
    budget_hist_income: "Pendapatan: RM",
    budget_hist_balance: "Baki: RM",
    budget_hist_deleted: "Sejarah telah dipadam.",
    search_no_res: "Tiada hasil carian.",
    bot_default_reply: "Maaf, saya tidak mempunyai jawapan untuk soalan itu. Anda boleh hubungi pihak Universiti di talian hotline untuk bantuan lanjut."
  },
  en: {
    // General
    splash_subtitle: "New Student Guide",
    search_placeholder: "Search all sections...",
    btn_start: "Get Started",
    btn_back: "Back",
    btn_calc: "Calculate",
    btn_history: "History",
    btn_clear: "Clear",
    btn_open_map: "Open Google Maps",
    btn_login: "Login",
    btn_register: "Register",
    btn_register_now: "Register Now",
    btn_login_submit: "Login",
    btn_guest: "Browse as Guest",
    menu_guest: "Register or log in for the full experience.",
    menu_guest_login: "Log In",
    skip_link: "Skip to main content",
    
    // Hero
    hero_badge: "Welcome",
    hero_title1: "Student Guide",
    hero_title2: "AI Companion",
    hero_subtitle: "Everything you need to know as a new student, in one app.",
    hero_stat_support: "AI Support",
    hero_stat_students: "Students",
    hero_stat_faculties: "Faculties",
    hero_try_ai: "Try AI Assistant",
    hero_register_prompt: "Don't have an account?",
    chat_preview_online: "Online",
    chat_preview_msg1: "Hi! I'm your UniMate. Ask me anything about campus, courses, or student life!",
    chat_preview_msg2: "Where is the nearest cafeteria?",
    chat_preview_msg3: "The nearest cafeteria is Kafeteria Al-Ghazal, just 2 mins from Pauh Putra main gate. Want me to show you on the map?",
    chat_preview_input: "Ask me anything...",
    btn_install: "Install App",
    
    // Auth - Register
    reg_title: "Create Account",
    reg_desc: "Create your account to start using the UniMAP student guide",
    reg_name: "Full Name",
    reg_name_ph: "Ahmad bin Ali",
    reg_email: "Email",
    reg_email_ph: "ahmad@siswa.unimap.edu.my",
    reg_password: "Password",
    reg_password_ph: "Minimum 6 characters",
    reg_confirm: "Confirm Password",
    reg_confirm_ph: "Re-enter your password",
    reg_have_account: "Already have an account?",
    
    // Auth - Login
    login_title: "Login",
    login_desc: "Welcome back! Enter your details to log in",
    login_email: "Email",
    login_email_ph: "ahmad@siswa.unimap.edu.my",
    login_password: "Password",
    login_password_ph: "Enter your password",
    login_no_account: "Don't have an account?",
    
    // Auth - Errors
    auth_err_name: "Please enter your name",
    auth_err_email: "Please enter a valid email",
    auth_err_password: "Password must be at least 6 characters",
    auth_err_confirm: "Passwords do not match",
    auth_err_login: "Incorrect email or password",
    auth_err_exists: "This email is already registered",
    auth_success_register: "Registration successful! Welcome.",
    auth_success_login: "Login successful! Welcome back.",
    auth_logout: "You have been logged out",
    
    // Navigation
    menu_title: "Main Menu",
    menu_desc: "Pick a section to start exploring your UniMAP guide",
    menu_hero_badge: "Student Guide",
    menu_hero_subtitle: "What would you like to explore today?",
    menu_greeting_morning: "Good Morning!",
    menu_greeting_afternoon: "Good Afternoon!",
    menu_greeting_evening: "Good Evening!",
    menu_greeting_night: "Good Night!",
    menu_featured_chatbot_desc: "Ask anything about campus, faculties, or life at UniMAP",
    menu_cat_navigasi: "Navigation",
    menu_cat_kehidupan: "Lifestyle",
    menu_cat_pentadbiran: "Administration",
    menu_card_peta_desc: "Location & directions",
    menu_card_kursus_desc: "Faculties & programs",
    menu_card_tips_desc: "Tips from seniors",
    menu_card_kewangan_desc: "Plan monthly budget",
    menu_card_makanan_desc: "Shops & restaurants",
    menu_card_kemudahan_desc: "College, canteen, gym",
    menu_card_faq_desc: "Common questions",
    menu_card_perkhidmatan_desc: "Numbers & contacts",
    nav_home: "Home",
    nav_menu: "Menu",
    nav_tips: "Life Tips",
    nav_tips_short: "Tips",
    nav_faq: "FAQ",
    nav_bot: "UniMate",
    nav_bot_short: "Chat AI",
    nav_map: "Campus Map",
    nav_map_short: "Map",
    nav_facilities: "Facilities",
    nav_facilities_short: "Facilities",
    nav_courses: "Course Guide",
    nav_courses_short: "Course",
    nav_finance: "Finance Tips",
    nav_finance_short: "Finance",
    food_title: "Food Guide",
    food_title_short: "Food",
    srv_title: "Services Directory",
    srv_title_short: "Services",
    srv_desc: "University services contact and locations",
    srv_search_placeholder: "Search services...",
    srv_count: "services",
    srv_phone: "Phone",
    srv_email: "Email",
    srv_hours: "Operating Hours",
    srv_services: "Services",
    srv_get_directions: "Get Directions",
    srv_call: "Call",
    srv_message: "Message",
    srv_message_subject: "Inquiry about",
    srv_no_phone: "Phone number is not available.",
    srv_no_email: "Email is not available.",
    srv_no_results: "No matching services found.",

    // Map
    map_title: "Campus Map",
    map_desc: "Navigate to campus locations, residential colleges & facilities",
    map_interactive_label: "UniMAP interactive map",
    map_loading: "Loading map...",
    map_zoom_in: "Zoom in",
    map_zoom_out: "Zoom out",
    map_locate_me: "Find my location",
    map_locate_me_short: "My location",
    map_legend: "Legend",
    map_user_location: "Your Location",
    map_user_location_desc: "You are here",
    map_location_error: "Unable to get your location",
    map_geolocation_unsupported: "Geolocation is not supported by this browser",
    map_unavailable: "The map cannot be loaded right now.",
    map_colleges_title: "Colleges",
    map_colleges_desc: "Select a college to get directions",
    map_faculties_title: "Faculties",
    map_faculties_desc: "Check which campus your faculty is located at",
    map_services_title: "Services",
    map_important_title: "Important",
    btn_get_directions: "Get Directions",
    map_faculties_desc: "Check which campus your faculty is located at",
    map_college_pfi_name: "Tuanku Tengku Fauziah College",
    map_college_ksa_name: "Simpang Ampat College",
    map_college_bumita_name: "Pauh Putra College (Bumita)",
    map_college_tsag_name: "Wang Ulu College",
    map_college_hours_uniciti: "Monday to Friday (10am-6pm)<br>Saturday and Sunday (Closed)",
    map_college_hours_weekday: "Monday to Friday (8am-5pm)<br>Saturday and Sunday (Closed)",
    map_college_hours_bumita: "Monday to Friday (8am-4.30pm)<br>Saturday and Sunday (Closed)",
    map_college_hours_none: "Operating Hours: -",
    map_fac_fpk_full: "Business & Communication",
    map_fac_fkc_full: "Intelligent Computing",
    map_fac_ftkee_full: "Electrical & Electronic Engineering",
    map_fac_fkt_full: "Civil Engineering",
    map_fac_fkmp_full: "Mechanical & Manufacturing",
    map_fac_fsktm_full: "Computer Science & IT",
    map_fac_fist_full: "Industrial Science & Technology",
    map_fac_fpt_full: "Technology Management",
    map_fac_fkta_full: "Civil Engineering & Technology",
    map_fac_fkten_full: "Electronic Technology",
    map_fac_fkte_full: "Electrical Engineering & Technology",
    map_fac_fktk_full: "Chemical Engineering & Technology",
    map_fac_fktm_full: "Mechanical Engineering & Technology",
    map_fac_fpka: "Faculty of Business & Communication",
    map_fac_fpka_campus: "UniCITI Alam",
    map_fac_fkc: "FKC (Intelligent Computing)",
    map_fac_fkc_campus: "UniCITI Alam",
    map_fac_ftkee: "FTKEE (Electrical & Electronic Engineering)",
    map_fac_ftkee_campus: "Jejawi",
    map_fac_fkt: "FKT (Civil Engineering)",
    map_fac_fkt_campus: "Pauh Putra",
    map_fac_fkmp: "FKMP (Mechanical & Manufacturing Engineering)",
    map_fac_fkmp_campus: "Pauh Putra",
    map_fac_fsktm: "FSKTM (Computer Science & IT)",
    map_fac_fsktm_campus: "Pauh Putra",
    map_fac_fist: "FIST (Industrial Science & Technology)",
    map_fac_fist_campus: "Pauh Putra",
    map_fac_fpt: "FPT (Technology Management)",
    map_fac_fpt_campus: "Pauh Putra",
    map_fac_fkta: "Faculty of Civil Engineering & Technology",
    map_fac_fkta_campus: "Pauh Putra",
    map_fac_fkten: "FKTen (Electronic Engineering Technology)",
    map_fac_fkten_campus: "Pauh Putra",
    map_fac_fkte: "Faculty of Electrical Engineering & Technology",
    map_fac_fkte_campus: "Pauh Putra",
    map_fac_fktk: "Faculty of Chemical Engineering & Technology",
    map_fac_fktk_campus: "Pauh Putra",
    map_fac_fktm: "Faculty of Mechanical Engineering & Technology",
    map_fac_fktm_campus: "Pauh Putra",
    map_fac_note: "💡 Tip: All campuses are connected by free inter-campus buses.",
    map_transport_title: "Bus Stops & Transport",
    map_transport_desc: "Shuttle bus stop locations between campuses",
    map_bus_pp_pauh: "Pauh Putra → Main Stop",
    map_bus_pp_jejawi: "Pauh Putra → Jejawi",
    map_bus_uniciti: "UniCITI Alam → Pauh Putra",
    map_bus_pp_pauh_desc: "Shuttle bus to Kangar & UniCITI",
    map_bus_pp_jejawi_desc: "Bus to the FTKEE lab complex",
    map_bus_uniciti_desc: "Bus for FPK & FKC students",
    map_bus_uniciti: "Bus Route: UNICITI ALAM",
    map_bus_uniciti_desc: "Route to UniCITI Alam college",
    map_bus_pfi: "Bus Route: Kolej Tuanku Tengku Fauziah",
    map_bus_ksa: "Bus Route: Kolej Simpang Ampat",
    map_bus_bumita: "Bus Route: Kolej Pauh Putra (Bumita)",
    map_bus_tsag: "Bus Route: Kolej Wang Ulu",
    map_bus_pfi_desc: "Route to Kolej Tuanku Tengku Fauziah (PFI)",
    map_bus_ksa_desc: "Route to Kolej Simpang Ampat",
    map_bus_bumita_desc: "Route to Kolej Pauh Putra (Bumita)",
    map_bus_tsag_desc: "Route to Kolej Wang Ulu",
    map_bus_schedule: "Bus schedule: 7:00 AM to 10:00 PM (Every 30 to 60 minutes)",
    map_services_title: "Practical Services",
    map_services_desc: "Important shops & services near campus",
    map_service_atm: "ATM / Bank",
    map_service_atm_desc: "Bank Islam, CIMB, Maybank near Kangar",
    map_service_print: "Printing Shop",
    map_service_print_desc: "Print shops for assignments and projects",
    map_service_mart: "Grocery / Convenience Store",
    map_service_mart_desc: "Daily necessities near colleges",
    map_service_laundry: "Laundry",
    map_service_laundry_desc: "Self-service laundry and professional laundry services",
    map_service_surau: "Surau / Mosque",
    map_service_surau_desc: "Prayer facilities for students",
    map_practical_choose_category: "Choose service category",
    map_practical_choose_college: "Choose residential college",
    map_practical_list_title: "Nearby list",
    map_practical_empty: "Choose a category first, then choose a college to view the list.",
    map_practical_view_list: "View list",
    map_security_title: "Security & Emergency",
    map_security_desc: "Important numbers for your safety",
    map_security_guard: "UniMAP Security Department",
    map_security_number: "04-979-8555 (24 hours)",
    map_security_location: "Located at each main campus entrance",
    map_security_hours: "8:10 AM to 5:10 PM (except public holidays)",
    map_emergency_title: "University Health Centre (UniMAP)",
    map_emergency_number: "Office hours: 8:00 AM to 5:00 PM",
    map_emergency_hospital: "Hospital Tuanku Fauziah, Kangar",
    map_emergency_hours: "For emergencies outside office hours",
    map_clinic_hours: "8:00 AM to 5:00 PM (except public holidays)",
    map_after_hours_emergency: "For after-hours emergencies → Hospital Tuanku Fauziah, Kangar",
    map_parking_title: "Parking Information",
    map_parking_desc: "Rules & parking areas for students",
    map_parking_rule1: "Year 1: Not allowed to bring own vehicle",
    map_parking_rule2: "Year 2+: Must register & get parking sticker",
    map_parking_location: "Available at all colleges & campuses",
    map_venue_title: "Tuanku Chancellor Hall (DTC)",
    map_venue_desc: "Location for new student registration & orientation",
    map_venue_name: "Tuanku Chancellor Hall (DTC) UniMAP",
    map_venue_location: "Pauh Putra Campus, Arau",
    map_venue_tip: "📍 Location for Orientation Week & Registration",

    // Tips
    tips_title: "Life Tips (New Students)",
    tips_desc: "Helpful advice from seniors for the best UniMAP experience",
    tips_cat_academic: "Academic",
    tips_cat_life: "Lifestyle",
    tips_cat_finance: "Finance",
    tips_cat_social: "Social",

    // Facilities
    fac_title: "Facilities",
    fac_desc: "Explore important facilities around UniMAP campus",
    fac_get_directions: "Get Directions",

    // Campus 1: UniCITI Alam
    fac_campus1_title: "UniCITI Alam Campus",
    fac_campus1_subtitle: "Main hub for technology and management programs (Sungai Chuchuh, Padang Besar)",
    fac_campus1_faculties: "New Faculties",
    fac_campus1_faculties_desc: "Fully houses the Faculty of Business & Communication (FPK) and Faculty of Engineering Technology",
    fac_campus1_academic: "Academic",
    fac_campus1_academic_desc: "FPK administrative office, modern lecture halls, and technology labs",
    fac_campus1_residence: "Residence",
    fac_campus1_residence_desc: "UniCITI Alam Residential College (Student apartments with shops and cafeteria below)",
    fac_campus1_social: "Social Facilities",
    fac_campus1_social_desc: "Business center, mini gymnasium, and student activity areas",

    // Campus 2: Pauh Putra
    fac_campus2_title: "Pauh Putra Alam Campus",
    fac_campus2_subtitle: "Largest administrative and technical center (Main Campus, Arau)",
    fac_campus2_admin: "Administration & Reference",
    fac_campus2_admin_desc: "Chancellery Building and Tuanku Syed Faizuddin Putra Library (PTSFP)",
    fac_campus2_sports: "Sports",
    fac_campus2_sports_desc: "Syed Sirajuddin Areeb Putra Stadium, squash courts, tennis courts, and woodball field",
    fac_campus2_academic: "Academic",
    fac_campus2_academic_desc: "Engineering faculties, Engineering Center, and Dewan Ilmu Complex",
    fac_campus2_residence: "Residence",
    fac_campus2_residence_desc: "Bumita and PFI Residential Colleges",
    fac_campus2_health: "Health",
    fac_campus2_health_desc: "University Health Center (Campus Clinic)",

    // Campus 3: Jejawi & Kangar
    fac_campus3_title: "Jejawi & Kangar Campus",
    fac_campus3_jejawi: "Jejawi",
    fac_campus3_jejawi_desc: "Jejawi Complexes 1, 2, & 3 focusing on engineering and technical labs",
    fac_campus3_kangar: "Kangar",
    fac_campus3_kangar_desc: "UniMAP Cultural Center (FPK was previously around Kangar, but has now moved to UniCITI)",
    fac_campus3_residence: "Residence",
    fac_campus3_residence_desc: "Tan Sri Aishah Ghani Residential College (Wang Ulu) and Tun Abdullah Ahmad Badawi Residential College (Simpang Empat)",

    // Campus 4: Transport
    fac_campus4_title: "Transportation System (Mobility)",
    fac_campus4_bus: "Shuttle Bus",
    fac_campus4_bus_desc: "Directly connects UniCITI Alam Campus (FPK) with Pauh Putra and Jejawi campuses daily according to class schedule",
    fac_campus4_bike: "U-Sikal",
    fac_campus4_bike_desc: "Bicycle station within Pauh Putra Campus to facilitate movement between faculties and colleges",

    // Category: Learning & Research
    fac_cat_learning: "Learning & Research Facilities",
    fac_learn_halls: "Lecture Halls/Rooms",
    fac_learn_halls_desc: "Lecture halls, classrooms and examination halls",
    fac_learn_lib: "PTSFP Library",
    fac_learn_lib_desc: "Tuanku Syed Faizuddin Putra Library (PTSFP)",
    fac_learn_labs: "Laboratories",
    fac_learn_labs_desc: "Specialized teaching and research laboratories",
    fac_learn_factory: "Teaching Factory",
    fac_learn_factory_desc: "Engineering center and teaching factory",
    fac_learn_heart: "A-HEART Therapy",
    fac_learn_heart_desc: "A-HEART therapy facilities for autistic children",

    // Category: Accommodation & Student Life
    fac_cat_living: "Accommodation & Student Life",
    fac_live_college: "Residential Colleges",
    fac_live_college_desc: "Student residential colleges across all campuses",
    fac_live_cafeteria: "Cafeteria/Student Center",
    fac_live_cafeteria_desc: "Cafeteria and student center for dining and activities",
    fac_live_clinic: "Health Clinic",
    fac_live_clinic_desc: "Health clinic and medical services",

    // Category: Transport & Infrastructure
    fac_cat_transport: "Transport & Infrastructure",
    fac_trans_bus: "UniMAP Bus",
    fac_trans_bus_desc: "UniMAP bus system (equipped with Wi-Fi) for inter-campus movement (Pauh Putra, Sungai Chuchuh, Kangar, Jejawi)",
    fac_trans_bike: "U-Sikal",
    fac_trans_bike_desc: "U-Sikal project (bicycle facility) at Pauh Putra Alam Campus",
    fac_trans_ict: "ICT & Internet",
    fac_trans_ict_desc: "ICT services and seamless internet access",

    // Category: Sports & Recreation
    fac_cat_sports: "Sports & Recreation Center",
    fac_sports_gym: "Gymnasium",
    fac_sports_gym_desc: "Gymnasium for exercise and fitness",
    fac_sports_field: "Field & Track",
    fac_sports_field_desc: "Football field and athletics track",
    fac_sports_courts: "Sports Courts",
    fac_sports_courts_desc: "Volleyball, netball, tennis, squash, handball, petanque, basketball, and sepak takraw",
    fac_sports_woodball: "Woodball Field",
    fac_sports_woodball_desc: "Woodball field for outdoor sports activities",

    fac_note: "Information provided as a location guide to help new students.",

    // Courses
    crs_title: "Course Guide",
    crs_desc: "Faculties, programs and entry requirements to UniMAP",
    crs_requirements_title: "Entry Requirements",
    crs_requirements_desc: "Candidate categories eligible to apply for UniMAP programs via UPUOnline",
    crs_req_spm_title: "SPM LEAVERS",
    crs_req_spm_a: "Category A", crs_req_spm_a_desc: "Current Year SPM",
    crs_req_spm_b: "Category B", crs_req_spm_b_desc: "Previous Year SPM",
    crs_req_stpm_title: "STPM / EQUIVALENT LEAVERS",
    crs_req_stpm_s: "Category S", crs_req_stpm_s_desc: "Current Year STPM (Science)",
    crs_req_stpm_a: "Category A", crs_req_stpm_a_desc: "Current Year STPM (Arts)",
    crs_req_stpm_t: "Category T", crs_req_stpm_t_desc: "Current Year STAM",
    crs_req_matrik_title: "Matriculation / Foundation:",
    crs_req_matrik_n: "Matriculation / Foundation Science / Computer Science",
    crs_req_matrik_p: "Matriculation Accountancy",
    crs_req_matrik_m: "Foundation Social Sciences",
    crs_req_matrik_k: "Foundation Engineering",
    crs_req_matrik_j: "Matriculation Engineering",
    crs_req_matrik_v: "Polytechnic TVET Foundation",
    crs_req_matrik_l: "TESL",
    crs_req_matrik_u: "Law",
    crs_req_diploma_title: "Diploma / Equivalent:",
    crs_req_diploma_g1: "Public University Diploma",
    crs_req_diploma_h: "Polytechnic / Community College Diploma (Related)",
    crs_req_diploma_r: "Polytechnic / Community College Diploma (Same Field)",
    crs_req_note: "Refer to <strong>e-Panduan UPUOnline</strong> at <a href=\"https://online.mohe.gov.my/epanduan/kategoriCalon\" target=\"_blank\" rel=\"noopener\">online.mohe.gov.my/epanduan</a> for the complete and updated list.",
    crs_level_diploma: "Diploma",
    crs_level_bachelor: "Bachelor's Degree",
    crs_faculties_title: "Faculties & Study Programs",
    crs_faculties_desc: "List of faculties and programs at all levels offered at UniMAP",
    crs_fkta: "Faculty of Civil Engineering & Technology",
    crs_fkta_d1: "Environmental Engineering",
    crs_fkta_1: "Civil Engineering", crs_fkta_2: "Environmental Engineering", crs_fkta_3: "Civil Engineering Tech (Construction)", crs_fkta_4: "Building Construction Tech",
    crs_fkten: "Faculty of Electronic Engineering & Technology",
    crs_fkten_d1: "Electronic Engineering",
    crs_fkten_1: "Microelectronic Engineering", crs_fkten_2: "Biomedical Electronic Engineering", crs_fkten_3: "Electronic Engineering", crs_fkten_4: "Industrial Electronic Automation Tech", crs_fkten_5: "Electronic Engineering Tech (Electronic Systems)", crs_fkten_6: "Electronic Engineering Tech (Telecommunication Design)",
    crs_fkte: "Faculty of Electrical Engineering & Technology",
    crs_fkte_d1: "Electrical Engineering", crs_fkte_d2: "Mechatronic Engineering",
    crs_fkte_1: "Electrical Engineering", crs_fkte_2: "Mechatronic Engineering", crs_fkte_3: "Electrical Eng Tech (Robotics & Automation)", crs_fkte_4: "Electrical System Maintenance Tech", crs_fkte_5: "Electrical Eng Tech (Industrial Power)",
    crs_fktk: "Faculty of Chemical Engineering & Technology",
    crs_fktk_d1: "Materials Engineering", crs_fktk_d2: "Chemical Engineering Technology", crs_fktk_d3: "Polymer Engineering Technology",
    crs_fktk_1: "Chemical Engineering", crs_fktk_2: "Materials Engineering", crs_fktk_3: "Polymer Engineering", crs_fktk_4: "Chemical Eng Tech (Industrial Biotechnology)", crs_fktk_5: "Chemical Eng Tech (Food Technology)", crs_fktk_6: "Chemical Eng Tech (Industrial Chemical Process)",
    crs_fktm: "Faculty of Mechanical Engineering & Technology",
    crs_fktm_d1: "Manufacturing Engineering", crs_fktm_d2: "Mechanical Engineering Technology",
    crs_fktm_1: "Mechanical Engineering", crs_fktm_2: "Manufacturing Engineering", crs_fktm_3: "Agricultural Engineering", crs_fktm_4: "Automotive Technology", crs_fktm_5: "Welding Technology", crs_fktm_6: "Industrial Machining Technology", crs_fktm_7: "Mechanical Eng Tech (Product Design)", crs_fktm_8: "Mechanical Eng Tech (Materials Processing)",
    crs_fpk: "Faculty of Business & Communication",
    crs_fpk_1: "New Media Communication", crs_fpk_2: "International Business", crs_fpk_3: "Engineering Entrepreneurship", crs_fpk_4: "Interactive Media Technology",
    crs_fkc: "Faculty of Intelligent Computing",
    crs_fkc_d1: "Computer Engineering",
    crs_fkc_1: "Data Science (Artificial Intelligence)", crs_fkc_2: "Computer Engineering",
    crs_note: "For the latest information on courses, credits, and fees, please visit the <a href=\"https://www.unimap.edu.my/index.php/ms/\" target=\"_blank\" rel=\"noopener\">UniMAP portal</a>.",

    // Finance
    fin_title: "Finance Tips",
    fin_desc: "Plan and manage your monthly expenses wisely",
    fin_calc_title: "Budget Calculator",
    fin_income: "Income (RM)",
    fin_food: "Food (RM)",
    fin_transport: "Transport (RM)",
    fin_other: "Others (RM)",
    fin_food_lbl: "Food",
    fin_transport_lbl: "Transport",
    fin_other_lbl: "Others",
    fin_balance_lbl: "Balance",

    // FAQ
    faq_title: "FAQ",
    faq_desc: "Frequently asked questions for new students",
    faq_search: "Search questions...",
    faq_no_results: "No matching questions found.",
    faq_q1: "How do I check my class schedule?", faq_a1: "You can check through the UniMAP student portal at <strong>studentportal.unimap.edu.my</strong> or the e-learning system.",
    faq_q2: "Are the colleges far from classes?", faq_a2: "It depends on your college and faculty location. Most colleges are within a 5-15 minute drive. Use the map in this app to navigate.",
    faq_q3: "How can I save money?", faq_a3: "Use the budget calculator in this app, cook your own meals when possible, and use student discounts. Avoid buying unnecessary items early in the semester.",
    faq_q4: "How do I connect to campus WiFi?", faq_a4: "Select the <strong>UniMAP-WiFi</strong> network and log in using your student ID and portal password. Contact the ICT Center if you have issues.",
    faq_q5: "When is course registration?", faq_a5: "Course registration usually opens 1-2 weeks before the semester starts. Check the exact dates on the student portal or notices from your faculty.",
    faq_q6: "Can I bring a car to campus?", faq_a6: "Yes, but you need to register the vehicle and get a parking sticker from the Security Department. First-year students may have certain restrictions.",
    faq_q7: "What to do if I get sick?", faq_a7: "Go to the UniMAP Health Center (during office hours). Basic treatment is free for students. For emergencies after hours, go to Tuanku Fauziah Hospital, Kangar.",
    faq_q8: "Until what time is the library open?", faq_a8: "The UniMAP Library is usually open from 8:00 AM to 10:00 PM (Sunday-Thursday). Hours may vary during semester breaks and exams.",
    faq_q9: "How do I apply for scholarships/loans?", faq_a9: "Apply for PTPTN via <strong>ptptn.gov.my</strong>. For other scholarships (JPA, State Foundations, etc.), check at the Student Affairs Department or their respective portals.",
    faq_q10: "Is there a gym or sports facilities?", faq_a10: "Yes! The Syed Sirajuddin Areeb Putra Sports Complex offers a gym, swimming pool, badminton and futsal courts, and more. Bring your student ID for access.",
    faq_q11: "Where can I buy daily necessities?", faq_a11: "There are grocery stores near the colleges. For larger shopping trips, go to Kangar (10-15 mins), there are Mydin, Billion, and Giant.",
    faq_q12: "How do I join clubs/societies?", faq_a12: "During Orientation Week, there will be an exhibition of clubs and societies. You can also register through the Student Affairs Department or contact the club directly.",

// Chatbot
    bot_title: "UniMate",
    bot_desc: "Get quick answers about campus life at UniMAP",
    bot_name: "UniMate",
    bot_status: "Always ready to help",
    bot_welcome: "Hi! I'm UniMate. Ask me anything about the campus, faculties, or life at UniMAP!",
    bot_input: "Type your question here...",
    bot_input_label: "Write your question",
    bot_send: "Send",
    bot_suggestion_hint: "Try asking:",
    bot_chip_college: "Where is my college?",
    bot_chip_register_course: "How to register courses",
    bot_chip_what_unimap: "What is UniMAP?",
    bot_chip_money_tips: "Money saving tips",
    bot_chip_wifi: "Campus WiFi",

    // Drawer
    btn_logout: "Logout",
    dark_mode: "Dark Mode",

    // Dynamic JS Strings
    toast_dark: "Dark mode activated",
    toast_light: "Light mode activated",
    toast_budget_positive: "Please enter positive values only.",
    toast_budget_income: "Please enter your monthly income.",
    toast_budget_calc: "Budget calculated!",
    toast_budget_no_hist: "No history to delete.",
    toast_budget_cleared: "History successfully deleted.",
    budget_confirm: "Are you sure you want to delete all budget history?",
    budget_res_good: "Good job! You still have a balance of RM ",
    budget_res_warn: "Budget is just enough, you need to save from now on.",
    budget_res_bad: "Insufficient budget! Your balance: -RM ",
    budget_res_welcome: "Welcome back! Your last balance → RM ",
    budget_no_hist: "No budget history records yet.",
    budget_hist_title: "Budget History Records:\n\n",
    budget_hist_income: "Income: RM",
    budget_hist_balance: "Balance: RM",
    budget_hist_deleted: "History has been deleted.",
search_no_res: "No search results.",
    bot_default_reply: "Sorry, I don't have an answer for that question. You can contact the University hotline for further assistance.",
    
    // Food Guide
    food_title: "Food Guide",
    food_desc: "Food options around UniMAP campus",
    food_tab_cafeteria: "Cafeteria",
    food_tab_nearby: "Nearby Shops",
    food_tab_delivery: "Delivery",
    food_hours: "Operating Hours",
    food_price: "Price",
    food_location: "Location",
    food_rating: "Rating",
    food_budget_tip: "Food Budget Tips",
    food_budget_cheap: "RM 5 and below: College cafeteria / Roti canai",
    food_budget_medium: "RM 5 to RM 15: Main cafeteria / Warung",
    food_budget_high: "RM 15+: Outside eateries / Food delivery",
    food_delivery_available: "Available",
    food_delivery_unavailable: "Not available",
    
    // Services Directory
    srv_title: "Services Directory",
    srv_desc: "University services contact and locations",
    srv_search_placeholder: "Search services...",
    srv_tab_academic: "Academic",
    srv_tab_student: "Student Affairs",
    srv_tab_support: "Support",
    srv_tab_finance: "Finance",
    srv_phone: "Phone",
    srv_email: "Email",
    srv_hours: "Operating Hours",
    srv_services: "Services",
    srv_get_directions: "Get Directions",
    srv_call: "Call",
    srv_no_results: "No matching services found."
  }
};

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  if (typeof lucide!== 'undefined') {
    lucide.createIcons();
    document.documentElement.classList.add('icons-ready');
  }

// ============================================
  // INITIALIZATION
  // ============================================
  initLanguage();
  initDarkMode();
  initDrawer();
  initNavigation();
  initAuth();
  initFAQ();
  initBudgetCalculator();
  initChatbot();
  initGlobalSearch();
  initMapButtons();
  initTips();
  initFacilityAccordion();
  initMapTabs();
  initPracticalServices();
  initLeafletMap();
  initFoodGuide();
  initServicesDirectory();
  initMenuHero();

// Handle initial hash or check auth
  const initialHash = window.location.hash.slice(1);
  if (isAuthenticated()) {
    if (initialHash && document.getElementById(initialHash) && initialHash!== 'home' && initialHash!== 'login' && initialHash!== 'daftar') {
      navigateTo(initialHash, false);
    } else {
      navigateTo('menu', false);
    }
    updateAuthUI(true);
  } else {
    if (initialHash && document.getElementById(initialHash)) {
      navigateTo(initialHash, false);
    } else {
      navigateTo('home', false);
    }
    updateAuthUI(false);
  }
});

// Helper to re-initialize icons in dynamically added elements
function updateIcons() {
  if (typeof lucide!== 'undefined') {
    // createIcons is idempotent, skips already-rendered elements
    lucide.createIcons();
  }
}

/* ============================================
   LANGUAGE TOGGLE
   ============================================ */
function initLanguage() {
  applyTranslations();
  document.documentElement.lang = currentLang;
}

function applyTranslations() {
  const dict = i18n[currentLang];
  
  // Translate textContent
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) {
      // For elements with HTML (like crs_note, faq_a1)
      if (dict[key].includes('<')) {
        el.innerHTML = dict[key];
      } else {
        el.textContent = dict[key];
      }
    }
  });

  // Translate placeholders
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (dict[key]) {
      el.placeholder = dict[key];
    }
  });

  document.querySelectorAll('[data-i18n-aria-label]').forEach(el => {
    const key = el.getAttribute('data-i18n-aria-label');
    if (dict[key]) {
      el.setAttribute('aria-label', dict[key]);
    }
  });

  document.querySelectorAll('[data-i18n-title]').forEach(el => {
    const key = el.getAttribute('data-i18n-title');
    if (dict[key]) {
      el.setAttribute('title', dict[key]);
    }
  });

  // Translate chatbot query payloads so quick replies send the visible language.
  document.querySelectorAll('[data-i18n-query]').forEach(el => {
    const key = el.getAttribute('data-i18n-query');
    if (dict[key]) {
      el.setAttribute('data-query', dict[key]);
    }
  });
}

function t(key) {
  return i18n[currentLang][key] || key;
}

/* ============================================
   DARK MODE
   ============================================ */

function initDarkMode() {
  const drawerDarkModeCheck = document.getElementById('drawerDarkModeCheck');

  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) {
    setDarkMode(savedTheme === 'dark');
  } else {
    // Follow system preference
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    setDarkMode(prefersDark);
  }

  // Listen for system preference changes
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (!localStorage.getItem('theme')) {
      setDarkMode(e.matches);
    }
  });
}

function setDarkMode(isDark) {
  if (isDark) {
    document.documentElement.setAttribute('data-theme', 'dark');
    localStorage.setItem('theme', 'dark');
  } else {
    document.documentElement.removeAttribute('data-theme');
    localStorage.setItem('theme', 'light');
  }
}

/* ============================================
   DRAWER (Side Navigation)
   ============================================ */

function initDrawer() {
  const openBtn = document.getElementById('menuDrawerBtn');
  const closeBtn = document.getElementById('drawerCloseBtn');
  const drawer = document.getElementById('drawer');
  const overlay = document.getElementById('drawerOverlay');
  const darkModeCheck = document.getElementById('drawerDarkModeCheck');
  const drawerLangBtn = document.getElementById('drawerLangBtn');

  // Sync dark mode checkbox with current state
  if (darkModeCheck) {
    darkModeCheck.checked = document.documentElement.getAttribute('data-theme') === 'dark';
    darkModeCheck.addEventListener('change', () => {
      setDarkMode(darkModeCheck.checked);
    });
  }

  // Listen for dark mode changes from other sources (e.g., system preference)
  const origSetDarkMode = setDarkMode;
  const origUpdateIcons = updateIcons;
  setDarkMode = function(isDark) {
    origSetDarkMode(isDark);
    if (darkModeCheck) darkModeCheck.checked = isDark;
  };

  function openDrawer() {
    if (drawer) {
      drawer.hidden = false;
      drawer.classList.add('drawer--visible');
      drawer.setAttribute('aria-hidden', 'false');
    }
    if (overlay) {
      overlay.hidden = false;
      overlay.classList.add('drawer-overlay--visible');
    }
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    if (drawer) {
      drawer.classList.remove('drawer--visible');
      drawer.setAttribute('aria-hidden', 'true');
      setTimeout(() => { drawer.hidden = true; }, 350);
    }
    if (overlay) {
      overlay.classList.remove('drawer-overlay--visible');
      setTimeout(() => { overlay.hidden = true; }, 350);
    }
    document.body.style.overflow = '';
  }

  if (openBtn) openBtn.addEventListener('click', openDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  if (overlay) overlay.addEventListener('click', closeDrawer);

  // Close drawer on nav item click
  if (drawer) {
    drawer.addEventListener('click', (e) => {
      const navItem = e.target.closest('[data-nav]');
      if (navItem) {
        setTimeout(closeDrawer, 150);
      }
    });
  }

  // Update drawer language label
  if (drawerLangBtn) {
    const updateLangLabel = () => {
      drawerLangBtn.innerHTML = `<i data-lucide="globe"></i><span>${currentLang === 'ms'? 'English' : 'Bahasa Melayu'}</span>`;
      updateIcons();
    };
    updateLangLabel();

    // Intercept language toggle
    drawerLangBtn.addEventListener('click', () => {
      currentLang = currentLang === 'ms'? 'en' : 'ms';
      localStorage.setItem('language', currentLang);
      const toggleBtn = document.getElementById('langToggleBtn');
      if (toggleBtn) toggleBtn.querySelector('.lang-text').textContent = currentLang === 'ms'? 'EN' : 'MS';
      applyTranslations();
      renderPracticalServices();
      renderServicesContent();
      renderFoodContent();
      if (unimapMap) {
        loadMapMarkers(currentMapCategory);
      }
      document.documentElement.lang = currentLang;
      updateLangLabel();
      // Update dynamic content
      if (document.getElementById('tipContent').innerHTML!== '') {
        document.getElementById('tipContent').hidden = true;
      }
      const incomeVal = parseFloat(document.getElementById('income').value) || 0;
      if (incomeVal > 0) {
        const foodVal = parseFloat(document.getElementById('food').value) || 0;
        const transportVal = parseFloat(document.getElementById('transport').value) || 0;
        const otherVal = parseFloat(document.getElementById('other').value) || 0;
        const balanceVal = incomeVal - foodVal - transportVal - otherVal;
        updateBudgetChart(incomeVal, foodVal, transportVal, otherVal, balanceVal);
      }
      if (budgetResultMode === 'history') {
        loadHistory();
      } else if (budgetResultMode === 'saved') {
        loadBudget();
      } else if (budgetResultMode === 'calculated') {
        refreshCalculatedBudgetResult();
      } else if (budgetResultMode === 'cleared') {
        const resultEl = document.getElementById('budgetResult');
        if (resultEl) resultEl.textContent = t('budget_hist_deleted');
      }
      // Update drawer nav labels
      if (drawer) {
        drawer.querySelectorAll('[data-i18n]').forEach(el => {
          const key = el.getAttribute('data-i18n');
          const dict = i18n[currentLang];
          if (dict[key]) el.textContent = dict[key];
        });
      }
    });
  }

  // Store closeDrawer for logout
  window.__closeDrawer = closeDrawer;
}

/* ============================================
   NAVIGATION / ROUTING
   ============================================ */

// Swipe-to-go-back gesture
(function initSwipeBack() {
  let touchStartX = 0;
  let touchStartY = 0;
  let swiping = false;

  document.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
    touchStartY = e.changedTouches[0].screenY;
    swiping = true;
  }, { passive: true });

  document.addEventListener('touchmove', (e) => {
    if (!swiping) return;
    // Prevent vertical scroll interference
    const diffX = Math.abs(e.changedTouches[0].screenX - touchStartX);
    const diffY = Math.abs(e.changedTouches[0].screenY - touchStartY);
    if (diffY > diffX) {
      swiping = false;
    }
  }, { passive: true });

  document.addEventListener('touchend', (e) => {
    if (!swiping) return;
    swiping = false;
    const diffX = touchStartX - e.changedTouches[0].screenX;
    // Swipe right (negative diffX) with threshold > 60px
    if (diffX < -60) {
      const activeSection = document.querySelector('.section--active');
      if (!activeSection) return;
      const id = activeSection.id;
      // Sections that can go "back" to home or menu
      const backMap = {
        peta: 'menu', tips: 'menu', kemudahan: 'menu',
        kursus: 'menu', kewangan: 'menu', faq: 'menu', chatbot: 'menu',
        makanan: 'menu', perkhidmatan: 'menu',
        login: 'home', daftar: 'home'
      };
      const target = backMap[id];
      if (target) navigateTo(target);
    }
  }, { passive: true });
})();

/* ============================================
   MENU HERO (Welcome Section)
   ============================================ */

function initMenuHero() {
  updateMenuHeroGreeting();
  
  // Update user info if logged in
  const userNameEl = document.getElementById('menuHeroUserName');
  const userContainerEl = document.getElementById('menuHeroUser');
  
  if (userNameEl && userContainerEl) {
    const session = getSession();
    if (session && session.name) {
      userNameEl.textContent = session.name;
      userContainerEl.hidden = false;
    } else {
      userContainerEl.hidden = true;
    }
  }
}

function updateMenuHeroGreeting() {
  const greetingEl = document.getElementById('menuHeroGreeting');
  if (!greetingEl) return;
  
  const hour = new Date().getHours();
  let greetingKey;
  
  if (hour >= 5 && hour < 12) {
    greetingKey = 'menu_greeting_morning';
  } else if (hour >= 12 && hour < 15) {
    greetingKey = 'menu_greeting_afternoon';
  } else if (hour >= 15 && hour < 19) {
    greetingKey = 'menu_greeting_evening';
  } else {
    greetingKey = 'menu_greeting_night';
  }
  
  greetingEl.textContent = t(greetingKey);
}

/* ============================================
   NAVIGATION / ROUTING
   ============================================ */

function initNavigation() {
  document.addEventListener('click', (e) => {
    const navBtn = e.target.closest('[data-nav]');
    if (navBtn) {
      e.preventDefault();
      const target = navBtn.dataset.nav;
      navigateTo(target);
    }
  });

  window.addEventListener('hashchange', () => {
    const hash = window.location.hash.slice(1);
    if (hash && document.getElementById(hash)) {
      navigateTo(hash, false);
    }
  });
}

function navigateTo(sectionId, pushState = true) {
  const sections = document.querySelectorAll('.section');
  const target = document.getElementById(sectionId);

  if (!target) return;

  sections.forEach(sec => sec.classList.remove('section--active'));
  target.classList.add('section--active');

  if (pushState) {
    window.location.hash = sectionId;
  }

  // Bottom nav visibility: hide on auth sections
  const authSections = ['home', 'login', 'daftar'];
  const isAuthSection = authSections.includes(sectionId);
  const bottomNav = document.querySelector('.bottom-nav');
  if (bottomNav) {
    bottomNav.style.display = isAuthSection? 'none' : 'flex';
  }

  // Header controls: hide on landing page, login, and register
  const menuDrawerBtn = document.getElementById('menuDrawerBtn');
  const globalSearchBtn = document.getElementById('globalSearchBtn');
  const headerLeft = document.querySelector('.header__left');
  const headerRight = document.querySelector('.header__right');
  const isLandingPage = ['home', 'login', 'daftar'].includes(sectionId);
  
  console.log(`navigateTo: ${sectionId}, isLandingPage: ${isLandingPage}`);
  
  // Hide left/right sections but keep them in layout for centering
  if (headerLeft) {
    headerLeft.style.visibility = isLandingPage? 'hidden' : 'visible';
    headerLeft.style.opacity = isLandingPage? '0' : '1';
  }
  if (headerRight) {
    headerRight.style.visibility = isLandingPage? 'hidden' : 'visible';
    headerRight.style.opacity = isLandingPage? '0' : '1';
  }

  updateBottomNav(sectionId);
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Show/hide guest banner
  const guestBanner = document.getElementById('guestBanner');
  if (guestBanner) {
    guestBanner.hidden = sectionId!== 'menu' || isAuthenticated();
  }

  if (sectionId === 'kewangan') {
    loadBudget();
  }

  // Update menu hero greeting when navigating to menu
  if (sectionId === 'menu') {
    initMenuHero();
  }

  // Fix Leaflet map not rendering when section becomes visible
  if (sectionId === 'peta' && unimapMap) {
    setTimeout(() => unimapMap.invalidateSize({ animate: false }), 100);
  }
}

function updateBottomNav(activeSectionId) {
  const navItems = document.querySelectorAll('.bottom-nav__item');
  navItems.forEach(item => {
    const navTarget = item.dataset.nav;
    const isMenuRelated = activeSectionId!== 'home' && activeSectionId!== 'tips' && activeSectionId!== 'faq' && activeSectionId!== 'chatbot' && activeSectionId!== 'peta';
    const isActive = navTarget === activeSectionId || (navTarget === 'menu' && isMenuRelated);
    
    item.classList.toggle('bottom-nav__item--active', isActive);
    item.setAttribute('aria-current', isActive? 'page' : 'false');
  });
}

/* ============================================
   LEAFLET INTERACTIVE MAP
   ============================================ */

let unimapMap = null;
let mapMarkers = [];
let currentMapCategory = 'kolej';
let budgetResultMode = null;

// Custom marker colors by category
const markerColors = {
  kolej: '#3B82F6',      // Blue
  fakulti: '#8B5CF6',     // Purple
  transport: '#F59E0B',   // Amber
  perkhidmatan: '#10B981', // Emerald
  penting: '#F43F5E'      // Rose
};

// College/Facility data with coordinates
const mapData = {
  kolej: [
    { name: 'UNICITI ALAM', lat: 6.649696532665508, lng: 100.2565299168842, badge: 'UniCITI Alam', phone: '04-945 6203', address: 'Padang Besar, Perlis' },
    { name: 'Kolej Tuanku Tengku Fauziah', nameKey: 'map_college_pfi_name', lat: 6.460277310792589, lng: 100.3594837230623, badge: 'PFI', phone: '04-987 1356', address: 'Arau, Perlis' },
    { name: 'Kolej Simpang Ampat', nameKey: 'map_college_ksa_name', lat: 6.33580959127563, lng: 100.19098965655039, badge: 'KSA', phone: '04-987 1356', address: 'Simpang Ampat, Perlis' },
    { name: 'Kolej Pauh Putra (Bumita)', nameKey: 'map_college_bumita_name', lat: 6.459773872747256, lng: 100.34447965549364, badge: 'Bumita', phone: '012-756 5582', address: 'Arau, Perlis' },
    { name: 'Kolej Wang Ulu', nameKey: 'map_college_tsag_name', lat: 6.462609325405136, lng: 100.16378012172419, badge: 'TSAG', phone: '04-979 8800', address: 'Kangar, Perlis' }
  ],
  fakulti: [
    { name: 'Fakulti Perniagaan & Komunikasi', nameKey: 'map_fac_fpka', lat: 6.649481847878008, lng: 100.25652436546952, badge: 'UniCITI' },
    { name: 'Fakulti Kejuruteraan & Teknologi Kimia', nameKey: 'map_fac_fktk', lat: 6.649681847878008, lng: 100.25672436546952, badge: 'UniCITI' },
    { name: 'Fakulti Kejuruteraan & Teknologi Mekanikal', nameKey: 'map_fac_fktm', lat: 6.459685835555602, lng: 100.3443674155534, badge: 'Bumita' },
    { name: 'Fakulti Kejuruteraan & Teknologi Elektrik', nameKey: 'map_fac_fkte', lat: 6.459785835555602, lng: 100.3444674155534, badge: 'Bumita' },
    { name: 'Fakulti Kejuruteraan & Teknologi Mekanikal', nameKey: 'map_fac_fktm', lat: 6.459979299382126, lng: 100.35923584273512, badge: 'Tengku Fauziah (PFI)' },
    { name: 'Fakulti Kejuruteraan & Teknologi Elektrik', nameKey: 'map_fac_fkte', lat: 6.4600792993821265, lng: 100.35933584273512, badge: 'Tengku Fauziah (PFI)' },
    { name: 'Fakulti Kejuruteraan & Teknologi Awam', nameKey: 'map_fac_fkta', lat: 6.336028412797723, lng: 100.19094976534025, badge: 'Simpang Empat' }
  ],
  transport: [
    { name: 'Pauh Putra → Hentian Utama', lat: 6.4600649261138905, lng: 100.35651535893612, badge: 'Route 1' },
    { name: 'Pauh Putra → Jejawi', lat: 6.461412360541334, lng: 100.35000794388839, badge: 'Route 2' },
    { name: 'UniCITI Alam → Pauh Putra', lat: 6.649696532665508, lng: 100.2565299168842, badge: 'Route 3' }
  ],
  perkhidmatan: [],
  penting: [
    { name: 'Dewan Tuanku Canselor (DTC) UniMAP', nameKey: 'map_venue_name', lat: 6.458257193399896, lng: 100.35822569629015, badge: 'Venue' }
  ]
};

mapData.transport = [
  { name: 'Laluan Bas: UNICITI ALAM', nameKey: 'map_bus_uniciti', lat: 6.649696532665508, lng: 100.2565299168842, badge: 'UniCITI Alam', address: 'Padang Besar, Perlis', route: [[6.458257193399896, 100.35822569629015], [6.649696532665508, 100.2565299168842]] },
  { name: 'Laluan Bas: Kolej Tuanku Tengku Fauziah', nameKey: 'map_bus_pfi', lat: 6.460277310792589, lng: 100.3594837230623, badge: 'PFI', address: 'Arau, Perlis', route: [[6.458257193399896, 100.35822569629015], [6.460277310792589, 100.3594837230623]] },
  { name: 'Laluan Bas: Kolej Simpang Ampat', nameKey: 'map_bus_ksa', lat: 6.33580959127563, lng: 100.19098965655039, badge: 'KSA', address: 'Simpang Ampat, Perlis', route: [[6.458257193399896, 100.35822569629015], [6.33580959127563, 100.19098965655039]] },
  { name: 'Laluan Bas: Kolej Pauh Putra (Bumita)', nameKey: 'map_bus_bumita', lat: 6.459773872747256, lng: 100.34447965549364, badge: 'Bumita', address: 'Arau, Perlis', route: [[6.458257193399896, 100.35822569629015], [6.459773872747256, 100.34447965549364]] },
  { name: 'Laluan Bas: Kolej Wang Ulu', nameKey: 'map_bus_tsag', lat: 6.462609325405136, lng: 100.16378012172419, badge: 'TSAG', address: 'Kangar, Perlis', route: [[6.458257193399896, 100.35822569629015], [6.462609325405136, 100.16378012172419]] }
];

function createCustomIcon(color, category) {
  return L.divIcon({
    className: 'custom-map-marker',
    html: `<div style="
      background: ${color};
      width: 36px;
      height: 36px;
      border-radius: 50% 50% 50% 0;
      transform: rotate(-45deg);
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 4px 12px rgba(0,0,0,0.3);
      border: 3px solid white;
    ">
      <div style="
        transform: rotate(45deg);
        color: white;
        font-size: 14px;
        font-weight: bold;
      ">${category === 'kolej'? '🏠' : category === 'fakulti'? '🎓' : category === 'transport'? '🚌' : category === 'perkhidmatan'? '🏪' : '📍'}</div>
    </div>`,
    iconSize: [36, 36],
    iconAnchor: [18, 36],
    popupAnchor: [0, -36]
  });
}

function initLeafletMap() {
  const mapContainer = document.getElementById('unimapMap');
  if (!mapContainer) return;

  if (typeof L === 'undefined') {
    const loadingEl = mapContainer.querySelector('.map-loading');
    if (loadingEl) {
      loadingEl.textContent = t('map_unavailable') || 'Map is unavailable right now.';
    }
    console.warn('Leaflet failed to load. Map initialization skipped.');
    return;
  }

  // UniMAP center coordinates
  const unimapCenter = [6.4600, 100.3500];
  const unimapBounds = L.latLngBounds(
    [6.2500, 100.1000],
    [6.7200, 100.4300]
  );

  // Initialize map with custom styling
  unimapMap = L.map('unimapMap', {
    center: unimapCenter,
    zoom: 14,
    zoomControl: false,
    attributionControl: false,
    maxBounds: unimapBounds,
    maxBoundsViscosity: 0.85
  });

  // Add custom tile layer (OpenStreetMap with better styling)
  L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
    maxZoom: 19,
    subdomains: 'abcd'
  }).addTo(unimapMap);

  // Add attribution in bottom right
  L.control.attribution({ position: 'bottomright' }).addTo(unimapMap);

  // Hide loading spinner
  const loadingEl = mapContainer.querySelector('.map-loading');
  if (loadingEl) {
    loadingEl.style.display = 'none';
  }

  // Load initial markers
  loadMapMarkers('kolej');

  // Setup map control buttons
  setupMapControls();
}

function loadMapMarkers(category) {
  // Clear existing markers
  mapMarkers.forEach(marker => unimapMap.removeLayer(marker));
  mapMarkers = [];
  currentMapCategory = category;

  const data = mapData[category] || [];
  const color = markerColors[category] || '#3B82F6';

  data.forEach(location => {
    const locationName = location.nameKey? t(location.nameKey) : location.name;
    const locationBadge = location.badgeKey? t(location.badgeKey) : location.badge;
    const icon = createCustomIcon(color, category);
    const marker = L.marker([location.lat, location.lng], { icon });

    // Create popup content
    const popupContent = `
      <div style="min-width: 180px; padding: 4px;">
        <div style="font-weight: 700; font-size: 14px; margin-bottom: 6px; color: #0f172a;">${locationName}</div>
        ${locationBadge? `<span style="display: inline-block; background: ${color}; color: white; padding: 2px 10px; border-radius: 20px; font-size: 11px; font-weight: 600; margin-bottom: 8px;">${locationBadge}</span>` : ''}
        ${location.address? `<div style="font-size: 12px; color: #64748b; margin-bottom: 4px;">📍 ${location.address}</div>` : ''}
        ${location.phone? `<div style="font-size: 12px; color: #64748b;">📞 ${location.phone}</div>` : ''}
        <a href="${location.mapQuery? `https://www.google.com/maps/search/?api=1&query=${location.mapQuery}` : `https://www.google.com/maps/dir/?api=1&destination=${location.lat},${location.lng}`}" target="_blank" style="display: inline-block; margin-top: 10px; background: ${color}; color: white; padding: 6px 14px; border-radius: 20px; font-size: 12px; font-weight: 600; text-decoration: none;">${location.mapQuery? t('btn_open_map') : t('btn_get_directions')} →</a>
      </div>
    `;

    marker.bindPopup(popupContent, {
      closeButton: true,
      className: 'custom-popup'
    });

    marker.addTo(unimapMap);
    mapMarkers.push(marker);

    if (Array.isArray(location.route) && location.route.length > 1) {
      const routeLine = L.polyline(location.route, {
        color,
        weight: 4,
        opacity: 0.75,
        dashArray: '8, 8'
      }).addTo(unimapMap);
      mapMarkers.push(routeLine);
    }
  });

  // Fit bounds if markers exist
  if (mapMarkers.length > 0) {
    const group = L.featureGroup(mapMarkers);
    unimapMap.fitBounds(group.getBounds().pad(0.15));
  }
}

function setupMapControls() {
  // Zoom In
  const zoomInBtn = document.getElementById('mapZoomIn');
  if (zoomInBtn) {
    zoomInBtn.addEventListener('click', () => {
      unimapMap.zoomIn();
    });
  }

  // Zoom Out
  const zoomOutBtn = document.getElementById('mapZoomOut');
  if (zoomOutBtn) {
    zoomOutBtn.addEventListener('click', () => {
      unimapMap.zoomOut();
    });
  }

  // Locate Me
  const locateBtn = document.getElementById('mapLocateMe');
  if (locateBtn) {
    locateBtn.addEventListener('click', () => {
      if (navigator.geolocation) {
        locateBtn.style.animation = 'pulse 1s infinite';
        navigator.geolocation.getCurrentPosition(
          (position) => {
            locateBtn.style.animation = '';
            const lat = position.coords.latitude;
            const lng = position.coords.longitude;

            // Add user location marker
            const userIcon = L.divIcon({
              className: 'user-location-marker',
              html: `<div style="
                width: 20px;
                height: 20px;
                background: #2563eb;
                border: 3px solid white;
                border-radius: 50%;
                box-shadow: 0 2px 8px rgba(0,0,0,0.3);
              "></div>`,
              iconSize: [20, 20],
              iconAnchor: [10, 10]
            });

            const userMarker = L.marker([lat, lng], { icon: userIcon });
            userMarker.bindPopup(`<div style="padding: 4px;"><strong>${t('map_user_location')}</strong><br><span style="font-size: 12px; color: #64748b;">${t('map_user_location_desc')}</span></div>`).addTo(unimapMap);
            mapMarkers.push(userMarker);

            unimapMap.setView([lat, lng], 16);
          },
          () => {
            locateBtn.style.animation = '';
            showToast(t('map_location_error'), 'error');
          }
        );
      } else {
        showToast(t('map_geolocation_unsupported'), 'error');
      }
    });
  }
}

function goLocation(lat, lng) {
  if (unimapMap) {
    unimapMap.setView([lat, lng], 17);
    // Find and open popup for this location
    mapMarkers.forEach(marker => {
      if (typeof marker.getLatLng!== 'function') return;
      const pos = marker.getLatLng();
      if (Math.abs(pos.lat - lat) < 0.0001 && Math.abs(pos.lng - lng) < 0.0001) {
        marker.openPopup();
      }
    });
  } else {
    // Fallback to Google Maps
    const url = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
    window.open(url, '_blank');
  }
}

function activateMapTab(targetTab) {
  if (!targetTab) return;

  document.querySelectorAll('.map-tab').forEach(tab => {
    const isActive = tab.dataset.mapTab === targetTab;
    tab.classList.toggle('map-tab--active', isActive);
    tab.setAttribute('aria-selected', isActive? 'true' : 'false');
  });

  document.querySelectorAll('.map-tab-content').forEach(content => {
    const isActive = content.id === `map-tab-${targetTab}`;
    content.classList.toggle('map-tab-content--active', isActive);
  });

  if (unimapMap && mapData[targetTab]) {
    loadMapMarkers(targetTab);
  }

  updateIcons();
}

function openMapCardLocation(category, lat, lng) {
  activateMapTab(category);

  const mapContainer = document.getElementById('unimapMap');
  if (mapContainer) {
    mapContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  window.setTimeout(() => {
    goLocation(lat, lng);
  }, 120);
}

/* ============================================
   MAP FUNCTIONS
   ============================================ */

const PRACTICAL_SERVICE_CATEGORIES = [
  { id: 'atm', icon: 'credit-card', labelKey: 'map_service_atm' },
  { id: 'laundry', icon: 'washing-machine', labelKey: 'map_service_laundry' },
  { id: 'print', icon: 'printer', labelKey: 'map_service_print' },
  { id: 'mart', icon: 'shopping-bag', labelKey: 'map_service_mart' },
  { id: 'prayer', icon: 'landmark', labelKey: 'map_service_surau' }
];

const PRACTICAL_SERVICE_COLLEGES = [
  {
    id: 'tsag',
    label: 'Kolej Kediaman Tan Sri Aishah Ghani / Wang Ulu, Kangar',
    services: {
      atm: ['Hong Leong Bank ATM'],
      laundry: ['Dobi 98', 'King Laundry Bintong'],
      print: ['MS Wang Ulu Printing', 'Harry HM Printing & Stationery Shop'],
      mart: ['Wang Ulu Mini Market', '7-Eleven Wang Ulu'],
      prayer: ['Masjid Darul Ulum Wang Ulu', 'Surau Kolej Kediaman Wang Ulu']
    }
  },
  {
    id: 'taab',
    label: 'Kolej Kediaman Tun Abdullah Ahmad Badawi / Simpang Empat',
    services: {
      atm: ['BSN Simpang Empat'],
      laundry: ['RS Dobi Simpang Empat', 'DT Laundry'],
      print: ['NBA Design & Printing', 'Hairi Global Resources'],
      mart: ['Pasaraya Ekonomi A-Wang', 'Pasaraya Ikhlas Maju'],
      prayer: ['Masjid Putra Simpang Empat', 'Surau Taman Simpang Empat']
    }
  },
  {
    id: 'uniciti',
    label: 'Kolej Kediaman UniCITI Alam / Padang Besar',
    services: {
      atm: ['ATM Bank Islam Padang Besar', 'ATM Maybank Padang Besar', 'ATM CIMB Padang Besar'],
      laundry: ['TT SMART LAUNDRY', 'Dobi Layan Diri UniCITI Alam'],
      print: ['UNO Stationery'],
      mart: ['Borong Din Padang Besar', 'Eco-Shop Padang Besar'],
      prayer: ['Surau UniCITI Alam', 'Surau Lama Titi Tinggi Hilir']
    }
  },
  {
    id: 'pfi',
    label: 'Kolej Kediaman Tuanku Tengku Fauziah (PFI) / Pauh Putra',
    services: {
      atm: ['Maybank Arau', 'Bank Islam Arau', 'CIMB Bank Arau', 'Bank Rakyat Arau'],
      laundry: ['Dobi Layan Diri Pauh Putra', 'Dobi Express Arau'],
      print: ['UniMAP Print Shop', 'Kedai Print Medan Universiti'],
      mart: ['7-Eleven Pauh Putra', '99 Speedmart Pauh Putra', 'Kedai Runcit Medan Universiti'],
      prayer: ['Masjid Pauh Putra', 'Surau Kolej Tuanku Tengku Fauziah', 'Surau Kolej Pauh Putra']
    }
  },
  {
    id: 'pauh',
    label: 'Kolej Kediaman Pauh Putra',
    services: {
      atm: ['Maybank Arau', 'CIMB Bank Arau', 'Bank Islam Arau'],
      laundry: ['Dobi Layan Diri Pauh Putra', 'LaundryBar Arau'],
      print: ['Kedai Print Medan Universiti', 'UniMAP Print Shop'],
      mart: ['7-Eleven Pauh Putra', '99 Speedmart Pauh Putra', 'Kedai Runcit Medan Universiti'],
      prayer: ['Masjid Pauh Putra', 'Surau Pauh Putra']
    }
  }
];

const PRACTICAL_SERVICE_MARKER_BASES = {
  tsag: [6.462609325405136, 100.16378012172419],
  taab: [6.33580959127563, 100.19098965655039],
  uniciti: [6.649696532665508, 100.2565299168842],
  pfi: [6.460277310792589, 100.3594837230623],
  pauh: [6.459773872747256, 100.34447965549364]
};

const PRACTICAL_SERVICE_MARKER_OFFSETS = {
  atm: [0.0020, 0.0010],
  laundry: [-0.0014, 0.0016],
  print: [0.0012, -0.0018],
  mart: [-0.0020, -0.0008],
  prayer: [0.0004, 0.0023]
};

function buildPracticalServiceMarkers() {
  const markers = [];

  PRACTICAL_SERVICE_COLLEGES.forEach(college => {
    const base = PRACTICAL_SERVICE_MARKER_BASES[college.id];
    if (!base) return;

    PRACTICAL_SERVICE_CATEGORIES.forEach(category => {
      const items = college.services[category.id] || [];
      const offset = PRACTICAL_SERVICE_MARKER_OFFSETS[category.id] || [0, 0];

      items.forEach((item, index) => {
        const spread = (index - (items.length - 1) / 2) * 0.00035;
        markers.push({
          name: item,
          lat: base[0] + offset[0] + spread,
          lng: base[1] + offset[1] - spread,
          badgeKey: category.labelKey,
          address: college.label,
          mapQuery: encodeURIComponent(`${item} ${college.label} Perlis`)
        });
      });
    });
  });

  return markers;
}

mapData.perkhidmatan = buildPracticalServiceMarkers();

let selectedPracticalCategory = null;
let selectedPracticalCollege = null;

function initPracticalServices() {
  renderPracticalServices();
}

function renderPracticalServices() {
  const container = document.getElementById('practicalServices');
  if (!container) return;

  container.innerHTML = PRACTICAL_SERVICE_CATEGORIES.map(category => `
    <div class="fac-accordion practical-services__accordion">
      <button class="fac-accordion__header" aria-expanded="false">
        <div class="fac-accordion__icon"><i data-lucide="${category.icon}"></i></div>
        <span class="fac-accordion__title">${t(category.labelKey)}</span>
        <i data-lucide="chevron-down" class="fac-accordion__chevron"></i>
      </button>
      <div class="fac-accordion__content practical-services__accordion-content" hidden>
        <ul class="fac-accordion__list practical-services__college-list">
          ${PRACTICAL_SERVICE_COLLEGES.map(college => {
            const items = college.services[category.id] || [];
            return `
              <li class="fac-accordion__item practical-services__college-item">
                <span class="fac-accordion__item-label">${college.label}</span>
                <span class="fac-accordion__item-desc">
                  <span class="practical-services__place-list">
                    ${items.map(item => {
                      const mapQuery = encodeURIComponent(`${item} ${college.label} Perlis`);
                      return `
                        <button type="button" class="practical-services__place" data-map-query="${mapQuery}" aria-label="${t('btn_open_map')}: ${escapeHTML(item)}">
                          <span>${escapeHTML(item)}</span>
                          <i data-lucide="external-link"></i>
                        </button>
                      `;
                    }).join('')}
                  </span>
                </span>
              </li>
            `;
          }).join('')}
        </ul>
      </div>
    </div>
  `).join('');

  updateIcons();
}

function initMapButtons() {
  // Full map link is now an anchor tag, no need for click handler

  document.addEventListener('click', (e) => {
    const locationCard = e.target.closest('.location-card');
    if (locationCard) {
      const lat = locationCard.dataset.lat;
      const lng = locationCard.dataset.lng;
      if (lat && lng) {
        goLocation(lat, lng);
      }
    }

    // Also handle college-card
    const collegeCard = e.target.closest('.college-card');
    if (collegeCard) {
      const lat = collegeCard.dataset.lat;
      const lng = collegeCard.dataset.lng;
      if (lat && lng) {
        openMapCardLocation('kolej', lat, lng);
      }
    }

    // Also handle faculty-card-mini
    const facultyCard = e.target.closest('.faculty-card-mini');
    if (facultyCard) {
      const lat = facultyCard.dataset.lat;
      const lng = facultyCard.dataset.lng;
      if (lat && lng) {
        openMapCardLocation('fakulti', lat, lng);
      }
    }

    // Also handle service-card
    const serviceCard = e.target.closest('.service-card');
    if (serviceCard) {
      const lat = serviceCard.dataset.lat;
      const lng = serviceCard.dataset.lng;
      if (lat && lng) {
        goLocation(lat, lng);
      }
    }

    // Also handle transport-card
    const transportCard = e.target.closest('.transport-card');
    if (transportCard) {
      const lat = transportCard.dataset.lat;
      const lng = transportCard.dataset.lng;
      if (lat && lng) {
        openMapCardLocation('transport', lat, lng);
      }
    }

    // Also handle venue-card (DTC)
    const venueCard = e.target.closest('.venue-card');
    if (venueCard) {
      const lat = venueCard.dataset.lat;
      const lng = venueCard.dataset.lng;
      if (lat && lng) {
        openMapCardLocation('penting', lat, lng);
      }
    }

    // Also handle emergency-card
    const emergencyCard = e.target.closest('.emergency-card');
    if (emergencyCard) {
      const lat = emergencyCard.dataset.lat;
      const lng = emergencyCard.dataset.lng;
      if (lat && lng) {
        goLocation(lat, lng);
      }
    }

    const practicalPlace = e.target.closest('.practical-services__place');
    if (practicalPlace) {
      const query = practicalPlace.dataset.mapQuery;
      if (query) {
        window.open(`https://www.google.com/maps/search/?api=1&query=${query}`, '_blank', 'noopener');
      }
    }
  });
}

/* ============================================
   MAP TABS (Reduce Scrolling)
    ============================================ */

function initMapTabs() {
  const tabsContainer = document.querySelector('.map-tabs');
  if (!tabsContainer) return;

  const tabs = tabsContainer.querySelectorAll('.map-tab');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetTab = tab.dataset.mapTab;
      if (!targetTab) return;
      activateMapTab(targetTab);
    });
  });
}

/* ============================================
   FACILITY ACCORDION
   ============================================ */

function initFacilityAccordion() {
  document.addEventListener('click', (e) => {
    const dirBtn = e.target.closest('.fac-accordion__nav-btn,.fac-accordion__dir-btn');
    if (dirBtn) {
      e.stopPropagation();
      const lat = dirBtn.dataset.lat;
      const lng = dirBtn.dataset.lng;
      if (lat && lng) {
        goLocation(lat, lng);
      }
      return;
    }

    const header = e.target.closest('.fac-accordion__header');
    if (header) {
      const accordion = header.closest('.fac-accordion');
      if (!accordion) return;

      const content = accordion.querySelector('.fac-accordion__content');
      const isExpanded = header.getAttribute('aria-expanded') === 'true';

      if (isExpanded) {
        header.setAttribute('aria-expanded', 'false');
        content.hidden = true;
      } else {
        const group = accordion.parentElement;
        if (group) {
          group.querySelectorAll('.fac-accordion').forEach((otherAccordion) => {
            if (otherAccordion === accordion || otherAccordion.parentElement!== group) return;
            const otherHeader = otherAccordion.querySelector('.fac-accordion__header');
            const otherContent = otherAccordion.querySelector('.fac-accordion__content');
            if (otherHeader) otherHeader.setAttribute('aria-expanded', 'false');
            if (otherContent) otherContent.hidden = true;
          });
        }

        header.setAttribute('aria-expanded', 'true');
        content.hidden = false;
      }
    }

    // Faculty card toggle (collapsible cards)
    const facultyToggle = e.target.closest('.faculty-card__toggle');
    if (facultyToggle) {
      const isExpanded = facultyToggle.getAttribute('aria-expanded') === 'true';
      facultyToggle.setAttribute('aria-expanded', isExpanded? 'false' : 'true');
    }

    // Requirement card toggle (collapsible cards)
    const requirementToggle = e.target.closest('.requirement-card__toggle');
    if (requirementToggle) {
      const isExpanded = requirementToggle.getAttribute('aria-expanded') === 'true';
      requirementToggle.setAttribute('aria-expanded', isExpanded? 'false' : 'true');
    }
  });
}

/* ============================================
   TIPS
   ============================================ */

const TIPS_DATA = {
  ms: {
    study: {
      title: 'Akademik', icon: 'book-open', color: 'var(--color-blue)',
      tips: [
        'Jangan tunggu last minute nak siapkan assignment. Banyak subjek akan bagi kerja serentak.',
        'Kenal lecturer awal-awal, senang nak minta bantuan nanti.',
        'Buat study group dengan kawan, boleh tolong-menolong faham subjek susah.',
        'Simpan semua nota dan slide dari awal semester. Masa exam nanti tak kelam-kabut.',
        'Pergi kelas walaupun rasa malas. Attendance penting dan banyak info tak ada dalam slide.'
      ]
    },
    life: {
      title: 'Kehidupan', icon: 'home', color: 'var(--color-emerald)',
      tips: [
        'Bawa extension plug. Dalam bilik soket kadang tak cukup.',
        'Biasakan diri dengan cuaca panas, especially kat Perlis.',
        'Beli kipas kecil untuk bilik, sangat berguna waktu malam.',
        'Label barang peribadi anda. Dalam kolej ramai orang, barang senang tertukar.',
        'Simpan nombor warden dan pengawal keselamatan untuk kecemasan.'
      ]
    },
    money: {
      title: 'Kewangan', icon: 'piggy-bank', color: 'var(--color-amber)',
      tips: [
        'Elakkan makan luar setiap hari. Duit cepat habis.',
        'Gunakan kalkulator bajet untuk track perbelanjaan.',
        'Buka akaun simpanan khas untuk emergency fund, walaupun RM50 sebulan.',
        'Manfaatkan diskaun pelajar di kedai, pawagam, dan pengangkutan awam.',
        'Elakkan pinjam duit dari kawan, boleh rosakkan persahabatan.'
      ]
    },
    social: {
      title: 'Sosial', icon: 'users', color: 'var(--color-purple)',
      tips: [
        'Cari kawan yang supportive, bukan yang suka tangguh kerja.',
        'Join aktiviti kampus untuk tambah pengalaman.',
        'Jangan takut untuk berkenalan dengan senior, mereka banyak membantu.',
        'Hormati roommate anda. Komunikasi terbuka penting untuk hidup bersama.',
        'Join sekurang-kurangnya satu kelab atau persatuan, bagus untuk resume dan networking.'
      ]
    }
  },
  en: {
    study: {
      title: 'Academic', icon: 'book-open', color: 'var(--color-blue)',
      tips: [
        'Don\'t wait until the last minute to finish assignments. Many subjects will give work simultaneously.',
        'Get to know your lecturers early on, it\'s easier to ask for help later.',
        'Form a study group with friends, you can help each other understand difficult subjects.',
        'Save all notes and slides from the start of the semester. It saves panic during exams.',
        'Go to class even when you feel lazy. Attendance is important and many details aren\'t in the slides.'
      ]
    },
    life: {
      title: 'Lifestyle', icon: 'home', color: 'var(--color-emerald)',
      tips: [
        'Bring an extension plug. There are rarely enough sockets in the rooms.',
        'Get used to the hot weather, especially in Perlis.',
        'Buy a small fan for your room, extremely useful at night.',
        'Label your personal items. With many people in the college, things get mixed up easily.',
        'Save the numbers of the warden and security guard for emergencies.'
      ]
    },
    money: {
      title: 'Finance', icon: 'piggy-bank', color: 'var(--color-amber)',
      tips: [
        'Avoid eating out every day. Your money will run out fast.',
        'Use a budget calculator to track expenses.',
        'Open a special savings account for an emergency fund, even if it\'s just RM50 a month.',
        'Take advantage of student discounts at stores, cinemas, and public transport.',
        'Avoid borrowing money from friends, it can ruin friendships.'
      ]
    },
    social: {
      title: 'Social', icon: 'users', color: 'var(--color-purple)',
      tips: [
        'Find friends who are supportive, not those who procrastinate.',
        'Join campus activities to gain experience.',
        'Don\'t be afraid to get to know seniors, they can be very helpful.',
        'Respect your roommate. Open communication is key to living together.',
        'Join at least one club or society, good for your resume and networking.'
      ]
    }
  }
};

function initTips() {
  document.addEventListener('click', (e) => {
    const tipCard = e.target.closest('.tip-card');
    if (tipCard) {
      const tipType = tipCard.dataset.tip;
      showTip(tipType);
    }
  });
}

function showTip(type) {
  const content = document.getElementById('tipContent');
  if (!content) return;

  const data = TIPS_DATA[currentLang][type];
  if (!data) return;

  content.innerHTML = '';
  content.hidden = false;

  const heading = document.createElement('h4');
  heading.style.color = data.color;
  heading.innerHTML = `<i data-lucide="${data.icon}"></i> ${data.title}`;
  content.appendChild(heading);

  data.tips.forEach(tip => {
    const p = document.createElement('p');
    p.textContent = `"${tip}"`;
    content.appendChild(p);
  });
  
  updateIcons();
  content.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

/* ============================================
   BUDGET CALCULATOR
   ============================================ */

function initBudgetCalculator() {
  const calcBtn = document.getElementById('calcBudgetBtn');
  const historyBtn = document.getElementById('loadHistoryBtn');
  const clearBtn = document.getElementById('clearHistoryBtn');

  if (calcBtn) calcBtn.addEventListener('click', calculateBudget);
  if (historyBtn) historyBtn.addEventListener('click', loadHistory);
  if (clearBtn) clearBtn.addEventListener('click', clearHistory);
}

function calculateBudget() {
  const incomeEl = document.getElementById('income');
  const foodEl = document.getElementById('food');
  const transportEl = document.getElementById('transport');
  const otherEl = document.getElementById('other');

  const income = parseFloat(incomeEl.value) || 0;
  const food = parseFloat(foodEl.value) || 0;
  const transport = parseFloat(transportEl.value) || 0;
  const other = parseFloat(otherEl.value) || 0;

  let hasError = false;
  [incomeEl, foodEl, transportEl, otherEl].forEach(el => {
    const val = parseFloat(el.value);
    if (val < 0) {
      el.classList.add('form-input--error');
      hasError = true;
    } else {
      el.classList.remove('form-input--error');
    }
  });

  if (hasError) {
    showToast(t('toast_budget_positive'), 'danger');
    return;
  }
  
  if (income <= 0) {
    showToast(t('toast_budget_income'), 'warning');
    incomeEl.focus();
    return;
  }

  const totalExpense = food + transport + other;
  const balance = income - totalExpense;

  const data = {
    createdAt: new Date().toISOString(),
    income,
    food,
    transport,
    other,
    balance
  };

  localStorage.setItem('budgetData', JSON.stringify(data));

  let history = [];
  try {
    history = JSON.parse(localStorage.getItem('budgetHistory')) || [];
  } catch (e) {
    history = [];
  }
  history.push(data);
  localStorage.setItem('budgetHistory', JSON.stringify(history));

  const resultEl = document.getElementById('budgetResult');
  if (resultEl) {
    resultEl.style.display = 'block';
    resultEl.textContent = getBudgetResultMessage(balance);
    
    if (balance > 0) resultEl.style.borderLeftColor = 'var(--success)';
    else if (balance === 0) resultEl.style.borderLeftColor = 'var(--warning)';
    else resultEl.style.borderLeftColor = 'var(--danger)';
  }

  updateBudgetChart(income, food, transport, other, balance);
  budgetResultMode = 'calculated';
  showToast(t('toast_budget_calc'), 'success');
}

function getBudgetResultMessage(balance) {
  if (balance > 0) return t('budget_res_good') + balance.toFixed(2);
  if (balance === 0) return t('budget_res_warn');
  return t('budget_res_bad') + Math.abs(balance).toFixed(2);
}

function refreshCalculatedBudgetResult() {
  const income = parseFloat(document.getElementById('income')?.value) || 0;
  const food = parseFloat(document.getElementById('food')?.value) || 0;
  const transport = parseFloat(document.getElementById('transport')?.value) || 0;
  const other = parseFloat(document.getElementById('other')?.value) || 0;
  const resultEl = document.getElementById('budgetResult');
  if (!resultEl || income <= 0) return;

  const balance = income - food - transport - other;
  resultEl.style.display = 'block';
  resultEl.textContent = getBudgetResultMessage(balance);
  if (balance > 0) resultEl.style.borderLeftColor = 'var(--success)';
  else if (balance === 0) resultEl.style.borderLeftColor = 'var(--warning)';
  else resultEl.style.borderLeftColor = 'var(--danger)';
}

function updateBudgetChart(income, food, transport, other, balance) {
  const chart = document.getElementById('budgetChart');
  if (!chart) return;

  if (income <= 0) {
    chart.hidden = true;
    return;
  }

  chart.hidden = false;

  const total = income;
  const barFood = document.getElementById('barFood');
  const barTransport = document.getElementById('barTransport');
  const barOther = document.getElementById('barOther');
  const barBalance = document.getElementById('barBalance');

  const values = { food, transport, other, balance: Math.max(balance, 0) };
  const maxValue = Math.max(...Object.values(values), 1);

  const getPct = (val) => Math.max((val / maxValue) * 100, val > 0? 8 : 0);

  setTimeout(() => {
    barFood.style.width = `${getPct(food)}%`;
    barTransport.style.width = `${getPct(transport)}%`;
    barOther.style.width = `${getPct(other)}%`;
    barBalance.style.width = `${getPct(Math.max(balance, 0))}%`;
  }, 50);

  barFood.querySelector('.budget-chart__label').textContent = `${t('fin_food_lbl')}: RM${food.toFixed(0)}`;
  barTransport.querySelector('.budget-chart__label').textContent = `${t('fin_transport_lbl')}: RM${transport.toFixed(0)}`;
  barOther.querySelector('.budget-chart__label').textContent = `${t('fin_other_lbl')}: RM${other.toFixed(0)}`;
  barBalance.querySelector('.budget-chart__label').textContent = `${t('fin_balance_lbl')}: RM${Math.max(balance, 0).toFixed(0)}`;

  barBalance.classList.toggle('budget-chart__bar--negative', balance < 0);
}

function formatBudgetDateTime(item) {
  if (!item.createdAt) {
    return `${item.date || ''} ${item.time || ''}`.trim();
  }

  const date = new Date(item.createdAt);
  if (Number.isNaN(date.getTime())) return '';

  const locale = currentLang === 'en'? 'en-US' : 'ms-MY';
  return date.toLocaleString(locale, {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  });
}

function loadBudget() {
  try {
    const savedData = localStorage.getItem('budgetData');
    if (savedData) {
      const data = JSON.parse(savedData);
      const incomeEl = document.getElementById('income');
      const foodEl = document.getElementById('food');
      const transportEl = document.getElementById('transport');
      const otherEl = document.getElementById('other');
      const resultEl = document.getElementById('budgetResult');

      if (incomeEl) incomeEl.value = data.income;
      if (foodEl) foodEl.value = data.food;
      if (transportEl) transportEl.value = data.transport;
      if (otherEl) otherEl.value = data.other;
      
      if (resultEl) {
        resultEl.style.display = 'block';
        resultEl.textContent = t('budget_res_welcome') + data.balance.toFixed(2);
        resultEl.style.borderLeftColor = 'var(--primary-light)';
      }

      updateBudgetChart(data.income, data.food, data.transport, data.other, data.balance);
      budgetResultMode = 'saved';
    }
  } catch (e) {
    // Silently fail
  }
}

function loadHistory() {
  let history = [];
  try {
    history = JSON.parse(localStorage.getItem('budgetHistory')) || [];
  } catch (e) {
    history = [];
  }

  const resultEl = document.getElementById('budgetResult');
  if (!resultEl) return;
  
  resultEl.style.display = 'block';
  resultEl.style.borderLeftColor = 'var(--primary-light)';

  if (history.length === 0) {
    resultEl.textContent = t('budget_no_hist');
    budgetResultMode = 'history';
    return;
  }

  let text = t('budget_hist_title');
  history.forEach((item, index) => {
    text += `${index + 1}. ${formatBudgetDateTime(item)}\n`;
    text += `   ${t('budget_hist_income')}${item.income.toFixed(2)}\n`;
    text += `   ${t('budget_hist_balance')}${item.balance.toFixed(2)}\n\n`;
  });

  resultEl.textContent = text;
  budgetResultMode = 'history';
}

function clearHistory() {
  let history;
  try {
    history = localStorage.getItem('budgetHistory');
  } catch (e) {
    history = null;
  }

  if (!history) {
    showToast(t('toast_budget_no_hist'), 'danger');
    return;
  }

  if (confirm(t('budget_confirm'))) {
    localStorage.removeItem('budgetHistory');
    localStorage.removeItem('budgetData');
    
    document.querySelectorAll('.form-input').forEach(input => input.value = '');
    
    const chart = document.getElementById('budgetChart');
    if (chart) chart.hidden = true;
    
    const resultEl = document.getElementById('budgetResult');
    if (resultEl) {
      resultEl.textContent = t('budget_hist_deleted');
      resultEl.style.borderLeftColor = 'var(--text-muted)';
    }
    budgetResultMode = 'cleared';
    
    showToast(t('toast_budget_cleared'), 'success');
  }
}

/* ============================================
   FOOD GUIDE
   ============================================ */

const FOOD_DATA = {
  ms: {
    cafeterias: [
      {
        name: "Kafeteria Pauh Putra",
        location: "Kolej Kediaman Pauh Putra",
        hours: "9:00 pagi hingga 11:00 malam",
        priceRange: "RM 5 hingga RM 10",
        cuisine: ["Nasi", "Kuih", "Minuman", "Keperluan Harian"],
        rating: 4.2,
        lat: "6.4600649261138905",
        lng: "100.35651535893612"
      },
      {
        name: "Kiosk UniCITI Alam",
        location: "Kolej Kediaman UniCITI Alam",
        hours: "10:00 pagi hingga 11:00 malam",
        priceRange: "RM 6 hingga RM 10",
        cuisine: ["Nasi", "Minuman"],
        rating: 4.0,
        lat: "6.649696532665508",
        lng: "100.2565299168842"
      },
      {
        name: "Shafaz Cafe",
        location: "Kolej Kediaman Wang Ulu",
        hours: "9:00 pagi hingga 11:00 malam",
        priceRange: "RM 5 hingga RM 10",
        cuisine: ["Makanan Panas", "Minuman"],
        rating: 4.3,
        lat: "6.462609325405136",
        lng: "100.16378012172419"
      },
      {
        name: "Gerai Makan Kak Pah",
        location: "Simpang Ampat",
        hours: "1:30 petang hingga 11:30 malam",
        priceRange: "RM 6 hingga RM 15",
        cuisine: ["Makanan Panas", "Minuman"],
        rating: 4.1,
        lat: "6.33580959127563",
        lng: "100.19098965655039"
      }
    ],
    nearby: [
      {
        name: "NURyeera Tomyam & Seafood",
        location: "Arau, Perlis",
        hours: "3:00 petang hingga 1:00 pagi",
        priceRange: "RM 1 hingga RM 20",
        cuisine: ["Masakan Panas", "Minuman"],
        rating: 4.5,
        lat: "6.4500",
        lng: "100.2700"
      },
      {
        name: "Lukman Cafe",
        location: "Padang Besar, Perlis",
        hours: "5:00 petang hingga 2:00 pagi",
        priceRange: "RM 20 hingga RM 40",
        cuisine: ["Masakan Panas", "Minuman"],
        rating: 4.3,
        lat: "6.6500",
        lng: "100.3500"
      },
      {
        name: "Sadiah Cafe",
        location: "Kangar, Perlis",
        hours: "5:30 petang hingga 11:30 malam",
        priceRange: "RM 1 hingga RM 20",
        cuisine: ["Pasta", "Nasi", "Minuman", "Western"],
        rating: 4.2,
        lat: "6.4300",
        lng: "100.2000"
      }
    ],
    delivery: [
      { name: "Misi", available: true },
      { name: "GrabFood", available: true },
      { name: "Foodpanda", available: true }
    ]
  },
  en: {
    cafeterias: [
      {
        name: "Kafeteria Pauh Putra",
        location: "Pauh Putra Residential College",
        hours: "9:00 AM to 11:00 PM",
        priceRange: "RM 5 to RM 10",
        cuisine: ["Rice", "Pastries", "Drinks", "Daily Essentials"],
        rating: 4.2,
        lat: "6.4600649261138905",
        lng: "100.35651535893612"
      },
      {
        name: "Kiosk UniCITI Alam",
        location: "UniCITI Alam Residential College",
        hours: "10:00 AM to 11:00 PM",
        priceRange: "RM 6 to RM 10",
        cuisine: ["Rice", "Drinks"],
        rating: 4.0,
        lat: "6.649696532665508",
        lng: "100.2565299168842"
      },
      {
        name: "Shafaz Cafe",
        location: "Wang Ulu Residential College",
        hours: "9:00 AM to 11:00 PM",
        priceRange: "RM 5 to RM 10",
        cuisine: ["Hot Food", "Drinks"],
        rating: 4.3,
        lat: "6.462609325405136",
        lng: "100.16378012172419"
      },
      {
        name: "Gerai Makan Kak Pah",
        location: "Simpang Ampat",
        hours: "1:30 PM to 11:30 PM",
        priceRange: "RM 6 to RM 15",
        cuisine: ["Hot Food", "Drinks"],
        rating: 4.1,
        lat: "6.33580959127563",
        lng: "100.19098965655039"
      }
    ],
    nearby: [
      {
        name: "NURyeera Tomyam & Seafood",
        location: "Arau, Perlis",
        hours: "3:00 PM to 1:00 AM",
        priceRange: "RM 1 to RM 20",
        cuisine: ["Hot Food", "Drinks"],
        rating: 4.5,
        lat: "6.4500",
        lng: "100.2700"
      },
      {
        name: "Lukman Cafe",
        location: "Padang Besar, Perlis",
        hours: "5:00 PM to 2:00 AM",
        priceRange: "RM 20 to RM 40",
        cuisine: ["Hot Food", "Drinks"],
        rating: 4.3,
        lat: "6.6500",
        lng: "100.3500"
      },
      {
        name: "Sadiah Cafe",
        location: "Kangar, Perlis",
        hours: "5:30 PM to 11:30 PM",
        priceRange: "RM 1 to RM 20",
        cuisine: ["Pasta", "Rice", "Drinks", "Western"],
        rating: 4.2,
        lat: "6.4300",
        lng: "100.2000"
      }
    ],
    delivery: [
      { name: "Misi", available: true },
      { name: "GrabFood", available: true },
      { name: "Foodpanda", available: true }
    ]
  }
};

function initFoodGuide() {
  renderFoodContent();
  
  const tabs = document.querySelectorAll('.food-tab-btn');
  const contents = document.querySelectorAll('.food-tab-content');
  
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.foodTab;
      
      tabs.forEach(t => {
        t.classList.remove('food-tab-btn--active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('food-tab-btn--active');
      tab.setAttribute('aria-selected', 'true');
      
      contents.forEach(c => {
        c.classList.remove('food-tab-content--active');
      });
      
      const activeContent = document.getElementById(`food-tab-${target}`);
      if (activeContent) {
        activeContent.classList.add('food-tab-content--active');
      }
      
      updateIcons();
    });
  });
}

function renderFoodContent() {
  const data = FOOD_DATA[currentLang];
  if (!data) return;
  
  // Render cafeterias
  const cafeteriaList = document.querySelector('#food-tab-cafeteria .food-list');
  if (cafeteriaList) {
    cafeteriaList.innerHTML = data.cafeterias.map(item => renderFoodCard(item)).join('');
  }
  
  // Render nearby
  const nearbyList = document.querySelector('#food-tab-nearby .food-list');
  if (nearbyList) {
    nearbyList.innerHTML = data.nearby.map(item => renderFoodCard(item)).join('');
  }
  
  // Render delivery
  const deliveryList = document.querySelector('#food-tab-delivery .delivery-list');
  if (deliveryList) {
    deliveryList.innerHTML = data.delivery.map(item => `
      <div class="delivery-card">
        <div class="delivery-card__info">
          <h4>${item.name}</h4>
        </div>
        <span class="delivery-status delivery-status--${item.available? 'available' : 'unavailable'}">
          ${item.available? t('food_delivery_available') : t('food_delivery_unavailable')}
        </span>
      </div>
    `).join('');
  }
  
  updateIcons();
}

function renderFoodCard(item) {
  return `
    <div class="food-card" data-lat="${item.lat}" data-lng="${item.lng}">
      <div class="food-card__icon">
        <i data-lucide="utensils"></i>
      </div>
      <div class="food-card__info">
        <h4 class="food-card__name">${item.name}</h4>
        <div class="food-card__meta">
          <span><i data-lucide="map-pin"></i> ${item.location}</span>
          <span><i data-lucide="clock"></i> ${item.hours}</span>
        </div>
        <div class="food-card__cuisine">
          ${item.cuisine.map(c => `<span class="food-cuisine-tag">${c}</span>`).join('')}
        </div>
      </div>
      <div style="text-align: right;">
        <div class="food-price-badge">${item.priceRange}</div>
        <div class="food-rating" style="margin-top: 8px;">
          <i data-lucide="star"></i> ${item.rating}
        </div>
      </div>
    </div>
  `;
}

/* ============================================
   SERVICES DIRECTORY
   ============================================ */

const SERVICES_DATA = {
  ms: {
    academic: {
      title: "Pentadbiran Akademik",
      icon: "graduation-cap",
      items: [
        {
          name: "Pejabat Pendaftaran",
          location: "Aras 1, Bangunan Canselori, Kampus Alam UniMAP Pauh Putra",
          phone: "04-941 4224",
          email: "pendaftar@unimap.edu.my",
          hours: "8:00 pagi hingga 5:00 petang",
          services: ["Pendaftaran", "Transkrip", "Sijil"],
          lat: "6.4600649261138905",
          lng: "100.35651535893612"
        },
        {
          name: "Pejabat Pengurusan Akademik",
          location: "Aras 3, Bangunan Canselori Tuanku Syed Sirajuddin, Kampus Alam UniMAP Pauh Putra",
          phone: "04-941 4065",
          email: "amd@unimap.edu.my",
          hours: "8:00 pagi hingga 5:00 petang",
          services: ["Kursus", "Jadual Kuliah", "Peperiksaan"],
          lat: "6.4600649261138905",
          lng: "100.35651535893612"
        }
      ]
    },
    student: {
      title: "Hal Ehwal Pelajar",
      icon: "users",
      items: [
        {
          name: "Jabatan Hal Ehwal Pelajar (JHEP)",
          location: "Universiti Malaysia Perlis (UniMAP), Kampus Alam Pauh Putra, Arau, Perlis",
          phone: "04-987 1303",
          email: "jhep@unimap.edu.my",
          hours: "8:00 pagi hingga 5:00 petang",
          services: ["Biasiswa", "Kolej Kediaman", "Aktiviti"],
          lat: "6.4440",
          lng: "100.2745"
        },
        {
          name: "Kolej Kediaman Bumita",
          location: "Kampus Pauh Putra",
          phone: "04-979 8201",
          hours: "24 jam",
          services: ["Penginapan", "Penyelenggaraan"],
          lat: "6.4465",
          lng: "100.2712"
        },
        {
          name: "Kolej Kediaman UniCITI Alam",
          location: "Kampus UniCITI Alam",
          phone: "04-979 8202",
          hours: "24 jam",
          services: ["Penginapan", "Penyelenggaraan"],
          lat: "6.5382",
          lng: "100.3947"
        }
      ]
    },
    support: {
      title: "Perkhidmatan Sokongan",
      icon: "headset",
      items: [
        {
          name: "Pusat Digital UniMAP",
          location: "Universiti Malaysia Perlis (UniMAP), Kampus Pauh Putra, 02600 Arau, Perlis",
          phone: "04-941 4401 / 4402 / 4403",
          email: "helpdesk@unimap.edu.my",
          hours: "8:00 pagi hingga 5:00 petang",
          services: ["WiFi", "Email Pelajar", "Portal"],
          lat: "6.4435",
          lng: "100.2765"
        },
        {
          name: "Pusat Kesihatan UniMAP (PKU)",
          location: "Pusat Kesihatan Universiti, Universiti Malaysia Perlis, Kampus Alam UniMAP Pauh Putra, 02600 Arau, Perlis",
          phone: "04-941 4466",
          email: "pusatkesihatan@unimap.edu.my",
          hours: "8:00 pagi hingga 5:00 petang (Isnin hingga Jumaat)",
          services: ["Rawatan", "Kesihatan", "Kecemasan"],
          lat: "6.4438",
          lng: "100.2748"
        },
        {
          name: "Perpustakaan Tuanku Syed Faizuddin Putra",
          location: "Perpustakaan Kampus Utama UniMAP, Persiaran Ilmu, 02600 Arau, Perlis",
          phone: "04-988 5420",
          email: "rujukan@unimap.edu.my",
          hours: "8:30 pagi hingga 11:00 malam",
          services: ["Pinjam Buku", "Sumber Rujukan", "Bilik Belajar"],
          lat: "6.4442",
          lng: "100.2758"
        },
        {
          name: "Jabatan Keselamatan UniMAP",
          location: "Jabatan Keselamatan UniMAP, Blok A, Bangunan Pusat Latihan Kejuruteraan, Kampus UniMAP Pauh Putra, 02600 Arau, Perlis",
          phone: "04-941 4417",
          email: "jkes@unimap.edu.my",
          hours: "8:10 pagi hingga 5:10 petang (Isnin hingga Jumaat)",
          services: ["Keselamatan", "Parkir", "Kecemasan"],
          lat: "6.4430",
          lng: "100.2730"
        }
      ]
    },
finance: {
      title: "Kewangan & Yuran",
      icon: "wallet",
      items: [
        {
          name: "Jabatan Bendahari UniMAP",
          location: "Aras Bawah & 2, Bangunan Canselori, Kampus Alam, UNIMAP Pauh Putra, 02600 Arau, Perlis",
          phone: "04-941 4021",
          email: "jabatanbendahari@unimap.edu.my",
          hours: "8:00 pagi hingga 5:00 petang",
          services: ["Yuran", "Bayaran", "Bayaran Balik"],
          lat: "6.4439",
          lng: "100.2753"
        }
      ]
    }
  },
  en: {
    academic: {
      title: "Academic Administration",
      icon: "graduation-cap",
      items: [
        {
          name: "Registrar Office",
          location: "Chancellery Building, Pauh Putra",
          phone: "04-979 8001",
          email: "registrar@unimap.edu.my",
          hours: "8:00 AM to 5:00 PM",
          services: ["Registration", "Transcript", "Certificates"],
          lat: "6.4439",
          lng: "100.2753"
        },
        {
          name: "Academic Office",
          location: "Chancellery Building, Pauh Putra",
          phone: "04-979 8002",
          email: "akademik@unimap.edu.my",
          hours: "8:00 AM to 5:00 PM",
          services: ["Courses", "Class Schedule", "Examinations"],
          lat: "6.4439",
          lng: "100.2753"
        },
        {
          name: "Graduate Studies Center",
          location: "Dewan Ilmu, Pauh Putra",
          phone: "04-979 8003",
          email: "postgrad@unimap.edu.my",
          hours: "8:00 AM to 5:00 PM",
          services: ["Graduate Programs", "Research"],
          lat: "6.4445",
          lng: "100.2760"
        }
      ]
    },
    student: {
      title: "Student Affairs",
      icon: "users",
      items: [
        {
          name: "Student Affairs Department (HEP)",
          location: "Universiti Malaysia Perlis (UniMAP), Pauh Putra Campus, Arau, Perlis",
          phone: "04-987 1303",
          email: "jhep@unimap.edu.my",
          hours: "8:00 AM to 5:00 PM",
          services: ["Scholarships", "Accommodation", "Activities"],
          lat: "6.4440",
          lng: "100.2745"
        },
        {
          name: "Bumita Residential College",
          location: "Pauh Putra Campus",
          phone: "04-979 8201",
          hours: "24 hours",
          services: ["Accommodation", "Maintenance"],
          lat: "6.4465",
          lng: "100.2712"
        },
        {
          name: "UniCITI Alam Residential College",
          location: "UniCITI Alam Campus",
          phone: "04-979 8202",
          hours: "24 hours",
          services: ["Accommodation", "Maintenance"],
          lat: "6.5382",
          lng: "100.3947"
        }
      ]
    },
    support: {
      title: "Support Services",
      icon: "headset",
      items: [
        {
          name: "UniMAP Digital Centre",
          location: "Universiti Malaysia Perlis (UniMAP), Pauh Putra Campus, 02600 Arau, Perlis",
          phone: "04-941 4401 / 4402 / 4403",
          email: "helpdesk@unimap.edu.my",
          hours: "8:00 AM to 5:00 PM",
          services: ["WiFi", "Student Email", "Portal"],
          lat: "6.4435",
          lng: "100.2765"
        },
        {
          name: "UniMAP Health Centre (PKU)",
          location: "University Health Centre, Universiti Malaysia Perlis, UniMAP Pauh Putra Campus, 02600 Arau, Perlis",
          phone: "04-941 4466",
          email: "pusatkesihatan@unimap.edu.my",
          hours: "8:00 AM to 5:00 PM (Monday to Friday)",
          services: ["Medical Treatment", "Health", "Emergency"],
          lat: "6.4438",
          lng: "100.2748"
        },
        {
          name: "Tuanku Syed Faizuddin Putra Library",
          location: "Library UniMAP Main Campus, Persiaran Ilmu, 02600 Arau, Perlis",
          phone: "04-988 5420",
          email: "rujukan@unimap.edu.my",
          hours: "8:30 AM to 11:00 PM",
          services: ["Book Loan", "Resources", "Study Room"],
          lat: "6.4442",
          lng: "100.2758"
        },
        {
          name: "UniMAP Security Department",
          location: "Security Department UniMAP, Block A, Engineering Training Centre Building, UniMAP Pauh Putra Campus, 02600 Arau, Perlis",
          phone: "04-941 4417",
          email: "jkes@unimap.edu.my",
          hours: "8:10 AM to 5:10 PM (Monday to Friday)",
          services: ["Security", "Parking", "Emergency"],
          lat: "6.4430",
          lng: "100.2730"
        }
      ]
    },
    finance: {
      title: "Finance & Fees",
      icon: "wallet",
      items: [
        {
          name: "Treasury Department UniMAP",
          location: "Ground & Level 2, Chancellery Building, UNIMAP Pauh Putra Campus, 02600 Arau, Perlis",
          phone: "04-941 4021",
          email: "jabatanbendahari@unimap.edu.my",
          hours: "8:00 AM to 5:00 PM",
          services: ["Fees", "Payments", "Refund"],
          lat: "6.4439",
          lng: "100.2753"
        }
      ]
    }
  }
};

function initServicesDirectory() {
  renderServicesContent();
  
  const searchInput = document.getElementById('servicesSearch');
  if (searchInput) {
    searchInput.addEventListener('input', debounce(filterServices, 250));
  }
  
  // Accordion toggle
  document.addEventListener('click', (e) => {
    const accBtn = e.target.closest('.services-accordion-btn');
    if (accBtn) {
      const accordion = accBtn.closest('.services-accordion');
      const content = accordion.querySelector('.services-accordion-content');
      const icon = accBtn.querySelector('[data-lucide="chevron-down"]');
      
      const isExpanded = accordion.classList.contains('services-accordion--expanded');
      
      if (isExpanded) {
        accordion.classList.remove('services-accordion--expanded');
        content.hidden = true;
      } else {
        document.querySelectorAll('.services-accordion').forEach((otherAccordion) => {
          if (otherAccordion === accordion) return;
          otherAccordion.classList.remove('services-accordion--expanded');
          const otherContent = otherAccordion.querySelector('.services-accordion-content');
          const otherIcon = otherAccordion.querySelector('.services-accordion-btn__chevron');
          if (otherContent) otherContent.hidden = true;
          if (otherIcon) otherIcon.style.transform = 'rotate(0deg)';
        });

        accordion.classList.add('services-accordion--expanded');
        content.hidden = false;
      }
      
      if (icon) {
        icon.style.transform = isExpanded? 'rotate(0deg)' : 'rotate(180deg)';
      }
      
      updateIcons();
    }
  });
}

function renderServicesContent() {
  const data = SERVICES_DATA[currentLang];
  if (!data) return;
  
  const container = document.querySelector('.services-dir-list');
  if (!container) return;
  
  let html = '';
  
  Object.keys(data).forEach(key => {
    const category = data[key];
    html += `
      <div class="services-accordion">
        <button class="services-accordion-btn">
          <div class="services-accordion-btn__icon services-accordion-btn__icon--${key}">
            <i data-lucide="${category.icon}"></i>
          </div>
          <div class="services-accordion-btn__text">
            <h3 class="services-accordion-btn__title">${category.title}</h3>
            <span class="services-accordion-btn__count">${category.items.length} ${t('srv_count')}</span>
          </div>
          <i data-lucide="chevron-down" class="services-accordion-btn__chevron"></i>
        </button>
        <div class="services-accordion-content" hidden>
          ${category.items.map(item => renderServiceDirCard(item)).join('')}
        </div>
      </div>
    `;
  });
  
  container.innerHTML = html;
  updateIcons();
}

function renderServiceDirCard(item) {
  const searchText = `${item.name} ${item.location} ${item.services.join(' ')}`;
  const phoneHref = getPhoneHref(item.phone);
  const messageHref = getMessageHref(item.email, item.name);
  return `
    <div class="service-dir-card" data-search="${searchText}">
      <div class="service-dir-card__header">
        <h4 class="service-dir-card__name">${item.name}</h4>
        <div class="service-dir-card__actions">
          ${phoneHref? `
          <a class="service-dir-card__btn service-dir-card__btn--call" href="${phoneHref}" title="${t('srv_call')}" aria-label="${t('srv_call')}">
            <i data-lucide="phone"></i>
          </a>` : `
          <button class="service-dir-card__btn service-dir-card__btn--call" type="button" onclick="showToast(t('srv_no_phone'), 'warning')" title="${t('srv_call')}" aria-label="${t('srv_call')}">
            <i data-lucide="phone"></i>
          </button>`}
          ${messageHref? `
          <a class="service-dir-card__btn service-dir-card__btn--message" href="${messageHref}" title="${t('srv_message')}" aria-label="${t('srv_message')}">
            <i data-lucide="mail"></i>
          </a>` : ''}
        </div>
      </div>
      <div class="service-dir-card__body">
        <p><i data-lucide="map-pin"></i> ${item.location}</p>
        <p><i data-lucide="clock"></i> ${item.hours}</p>
        ${item.email? `<p><i data-lucide="mail"></i> ${item.email}</p>` : ''}
        <p><i data-lucide="phone"></i> ${item.phone}</p>
        <div class="service-dir-tags">
          ${item.services.map(s => `<span class="service-dir-tag">${s}</span>`).join('')}
        </div>
      </div>
    </div>
  `;
}

function filterServices() {
  const searchInput = document.getElementById('servicesSearch');
  const query = searchInput.value.toLowerCase().trim();
  const cards = document.querySelectorAll('.service-dir-card');
  const noResults = document.getElementById('servicesNoResults');
  
  let visibleCount = 0;
  
  cards.forEach(card => {
    const searchText = card.dataset.search || '';
    const matches = query === '' || searchText.toLowerCase().includes(query);
    card.hidden =!matches;
    if (matches) visibleCount++;
  });
  
  if (noResults) {
    noResults.hidden = visibleCount > 0 || query === '';
  }
}

function getFirstPhoneNumber(phone) {
  if (!phone) return '';
  const match = String(phone).match(/\+?\d[\d\s-]{5,}\d/);
  return match? match[0].replace(/[\s-]/g, '') : '';
}

function getPhoneHref(phone) {
  const number = getFirstPhoneNumber(phone);
  return number? `tel:${number}` : '';
}

function getMessageHref(email, serviceName = '') {
  if (!email) return '';
  const subject = `${t('srv_message_subject')} ${serviceName}`.trim();
  return `mailto:${email}?subject=${encodeURIComponent(subject)}`;
}

function callPhoneService(phone) {
  const number = getFirstPhoneNumber(phone);
  if (!number) {
    showToast(t('srv_no_phone'), 'warning');
    return;
  }
  window.location.href = `tel:${number}`;
}

function messageService(email, serviceName = '') {
  if (!email) {
    showToast(t('srv_no_email'), 'warning');
    return;
  }
  const subject = `${t('srv_message_subject')} ${serviceName}`.trim();
  window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}`;
}

/* ============================================
   FAQ ACCORDION & SEARCH
   ============================================ */

function initFAQ() {
  const faqList = document.getElementById('faqList');
  if (faqList) {
    faqList.addEventListener('click', (e) => {
      const question = e.target.closest('.faq-question');
      if (question) {
        toggleFAQ(question);
      }
    });
  }

  const faqSearch = document.getElementById('faqSearch');
  if (faqSearch) {
    faqSearch.addEventListener('input', debounce(searchFAQ, 250));
  }
}

function toggleFAQ(questionEl) {
  const answer = questionEl.nextElementSibling;
  const isExpanded = questionEl.getAttribute('aria-expanded') === 'true';

  const allQuestions = document.querySelectorAll('.faq-question');
  allQuestions.forEach(q => {
    if (q!== questionEl) {
      q.setAttribute('aria-expanded', 'false');
      const ans = q.nextElementSibling;
      if (ans) ans.hidden = true;
    }
  });

  questionEl.setAttribute('aria-expanded', String(!isExpanded));
  if (answer) answer.hidden = isExpanded;
}

function searchFAQ() {
  const input = document.getElementById('faqSearch');
  const items = document.querySelectorAll('.faq-item');
  const noResults = document.getElementById('faqNoResults');

  if (!input) return;

  const query = input.value.toLowerCase().trim();
  let visibleCount = 0;

  items.forEach(item => {
    const question = item.querySelector('.faq-question');
    if (!question) return;

    const text = question.textContent.toLowerCase();
    const matches = query === '' || text.includes(query);
    item.style.display = matches? '' : 'none';
    if (matches) visibleCount++;
  });

  if (noResults) {
    noResults.hidden = visibleCount > 0 || query === '';
  }
}

/* ============================================
   CHATBOT, Keyword Matching + KB Search
   ============================================ */

const KB_FILE = './knowledge-base.json';

let knowledgeBase = [];
let kbByLang = { ms: [], en: [], all: [] };
let knowledgeBaseLoadPromise = null;

async function loadKnowledgeBase() {
  try {
    const resp = await fetch(KB_FILE);
    if (!resp.ok) throw new Error('KB load failed');
    knowledgeBase = await resp.json();
    kbByLang.ms = knowledgeBase.filter(c => c.lang === 'ms');
    kbByLang.en = knowledgeBase.filter(c => c.lang === 'en');
    kbByLang.all = knowledgeBase;
  } catch (err) {
    knowledgeBase = [];
  }
}

function bm25Score(query, chunk) {
  const qTerms = query.toLowerCase().split(/\s+/).filter(t => t.length > 1);
  const contentLower = chunk.content.toLowerCase();
  const titleLower = (chunk.title || '').toLowerCase();
  let score = 0;

  for (const term of qTerms) {
    if (titleLower.includes(term)) score += 15;
    else if (contentLower.includes(term)) {
      const matches = (contentLower.match(new RegExp(term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g')) || []).length;
      score += Math.min(matches, 5) * 2;
    }
    if (chunk.keywords && chunk.keywords.some(k => k.includes(term) || term.includes(k))) {
      score += 8;
    }
  }

  const contentWords = contentLower.split(/\s+/).length;
  const bm25K = 1.5;
  const bm25B = 0.75;
  const avgLen = 120;
  const lenNorm = bm25K * (1 - bm25B + bm25B * (contentWords / avgLen));
  score = score / (score + lenNorm) * 100;

  return Math.round(score * 100) / 100;
}

function searchKnowledgeBase(query, topK) {
  const lang = currentLang === 'ms'? 'ms' : 'en';
  const chunks = kbByLang[lang].length > 0? kbByLang[lang] : kbByLang.all;
  if (chunks.length === 0) return [];

  const scored = chunks.map(c => ({ chunk: c, score: bm25Score(query, c) }));
  scored.sort((a, b) => b.score - a.score);

  const seen = new Set();
  const results = [];
  for (const item of scored) {
    if (results.length >= topK) break;
    const hash = item.chunk.content.substring(0, 40);
    if (!seen.has(hash) && item.score > 0) {
      seen.add(hash);
      results.push(item.chunk);
    }
  }

  return results;
}

function initChatbot() {
  knowledgeBaseLoadPromise = loadKnowledgeBase();

  const sendBtn = document.getElementById('chatSendBtn');
  const input = document.getElementById('userInput');
  const quickReplies = document.getElementById('quickReplies');

  if (sendBtn) {
    sendBtn.addEventListener('click', () => sendMessage());
  }

  if (input) {
    input.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') sendMessage();
    });
  }

  // Quick reply chips
  if (quickReplies) {
    quickReplies.addEventListener('click', (e) => {
      const chip = e.target.closest('.chat-chip');
      if (chip) {
        const query = chip.dataset.query || chip.textContent;
        const input = document.getElementById('userInput');
        if (input) {
          input.value = query;
          sendMessage();
        }
      }
    });
  }
}

function appendChatMessage(text, sender, sources) {
  const chatbox = document.getElementById('chatbox');
  if (!chatbox) return;

  const msgDiv = document.createElement('div');
  msgDiv.className = `chat-msg chat-msg--${sender}`;

  const bubbleDiv = document.createElement('div');
  bubbleDiv.className = 'chat-bubble';
  bubbleDiv.textContent = text;
  msgDiv.appendChild(bubbleDiv);

  if (sources && sources.length > 0) {
    const sourcesDiv = document.createElement('div');
    sourcesDiv.className = 'chat-sources';
    const label = document.createElement('span');
    label.className = 'chat-sources-label';
    label.textContent = currentLang === 'ms'? 'Sumber: ' : 'Sources: ';
    sourcesDiv.appendChild(label);

    const uniqueSources = [...new Map(sources.map(s => [s.source, s])).values()];
    uniqueSources.slice(0, 3).forEach((s, i) => {
      const link = document.createElement('a');
      link.className = 'chat-source-link';
      link.href = s.source;
      link.target = '_blank';
      link.rel = 'noopener';
      link.textContent = s.sourceName || s.source;
      if (i < uniqueSources.slice(0, 3).length - 1) {
        link.textContent += ', ';
      }
      sourcesDiv.appendChild(link);
    });

    msgDiv.appendChild(sourcesDiv);
  }

  chatbox.appendChild(msgDiv);
  chatbox.scrollTop = chatbox.scrollHeight;
}

function showTypingIndicator() {
  const chatbox = document.getElementById('chatbox');
  if (!chatbox) return null;

  const msgDiv = document.createElement('div');
  msgDiv.className = 'chat-msg chat-msg--bot';
  msgDiv.id = 'typingIndicator';

  const typingDiv = document.createElement('div');
  typingDiv.className = 'chat-typing';

  for (let i = 0; i < 3; i++) {
    const dot = document.createElement('div');
    dot.className = 'chat-typing-dot';
    typingDiv.appendChild(dot);
  }

  const label = document.createElement('span');
  label.className = 'chat-typing-label';
  label.textContent = currentLang === 'ms'? 'UniMate sedang menaip...' : 'UniMate is typing...';
  typingDiv.appendChild(label);

  msgDiv.appendChild(typingDiv);
  chatbox.appendChild(msgDiv);
  chatbox.scrollTop = chatbox.scrollHeight;

  return msgDiv;
}

function wait(ms) {
  return new Promise(resolve => window.setTimeout(resolve, ms));
}

async function hideTypingIndicator(indicator, startedAt) {
  if (!indicator) return;
  const elapsed = Date.now() - startedAt;
  if (elapsed < 550) {
    await wait(550 - elapsed);
  }
  if (indicator.parentNode) indicator.remove();
}

const CHATBOT_RESPONSES = {
  ms: [
    { keywords: ['jadual', 'kelas', 'schedule'], reply: 'Anda boleh semak jadual melalui portal pelajar UniMAP.' },
    { keywords: ['kolej', 'asrama', 'hostel'], reply: 'Maklumat kolej boleh dilihat di bahagian Peta Kampus.' },
    { keywords: ['duit', 'bajet', 'kewangan', 'wang'], reply: 'Gunakan kalkulator bajet dalam sistem ini untuk urus kewangan anda.' },
    { keywords: ['sakit', 'klinik', 'kesihatan', 'doktor'], reply: 'Sila ke Pusat Kesihatan UniMAP untuk rawatan.' },
    { keywords: ['hai', 'hello', 'hi', 'helo', 'salam', 'assalamualaikum'], reply: 'Hai! Saya UniMate. Tanya je apa-apa berkaitan kampus!' },
    { keywords: ['peta', 'map', 'lokasi', 'arah'], reply: 'Anda boleh lihat peta kampus di bahagian Peta Kampus. Pilih lokasi untuk dapatkan arah!' },
    { keywords: ['pendaftaran', 'daftar', 'register'], reply: 'Pendaftaran pelajar baharu boleh dilakukan melalui portal rasmi UniMAP.' },
    { keywords: ['wifi', 'internet'], reply: 'WiFi kampus (UniMAP-WiFi) boleh diakses menggunakan ID pelajar anda. Hubungi ICT jika ada masalah.' },
    { keywords: ['makan', 'cafe', 'kantin', 'makanan'], reply: 'Terdapat beberapa kafeteria di kampus. Harga makanan biasanya RM4-RM8 setiap hidangan.' },
    { keywords: ['terima kasih', 'thanks', 'tq'], reply: 'Sama-sama! Jangan segan untuk bertanya lagi.' },
    { keywords: ['parking', 'parkir', 'kereta', 'motor'], reply: 'Daftar kenderaan di Jabatan Keselamatan untuk dapatkan pelekat parkir.' },
    { keywords: ['perpustakaan', 'library', 'buku'], reply: 'Perpustakaan buka 8am-10pm (Ahad-Khamis). Bawa kad pelajar untuk pinjam buku.' },
    { keywords: ['sukan', 'gym', 'renang'], reply: 'Kompleks Sukan ada gym, kolam renang, dan gelanggang. Bawa kad pelajar untuk akses.' },
    { keywords: ['ptptn', 'biasiswa', 'pinjaman'], reply: 'Mohon PTPTN di ptptn.gov.my. Untuk biasiswa lain, semak di Jabatan HEP.' },
    { keywords: ['canselor', 'tuanku syed faizuddin'], reply: 'Canselor UniMAP ialah Tuanku Syed Faizuddin Putra Jamalullail, Canselor pertama UniMAP sejak tahun 2003.' },
    { keywords: ['naib canselor', 'vice chancellor', 'zaliman sauli'], reply: "Naib Canselor UniMAP ialah Dato' Prof. Ts. Dr. Zaliman Sauli, dilantik semula sehingga Ogos 2026." },
    { keywords: ['wang ulu', 'kkwu'], reply: 'Kolej Kediaman Wang Ulu (KKWU) terletak di kawasan Wang Ulu, Perlis, berhampiran kawasan Padang Besar dan UniCITI.' },
    { keywords: ['lokasi kolej', 'kolej kediaman unimap'], reply: 'Lokasi kolej kediaman UniMAP termasuk Wang Ulu, UniCITI Alam, UniCITI Selatan, UniCITI Utara, SME Bank Pauh Putra, Simpang Empat, Taman Semarak, Taman Bahagia, Taman Pengkalan Asam dan Taman Sri Wang.' },
    { keywords: ['berapa kolej', 'jumlah kolej'], reply: 'UniMAP mempunyai kira-kira 10 kolej kediaman utama di sekitar Arau, Pauh Putra dan Wang Ulu.' },
    { keywords: ['jarak kolej', 'jarak antara kolej'], reply: 'Jarak antara kolej berbeza mengikut lokasi. Ada sekitar 1 hingga 3 km, dan ada yang boleh mencecah 5 hingga 15 km. UniMAP menyediakan bas kampus untuk pergerakan pelajar.' },
    { keywords: ['tinggal barang', 'simpan barang', 'cuti semester'], reply: 'Kebiasaannya boleh tinggal barang semasa cuti semester, tetapi tertakluk kepada arahan kolej kediaman. Semak notis rasmi kolej masing-masing.' },
    { keywords: ['lokasi fakulti', 'jarak fakulti', 'di manakah lokasi fakulti', 'fakulti pauh putra'], reply: 'Lokasi fakulti UniMAP: FPK beroperasi di beberapa lokasi iaitu Pusat Perniagaan Pengkalan Jaya, Jalan Kangar-Alor Setar; UniCITI Alam, Sungai Chuchuh, Padang Besar; dan Kompleks Pusat Pengajian Jejawi 1. Jarak FPK dari Pauh Putra sekitar 25 km hingga 35 km, lebih kurang 30 hingga 40 minit bergantung destinasi. FKTK di UniCITI Alam, Padang Besar (sekitar 28 km / 30 minit); FKTM dan FKTE di Kampus Alam UniMAP Pauh Putra (0 km); FKTEN di Kompleks Pusat Pengajian Jejawi (sekitar 8 km / 10 minit); FKTA di Simpang Empat (sekitar 20 km / 25 minit).' },
    { keywords: ['fakulti', 'kursus', 'program'], reply: 'UniMAP mempunyai 10 fakulti utama termasuk FKTE, FKTEN, FKTM, FKTP, FKTA, FKTK, FTKM, FTKEN, FTKEE dan FPK.' }
  ],
  en: [
    { keywords: ['schedule', 'class', 'timetable'], reply: 'You can check your schedule through the UniMAP student portal.' },
    { keywords: ['college', 'hostel', 'dorm'], reply: 'College information can be found in the Campus Map section.' },
    { keywords: ['money', 'budget', 'finance'], reply: 'Use the budget calculator in this app to manage your finances.' },
    { keywords: ['sick', 'clinic', 'health', 'doctor'], reply: 'Please go to the UniMAP Health Center for treatment.' },
    { keywords: ['hi', 'hello', 'hey', 'greetings'], reply: 'Hi! I\'m UniMate. Ask me anything related to the campus!' },
    { keywords: ['map', 'location', 'direction'], reply: 'You can view the campus map in the Campus Map section. Select a location to get directions!' },
    { keywords: ['registration', 'register', 'enroll'], reply: 'New student registration can be done through the official UniMAP portal.' },
    { keywords: ['wifi', 'internet'], reply: 'Campus WiFi (UniMAP-WiFi) can be accessed using your student ID. Contact ICT if you have problems.' },
    { keywords: ['food', 'cafe', 'canteen', 'eat'], reply: 'There are several cafeterias on campus. Food prices are usually RM4-RM8 per meal.' },
    { keywords: ['thank you', 'thanks', 'tq'], reply: 'You\'re welcome! Don\'t hesitate to ask again.' },
    { keywords: ['parking', 'car', 'motorcycle'], reply: 'Register your vehicle at the Security Department to get a parking sticker.' },
    { keywords: ['library', 'book', 'study'], reply: 'The library is open 8am-10pm (Sunday-Thursday). Bring your student ID to borrow books.' },
    { keywords: ['sport', 'gym', 'swim'], reply: 'The Sports Complex has a gym, swimming pool, and courts. Bring your student ID for access.' },
    { keywords: ['ptptn', 'scholarship', 'loan'], reply: 'Apply for PTPTN at ptptn.gov.my. For other scholarships, check with the HEP Department.' },
    { keywords: ['chancellor', 'tuanku syed faizuddin'], reply: 'The Chancellor of UniMAP is Tuanku Syed Faizuddin Putra Jamalullail, the first UniMAP Chancellor since 2003.' },
    { keywords: ['vice chancellor', 'zaliman sauli'], reply: "The Vice Chancellor of UniMAP is Dato' Prof. Ts. Dr. Zaliman Sauli, reappointed until August 2026." },
    { keywords: ['wang ulu', 'kkwu'], reply: 'Wang Ulu Residential College (KKWU) is located in Wang Ulu, Perlis, near Padang Besar and UniCITI.' },
    { keywords: ['college location', 'residential college location'], reply: 'UniMAP residential college locations include Wang Ulu, UniCITI Alam, UniCITI Selatan, UniCITI Utara, SME Bank Pauh Putra, Simpang Empat, Taman Semarak, Taman Bahagia, Taman Pengkalan Asam and Taman Sri Wang.' },
    { keywords: ['how many colleges', 'number of colleges'], reply: 'UniMAP has around 10 main residential colleges around Arau, Pauh Putra and Wang Ulu.' },
    { keywords: ['college distance', 'distance between colleges'], reply: 'The distance between colleges varies by location. Some are around 1 to 3 km apart, while others can be 5 to 15 km apart. UniMAP provides campus buses for student movement.' },
    { keywords: ['leave items', 'store items', 'semester break'], reply: 'Students are usually allowed to leave items during semester break, but it depends on the residential college instructions. Check your college official notice.' },
    { keywords: ['faculty location', 'faculty distance', 'where are the faculties', 'pauh putra faculty'], reply: 'UniMAP faculty locations: FPK operates across several locations: Pusat Perniagaan Pengkalan Jaya, Jalan Kangar-Alor Setar; UniCITI Alam, Sungai Chuchuh, Padang Besar; and Kompleks Pusat Pengajian Jejawi 1. FPK is around 25 km to 35 km from Pauh Putra, about 30 to 40 minutes depending on the destination. FKTK is at UniCITI Alam, Padang Besar (around 28 km / 30 minutes); FKTM and FKTE are at UniMAP Pauh Putra Campus (0 km); FKTEN is at Kompleks Pusat Pengajian Jejawi (around 8 km / 10 minutes); FKTA is at Simpang Empat (around 20 km / 25 minutes).' },
    { keywords: ['faculty', 'course', 'program'], reply: 'UniMAP has 10 main faculties including FKTE, FKTEN, FKTM, FKTP, FKTA, FKTK, FTKM, FTKEN, FTKEE and FPK.' }
  ]
};

const FACULTY_LOCATION_RESPONSES = {
  ms: {
    fpk: 'Fakulti Perniagaan & Komunikasi (FPK) beroperasi di beberapa lokasi berasingan bergantung kepada jabatan. Kampus Kangar: Pejabat Dekan dan Jabatan Perniagaan di Pusat Perniagaan Pengkalan Jaya, Jalan Kangar-Alor Setar. Kampus UniCITI Alam: lokasi terkini bagi pentadbiran dan pengajaran FPK di Sungai Chuchuh, Padang Besar. Kampus Kompleks Jejawi: Jabatan Komunikasi di Kompleks Pusat Pengajian Jejawi 1. Dari Kampus Alam UniMAP Pauh Putra/Arau, anggaran jarak ke lokasi FPK sekitar 25 km hingga 35 km dan masa perjalanan kira-kira 30 hingga 40 minit, bergantung kepada destinasi.',
    fktk: 'Fakulti Kejuruteraan & Teknologi Kimia (FKTK) terletak di UniCITI Alam, Padang Besar, Perlis. Jarak dari Kampus Alam UniMAP Pauh Putra sekitar 28 km, lebih kurang 30 minit perjalanan.',
    fktm: 'Fakulti Kejuruteraan & Teknologi Mekanikal (FKTM) terletak di Kampus Alam UniMAP Pauh Putra, Arau, Perlis. Jarak dari kampus utama ialah 0 km kerana berada dalam kawasan kampus utama.',
    fkte: 'Fakulti Kejuruteraan & Teknologi Elektrik (FKTE) terletak di Kampus Alam UniMAP Pauh Putra, Arau, Perlis. Jarak dari kampus utama ialah 0 km kerana berada dalam kawasan kampus utama.',
    fkten: 'Fakulti Kejuruteraan & Teknologi Elektronik (FKTEN) terletak di Kompleks Pusat Pengajian Jejawi, Arau, Perlis. Jarak dari Kampus Alam UniMAP Pauh Putra sekitar 8 km, lebih kurang 10 minit perjalanan.',
    fkta: 'Fakulti Kejuruteraan & Teknologi Awam (FKTA) terletak di Simpang Empat, Perlis. Jarak dari Kampus Alam UniMAP Pauh Putra sekitar 20 km, lebih kurang 25 minit perjalanan.'
  },
  en: {
    fpk: 'Faculty of Business & Communication (FPK) operates in several separate locations depending on the department. Kangar Campus: the Dean Office and Business Department are at Pusat Perniagaan Pengkalan Jaya, Jalan Kangar-Alor Setar. UniCITI Alam Campus: the current location for FPK administration and teaching is in Sungai Chuchuh, Padang Besar. Jejawi Complex Campus: the Communication Department is at Kompleks Pusat Pengajian Jejawi 1. From UniMAP Pauh Putra/Arau Campus, the estimated distance to FPK locations is around 25 km to 35 km and driving time is around 30 to 40 minutes, depending on the destination.',
    fktk: 'Faculty of Chemical Engineering & Technology (FKTK) is located at UniCITI Alam, Padang Besar, Perlis. It is around 28 km from UniMAP Pauh Putra Campus, about 30 minutes away.',
    fktm: 'Faculty of Mechanical Engineering & Technology (FKTM) is located at UniMAP Pauh Putra Campus, Arau, Perlis. The distance from the main campus is 0 km because it is within the main campus area.',
    fkte: 'Faculty of Electrical Engineering & Technology (FKTE) is located at UniMAP Pauh Putra Campus, Arau, Perlis. The distance from the main campus is 0 km because it is within the main campus area.',
    fkten: 'Faculty of Electronic Engineering & Technology (FKTEN) is located at Kompleks Pusat Pengajian Jejawi, Arau, Perlis. It is around 8 km from UniMAP Pauh Putra Campus, about 10 minutes away.',
    fkta: 'Faculty of Civil Engineering & Technology (FKTA) is located at Simpang Empat, Perlis. It is around 20 km from UniMAP Pauh Putra Campus, about 25 minutes away.'
  }
};

const FACULTY_CODE_RESPONSES = {
  ms: {
    fkte: 'FKTE ialah Fakulti Kejuruteraan Elektrik & Teknologi.',
    fkten: 'FKTEN ialah Fakulti Kejuruteraan Elektronik & Teknologi.',
    fktm: 'FKTM ialah Fakulti Kejuruteraan Mekanikal & Teknologi.',
    fktp: 'FKTP ialah Fakulti Kejuruteraan Pembuatan & Teknologi.',
    fkta: 'FKTA ialah Fakulti Kejuruteraan Awam & Teknologi.',
    fktk: 'FKTK ialah Fakulti Kejuruteraan Kimia & Teknologi.',
    ftkm: 'FTKM ialah Fakulti Teknologi Kejuruteraan Mekatronik.',
    ftken: 'FTKEN ialah Fakulti Teknologi Kejuruteraan Elektronik.',
    ftkee: 'FTKEE ialah Fakulti Teknologi Kejuruteraan Elektrik.',
    fpk: 'FPK ialah Fakulti Perniagaan & Komunikasi.'
  },
  en: {
    fkte: 'FKTE stands for Faculty of Electrical Engineering & Technology.',
    fkten: 'FKTEN stands for Faculty of Electronic Engineering & Technology.',
    fktm: 'FKTM stands for Faculty of Mechanical Engineering & Technology.',
    fktp: 'FKTP stands for Faculty of Manufacturing Engineering & Technology.',
    fkta: 'FKTA stands for Faculty of Civil Engineering & Technology.',
    fktk: 'FKTK stands for Faculty of Chemical Engineering & Technology.',
    ftkm: 'FTKM stands for Faculty of Mechatronic Engineering Technology.',
    ftken: 'FTKEN stands for Faculty of Electronic Engineering Technology.',
    ftkee: 'FTKEE stands for Faculty of Electrical Engineering Technology.',
    fpk: 'FPK stands for Faculty of Business & Communication.'
  }
};

const FACULTY_DEAN_RESPONSES = {
  ms: {
    fpk: 'Dekan Fakulti Perniagaan & Komunikasi (FPK) ialah Mohammad Rezal Hamzah.',
    fktk: 'Dekan Fakulti Kejuruteraan & Teknologi Kimia (FKTK) ialah Mohd Firdaus Omar.',
    fktm: 'Dekan Fakulti Kejuruteraan & Teknologi Mekanikal (FKTM) ialah Shahriman Abu Bakar.',
    fkte: 'Dekan Fakulti Kejuruteraan & Teknologi Elektrik (FKTE) ialah Shamshul Bahar Yaakob.',
    fkta: 'Dekan Fakulti Kejuruteraan & Teknologi Awam (FKTA) ialah Che Zulzikrami Azner Abidin.'
  },
  en: {
    fpk: 'The Dean of the Faculty of Business & Communication (FPK) is Mohammad Rezal Hamzah.',
    fktk: 'The Dean of the Faculty of Chemical Engineering & Technology (FKTK) is Mohd Firdaus Omar.',
    fktm: 'The Dean of the Faculty of Mechanical Engineering & Technology (FKTM) is Shahriman Abu Bakar.',
    fkte: 'The Dean of the Faculty of Electrical Engineering & Technology (FKTE) is Shamshul Bahar Yaakob.',
    fkta: 'The Dean of the Faculty of Civil Engineering & Technology (FKTA) is Che Zulzikrami Azner Abidin.'
  }
};

const FACULTY_DEAN_SUMMARY = {
  ms: 'Dekan bagi fakulti UniMAP yang dinyatakan ialah: FPK: Mohammad Rezal Hamzah; FKTK: Mohd Firdaus Omar; FKTM: Shahriman Abu Bakar; FKTE: Shamshul Bahar Yaakob; FKTA: Che Zulzikrami Azner Abidin.',
  en: 'The deans for the listed UniMAP faculties are: FPK: Mohammad Rezal Hamzah; FKTK: Mohd Firdaus Omar; FKTM: Shahriman Abu Bakar; FKTE: Shamshul Bahar Yaakob; FKTA: Che Zulzikrami Azner Abidin.'
};

const PKU_INFO_RESPONSE = {
  ms: 'Untuk tahu waktu operasi PKU UniMAP, semak laman rasmi atau media sosial PKU kerana waktu khas seperti Ramadan, cuti semester atau perubahan sementara biasanya diumumkan di sana. Waktu operasi biasa: Isnin hingga Khamis, 8.00 pagi hingga 5.00 petang; Jumaat, 8.00 pagi hingga 5.00 petang; Sabtu, Ahad dan cuti umum tutup. Lokasi: Kampus Alam UniMAP Pauh Putra, Arau, Perlis. Telefon: 04-941 4466. Laman rasmi: https://pusatkesihatan.unimap.edu.my/v2/',
  en: 'To check PKU UniMAP operating hours, refer to the official PKU website or social media because special hours during Ramadan, semester breaks or temporary changes are usually announced there. Normal operating hours: Monday to Thursday, 8.00 AM to 5.00 PM; Friday, 8.00 AM to 5.00 PM; Saturday, Sunday and public holidays closed. Location: UniMAP Pauh Putra Campus, Arau, Perlis. Phone: 04-941 4466. Website: https://pusatkesihatan.unimap.edu.my/v2/'
};

const LIBRARY_BOOKING_RESPONSE = {
  ms: 'Untuk tempah Digital Hub atau bilik perbincangan di Perpustakaan UniMAP, tempahan dibuat secara online melalui LibCal UniMAP: https://unimap.libcal.com/. Langkah ringkas: buka sistem LibCal, pilih lokasi seperti Hub Digital, Discussion Room, Carrel Room atau Learning Space, pilih tarikh dan masa kosong, masukkan maklumat pelajar UniMAP jika diminta, kemudian sahkan tempahan dan simpan emel pengesahan. Jika ada masalah, hubungi Perpustakaan Utama UniMAP di 04-988 5420 atau emel rujukan@unimap.edu.my.',
  en: 'To book the Digital Hub or a discussion room at UniMAP Library, use the online LibCal UniMAP booking system: https://unimap.libcal.com/. Basic steps: open LibCal, choose a location such as Hub Digital, Discussion Room, Carrel Room or Learning Space, select an available date and time, enter UniMAP student details if requested, confirm the booking and keep the confirmation email. If you have issues, contact UniMAP Main Library at 04-988 5420 or email rujukan@unimap.edu.my.'
};

const UNIMAP_INTRO_RESPONSE = {
  ms: 'Universiti Malaysia Perlis (UniMAP) ialah universiti awam di Malaysia yang berfokus kepada kejuruteraan, teknologi, TVET dan sains gunaan. UniMAP ditubuhkan pada 25 Julai 2001 dan asalnya dikenali sebagai Kolej Universiti Kejuruteraan Utara Malaysia (KUKUM). Kampus utama terletak di Pauh Putra, Arau, Perlis. UniMAP menawarkan program diploma, ijazah sarjana muda, sarjana dan doktor falsafah dalam bidang kejuruteraan, teknologi, perniagaan, komunikasi dan sains. Motto UniMAP ialah Ilmu, Keikhlasan, Kecemerlangan. Laman web rasmi: https://www.unimap.edu.my.',
  en: 'Universiti Malaysia Perlis (UniMAP) is a public university in Malaysia focused on engineering, technology, TVET and applied sciences. UniMAP was established on 25 July 2001 and was originally known as Kolej Universiti Kejuruteraan Utara Malaysia (KUKUM). Its main campus is in Pauh Putra, Arau, Perlis. UniMAP offers diploma, bachelor degree, master and doctoral programmes in engineering, technology, business, communication and science. UniMAP motto is Knowledge, Sincerity, Excellence. Official website: https://www.unimap.edu.my.'
};

const COLLEGE_FACILITIES = {
  ms: {
    wang: {
      label: 'Kolej Kediaman Tan Sri Aishah Ghani / Wang Ulu, Kangar',
      atm: 'ATM / Bank: Hong Leong Bank ATM.',
      laundry: 'Dobi: Dobi 98, King Laundry Bintong.',
      print: 'Kedai percetakan: MS Wang Ulu Printing, Harry HM Printing & Stationery Shop.',
      grocery: 'Kedai runcit / serbaneka: Wang Ulu Mini Market, 7-Eleven Wang Ulu.',
      prayer: 'Surau / masjid: Masjid Darul Ulum Wang Ulu, Surau Kolej Kediaman Wang Ulu.'
    },
    simpang: {
      label: 'Kolej Kediaman Tun Abdullah Ahmad Badawi / Simpang Empat',
      atm: 'ATM / Bank: BSN Simpang Empat.',
      laundry: 'Dobi: RS Dobi Simpang Empat, DT Laundry.',
      print: 'Kedai percetakan: NBA Design & Printing, Hairi Global Resources.',
      grocery: 'Kedai runcit / pasaraya: Pasaraya Ekonomi A-Wang, Pasaraya Ikhlas Maju.',
      prayer: 'Surau / masjid: Masjid Putra Simpang Empat, Surau Taman Simpang Empat.'
    },
    uniciti: {
      label: 'Kolej Kediaman UniCITI Alam / Padang Besar',
      atm: 'ATM / Bank: ATM Bank Islam Padang Besar, ATM Maybank Padang Besar, ATM CIMB Padang Besar.',
      laundry: 'Dobi: TT SMART LAUNDRY, Dobi Layan Diri UniCITI Alam.',
      print: 'Kedai percetakan / stationery: UNO Stationery.',
      grocery: 'Kedai runcit / serbaneka: Borong Din Padang Besar, Eco-Shop Padang Besar.',
      prayer: 'Surau / masjid: Surau UniCITI Alam, Surau Lama Titi Tinggi Hilir.'
    },
    pfi: {
      label: 'Kolej Kediaman Tuanku Tengku Fauziah (PFI) / Pauh Putra',
      atm: 'ATM / Bank: Maybank Arau, Bank Islam Arau, CIMB Bank Arau, Bank Rakyat Arau.',
      laundry: 'Dobi: Dobi Layan Diri Pauh Putra, Dobi Express Arau.',
      print: 'Kedai percetakan: UniMAP Print Shop, Kedai Print Medan Universiti.',
      grocery: 'Kedai runcit / serbaneka: 7-Eleven Pauh Putra, 99 Speedmart Pauh Putra, Kedai Runcit Medan Universiti.',
      prayer: 'Surau / masjid: Masjid Pauh Putra, Surau Kolej Tuanku Tengku Fauziah, Surau Kolej Pauh Putra.'
    },
    pauh: {
      label: 'Kolej Kediaman Pauh Putra',
      atm: 'ATM / Bank: Maybank Arau, CIMB Bank Arau, Bank Islam Arau.',
      laundry: 'Dobi: Dobi Layan Diri Pauh Putra, LaundryBar Arau.',
      print: 'Kedai percetakan: Kedai Print Medan Universiti, UniMAP Print Shop.',
      grocery: 'Kedai runcit / serbaneka: 7-Eleven Pauh Putra, 99 Speedmart Pauh Putra, Kedai Runcit Medan Universiti.',
      prayer: 'Surau / masjid: Masjid Pauh Putra, Surau Pauh Putra.'
    }
  },
  en: {
    wang: {
      label: 'Tan Sri Aishah Ghani Residential College (TSAG) / Wang Ulu, Kangar',
      atm: 'ATM / Bank: Hong Leong Bank ATM.',
      laundry: 'Laundry: Dobi 98, King Laundry Bintong.',
      print: 'Printing shops: MS Wang Ulu Printing, Harry HM Printing & Stationery Shop.',
      grocery: 'Grocery / convenience stores: Wang Ulu Mini Market, 7-Eleven Wang Ulu.',
      prayer: 'Surau / mosque: Masjid Darul Ulum Wang Ulu, Surau Kolej Kediaman Wang Ulu.'
    },
    simpang: {
      label: 'Tun Abdullah Ahmad Badawi Residential College (TAAB) / Simpang Empat',
      atm: 'ATM / Bank: BSN Simpang Empat.',
      laundry: 'Laundry: RS Dobi Simpang Empat, DT Laundry.',
      print: 'Printing shops: NBA Design & Printing, Hairi Global Resources.',
      grocery: 'Grocery / supermarkets: Pasaraya Ekonomi A-Wang, Pasaraya Ikhlas Maju.',
      prayer: 'Surau / mosque: Masjid Putra Simpang Empat, Surau Taman Simpang Empat.'
    },
    uniciti: {
      label: 'UniCITI Alam Residential College (Padang Besar)',
      atm: 'ATM / Bank: ATM Bank Islam Padang Besar, ATM Maybank Padang Besar, ATM CIMB Padang Besar.',
      laundry: 'Laundry: TT SMART LAUNDRY, Dobi Layan Diri UniCITI Alam.',
      print: 'Printing / stationery: UNO Stationery.',
      grocery: 'Grocery / convenience stores: Borong Din Padang Besar, Eco-Shop Padang Besar.',
      prayer: 'Surau / mosque: Surau UniCITI Alam, Surau Lama Titi Tinggi Hilir.'
    },
    pfi: {
      label: 'Tuanku Tengku Fauziah Residential College (PFI) / Pauh Putra',
      atm: 'ATM / Bank: Maybank Arau, Bank Islam Arau, CIMB Bank Arau, Bank Rakyat Arau.',
      laundry: 'Laundry: Dobi Layan Diri Pauh Putra, Dobi Express Arau.',
      print: 'Printing shops: UniMAP Print Shop, Kedai Print Medan Universiti.',
      grocery: 'Grocery / convenience stores: 7-Eleven Pauh Putra, 99 Speedmart Pauh Putra, Kedai Runcit Medan Universiti.',
      prayer: 'Surau / mosque: Masjid Pauh Putra, Surau Kolej Tuanku Tengku Fauziah, Surau Kolej Pauh Putra.'
    },
    pauh: {
      label: 'Pauh Putra Residential College',
      atm: 'ATM / Bank: Maybank Arau, CIMB Bank Arau, Bank Islam Arau.',
      laundry: 'Laundry: Dobi Layan Diri Pauh Putra, LaundryBar Arau.',
      print: 'Printing shops: Kedai Print Medan Universiti, UniMAP Print Shop.',
      grocery: 'Grocery / convenience stores: 7-Eleven Pauh Putra, 99 Speedmart Pauh Putra, Kedai Runcit Medan Universiti.',
      prayer: 'Surau / mosque: Masjid Pauh Putra, Surau Pauh Putra.'
    }
  }
};

const COLLEGE_LOCATION_RESPONSES = {
  ms: {
    uniciti: 'Kolej Kediaman UniCITI Alam terletak di Sungai Chuchuh, 02100 Padang Besar, Perlis. Kolej ini berada dalam kawasan Kampus UniCITI Alam dan berhampiran Fakulti Perniagaan dan Komunikasi (FPK) serta Fakulti Kejuruteraan dan Teknologi Kimia (FKTK).',
    wang: 'Kolej Kediaman Tan Sri Aishah Ghani (Wang Ulu) terletak di Taman Terinai II, Mukim Kurong Batang, 02600 Arau, Perlis.',
    simpang: 'Kolej Kediaman Tun Abdullah Ahmad Badawi terletak di kawasan Simpang Empat, Perlis dan digunakan sebagai salah satu kolej kediaman utama pelajar UniMAP.',
    bumita: 'Kolej Kediaman Pauh Putra (Bumita) terletak di Jalan M.U. Tujuh, Medan Universiti, 02600 Arau, Perlis dan berhampiran Kampus Pauh Putra UniMAP.',
    pfi: 'Kolej Kediaman Tuanku Tengku Fauziah (PFI) terletak di kawasan Kampus Pauh Putra, Arau, Perlis dan berhampiran pusat akademik utama UniMAP.',
    pfi1: 'Kolej Kediaman Tunku Abdul Rahman (PFI 1) terletak di kawasan Pauh Putra, Arau, Perlis dan berdekatan dengan kemudahan akademik UniMAP.',
    nearFpk: 'Kolej Kediaman UniCITI Alam merupakan kolej yang paling dekat dengan Fakulti Perniagaan dan Komunikasi (FPK) serta Fakulti Kejuruteraan dan Teknologi Kimia (FKTK) kerana kedua-dua fakulti tersebut berada di Kampus UniCITI Alam, Padang Besar.',
    nearPauh: 'Kolej Kediaman Pauh Putra (Bumita), Kolej Tuanku Tengku Fauziah (PFI) dan Kolej Tunku Abdul Rahman merupakan kolej yang paling hampir dengan Kampus Pauh Putra UniMAP.',
    summary: 'Lokasi kolej kediaman utama UniMAP: UniCITI Alam di Sungai Chuchuh, Padang Besar; Wang Ulu/Tan Sri Aishah Ghani di Taman Terinai II, Mukim Kurong Batang; Tun Abdullah Ahmad Badawi di Simpang Empat; Bumita di Jalan M.U. Tujuh, Medan Universiti; PFI dan PFI 1 di kawasan Pauh Putra, Arau.'
  },
  en: {
    uniciti: 'UniCITI Alam Residential College is located at Sungai Chuchuh, 02100 Padang Besar, Perlis. It is within UniCITI Alam Campus and near the Faculty of Business and Communication (FPK) and the Faculty of Chemical Engineering and Technology (FKTK).',
    wang: 'Tan Sri Aishah Ghani Residential College (Wang Ulu) is located at Taman Terinai II, Mukim Kurong Batang, 02600 Arau, Perlis.',
    simpang: 'Tun Abdullah Ahmad Badawi Residential College is located in Simpang Empat, Perlis and is one of UniMAP main residential colleges.',
    bumita: 'Pauh Putra Residential College (Bumita) is located at Jalan M.U. Tujuh, Medan Universiti, 02600 Arau, Perlis and near UniMAP Pauh Putra Campus.',
    pfi: 'Tuanku Tengku Fauziah Residential College (PFI) is located within Pauh Putra Campus, Arau, Perlis and near UniMAP main academic facilities.',
    pfi1: 'Tunku Abdul Rahman Residential College (PFI 1) is located in Pauh Putra, Arau, Perlis and close to UniMAP academic facilities.',
    nearFpk: 'UniCITI Alam Residential College is the nearest college to the Faculty of Business and Communication (FPK) and the Faculty of Chemical Engineering and Technology (FKTK) because both faculties are at UniCITI Alam Campus, Padang Besar.',
    nearPauh: 'The nearest colleges to UniMAP Pauh Putra Campus are Pauh Putra Residential College (Bumita), Tuanku Tengku Fauziah College (PFI) and Tunku Abdul Rahman College.',
    summary: 'Main UniMAP residential college locations: UniCITI Alam at Sungai Chuchuh, Padang Besar; Wang Ulu/Tan Sri Aishah Ghani at Taman Terinai II, Mukim Kurong Batang; Tun Abdullah Ahmad Badawi at Simpang Empat; Bumita at Jalan M.U. Tujuh, Medan Universiti; PFI and PFI 1 in Pauh Putra, Arau.'
  }
};

const PERLIS_MALL_RESPONSES = {
  ms: {
    largest: 'Mall terbesar dan paling popular di Perlis ialah Kangar Jaya Mall yang terletak di Kangar. Mall ini mempunyai pelbagai kedai pakaian, restoran, kedai telefon dan kawasan hiburan keluarga.',
    kangarLocation: 'Kangar Jaya Mall terletak di Kangar Jaya, 01000 Kangar, Perlis.',
    kangarList: 'Antara mall yang terdapat di Kangar ialah Kangar Jaya Mall dan Kayangan Square.',
    kayanganLocation: 'Kayangan Square terletak di Jalan Penjara, Pusat Bandar Kangar, Perlis.',
    borderShopping: 'Untuk shopping dekat sempadan Thailand di Perlis, pelajar boleh pergi ke Arked Niaga Padang Besar dan Padang Waremart di Padang Besar berhampiran sempadan Malaysia-Thailand.',
    cheapShopping: 'Tempat popular untuk beli barang murah atau harga berpatutan di Perlis ialah Arked Niaga Padang Besar, Padang Waremart dan kawasan Padang Besar.',
    apple: 'Ya, ada. Untuk produk Apple dan aksesori rasmi, pelajar boleh pergi ke Switch @ Kangar Jaya Mall.',
    entertainment: 'Ya, ada tempat hiburan keluarga dalam mall di Perlis. Kidster Kangar Jaya Mall menyediakan taman permainan kanak-kanak, manakala Tiny Molly Fantasy Kangar Jaya Mall menawarkan permainan arked untuk keluarga.',
    hours: 'Kangar Jaya Mall beroperasi setiap hari dari pukul 10.00 pagi hingga 10.00 malam.',
    student: 'Mall yang sesuai untuk pelajar UniMAP ialah Kangar Jaya Mall, Kayangan Square dan Arked Niaga Padang Besar kerana ada kemudahan makanan, pakaian, barangan harian dan akses yang mudah.',
    summary: 'Antara mall dan tempat membeli-belah di Perlis ialah Kangar Jaya Mall, Kayangan Square, Arked Niaga Padang Besar dan Padang Waremart. Untuk pelajar UniMAP, pilihan yang sesuai ialah Kangar Jaya Mall, Kayangan Square dan Arked Niaga Padang Besar.'
  },
  en: {
    largest: 'The largest and most popular mall in Perlis is Kangar Jaya Mall in Kangar. It has clothing stores, restaurants, phone shops and family entertainment areas.',
    kangarLocation: 'Kangar Jaya Mall is located at Kangar Jaya, 01000 Kangar, Perlis.',
    kangarList: 'Malls in Kangar include Kangar Jaya Mall and Kayangan Square.',
    kayanganLocation: 'Kayangan Square is located at Jalan Penjara, Kangar town centre, Perlis.',
    borderShopping: 'For shopping near the Thailand border in Perlis, students can visit Arked Niaga Padang Besar and Padang Waremart in Padang Besar near the Malaysia-Thailand border.',
    cheapShopping: 'Popular places for affordable shopping in Perlis include Arked Niaga Padang Besar, Padang Waremart and the Padang Besar area.',
    apple: 'Yes. For Apple products and official accessories, students can visit Switch @ Kangar Jaya Mall.',
    entertainment: 'Yes. Kidster Kangar Jaya Mall provides a children playground, while Tiny Molly Fantasy Kangar Jaya Mall offers arcade games for families.',
    hours: 'Kangar Jaya Mall opens daily from 10.00 AM to 10.00 PM.',
    student: 'Suitable malls for UniMAP students include Kangar Jaya Mall, Kayangan Square and Arked Niaga Padang Besar because they offer food, clothing, daily items and easy access.',
    summary: 'Malls and shopping places in Perlis include Kangar Jaya Mall, Kayangan Square, Arked Niaga Padang Besar and Padang Waremart. Suitable choices for UniMAP students include Kangar Jaya Mall, Kayangan Square and Arked Niaga Padang Besar.'
  }
};

function getUnimapIntroReply(msg) {
  const lowerMsg = msg.toLowerCase();
  const questionTerms = ['apa itu', 'apa tu', 'apakah', 'what is', 'what is unimap', 'tentang unimap', 'about unimap', 'kukum', 'motto'];
  const unimapTerms = ['unimap', 'universiti malaysia perlis', 'kukum'];
  if (questionTerms.some(term => lowerMsg.includes(term)) && unimapTerms.some(term => lowerMsg.includes(term))) {
    return UNIMAP_INTRO_RESPONSE[currentLang] || UNIMAP_INTRO_RESPONSE.ms;
  }
  return null;
}

function getPerlisMallReply(msg) {
  const lowerMsg = msg.toLowerCase();
  const shoppingTerms = ['mall', 'shopping', 'beli belah', 'membeli-belah', 'pusat beli', 'kedai', 'barang murah', 'padang besar', 'kangar jaya', 'kayangan square', 'switch', 'apple', 'iphone', 'playground', 'arked', 'hiburan'];
  const placeTerms = ['perlis', 'kangar', 'unimap', 'padang besar', 'thailand', 'sempadan', 'kangar jaya', 'kayangan'];
  if (!shoppingTerms.some(term => lowerMsg.includes(term))) return null;

  const responses = PERLIS_MALL_RESPONSES[currentLang] || PERLIS_MALL_RESPONSES.ms;

  if (lowerMsg.trim() === 'mall' || (lowerMsg.includes('mall') &&!placeTerms.some(term => lowerMsg.includes(term)))) return responses.summary;
  if ((lowerMsg.includes('besar') || lowerMsg.includes('terbesar') || lowerMsg.includes('largest')) && lowerMsg.includes('mall')) return responses.largest;
  if (lowerMsg.includes('waktu') || lowerMsg.includes('operasi') || lowerMsg.includes('buka') || lowerMsg.includes('open') || lowerMsg.includes('hours')) return responses.hours;
  if (lowerMsg.includes('apple') || lowerMsg.includes('switch') || lowerMsg.includes('iphone')) return responses.apple;
  if (lowerMsg.includes('hiburan') || lowerMsg.includes('playground') || lowerMsg.includes('arked') || lowerMsg.includes('arcade') || lowerMsg.includes('kidster') || lowerMsg.includes('tiny molly')) return responses.entertainment;
  if (lowerMsg.includes('sempadan') || lowerMsg.includes('thailand') || lowerMsg.includes('padang besar')) {
    if (lowerMsg.includes('murah') || lowerMsg.includes('cheap') || lowerMsg.includes('harga')) return responses.cheapShopping;
    return responses.borderShopping;
  }
  if (lowerMsg.includes('murah') || lowerMsg.includes('cheap') || lowerMsg.includes('harga berpatutan')) return responses.cheapShopping;
  if (lowerMsg.includes('unimap') || lowerMsg.includes('pelajar') || lowerMsg.includes('student')) return responses.student;
  if (lowerMsg.includes('kayangan')) return responses.kayanganLocation;
  if (lowerMsg.includes('kangar jaya') && (lowerMsg.includes('mana') || lowerMsg.includes('lokasi') || lowerMsg.includes('where') || lowerMsg.includes('dimana'))) return responses.kangarLocation;
  if (lowerMsg.includes('kangar')) return responses.kangarList;

  return responses.summary;
}

function getCollegeLocationReply(msg) {
  const lowerMsg = msg.toLowerCase();
  const collegeTerms = ['kolej', 'asrama', 'residential college', 'hostel', 'kediaman', 'uniciti', 'wang ulu', 'tan sri aishah', 'simpang empat', 'tun abdullah', 'bumita', 'pfi', 'pfi1', 'tunku abdul rahman', 'pauh putra'];
  const locationTerms = ['mana', 'dimana', 'di mana', 'kat mana', 'lokasi', 'terletak', 'dekat', 'paling dekat', 'hampir', 'near', 'where', 'location'];
  if (!collegeTerms.some(term => lowerMsg.includes(term)) ||!locationTerms.some(term => lowerMsg.includes(term))) return null;

  const responses = COLLEGE_LOCATION_RESPONSES[currentLang] || COLLEGE_LOCATION_RESPONSES.ms;

  if ((lowerMsg.includes('fpk') || lowerMsg.includes('fktk')) && (lowerMsg.includes('dekat') || lowerMsg.includes('near') || lowerMsg.includes('hampir'))) return responses.nearFpk;
  if (lowerMsg.includes('kampus pauh putra') || lowerMsg.includes('sekitar pauh putra') || lowerMsg.includes('kolej utama')) return responses.nearPauh;
  if (lowerMsg.includes('pfi1') || lowerMsg.includes('pfi 1') || lowerMsg.includes('tunku abdul rahman')) return responses.pfi1;
  if (lowerMsg.includes('tuanku tengku fauziah') || /\bpfi\b/.test(lowerMsg)) return responses.pfi;
  if (lowerMsg.includes('bumita') || lowerMsg.includes('kolej pauh putra')) return responses.bumita;
  if (lowerMsg.includes('simpang empat') || lowerMsg.includes('tun abdullah')) return responses.simpang;
  if (lowerMsg.includes('wang ulu') || lowerMsg.includes('tan sri aishah')) return responses.wang;
  if (lowerMsg.includes('uniciti') || lowerMsg.includes('padang besar')) return responses.uniciti;

  return responses.summary;
}

function getNearbyFacilitiesReply(msg) {
  const lowerMsg = msg.toLowerCase();
  const facilityTerms = ['atm', 'bank', 'dobi', 'laundry', 'print', 'percetakan', 'runcit', 'pasaraya', 'surau', 'masjid', 'kemudahan', 'facilities', 'kedai'];
  const collegeTerms = ['kolej', 'asrama', 'wang ulu', 'tsag', 'kangar', 'simpang', 'uniciti', 'pfi', 'pauh', 'tengku fauziah', 'padang besar'];
  if (!facilityTerms.some(term => lowerMsg.includes(term)) ||!collegeTerms.some(term => lowerMsg.includes(term))) return null;

  const data = COLLEGE_FACILITIES[currentLang] || COLLEGE_FACILITIES.ms;
  const sectionKey = lowerMsg.includes('wang ulu') || lowerMsg.includes('tsag') || lowerMsg.includes('kangar')? 'wang'
    : lowerMsg.includes('simpang')? 'simpang'
      : lowerMsg.includes('uniciti') || lowerMsg.includes('padang besar')? 'uniciti'
        : lowerMsg.includes('pfi') || lowerMsg.includes('tengku fauziah')? 'pfi'
          : lowerMsg.includes('pauh')? 'pauh'
          : null;

  const wanted = lowerMsg.includes('atm') || lowerMsg.includes('bank')? 'atm'
    : lowerMsg.includes('dobi') || lowerMsg.includes('laundry')? 'laundry'
      : lowerMsg.includes('print') || lowerMsg.includes('percetakan')? 'print'
        : lowerMsg.includes('runcit') || lowerMsg.includes('pasaraya') || lowerMsg.includes('kedai')? 'grocery'
          : lowerMsg.includes('surau') || lowerMsg.includes('masjid')? 'prayer'
            : null;

  const formatSection = (section) => {
    if (section.all) return `${section.label}: ${section.all}`;
    if (wanted && section[wanted]) return `${section.label}: ${section[wanted]}`;
    return `${section.label}: ${section.atm} ${section.laundry} ${section.print} ${section.grocery} ${section.prayer}`;
  };

  if (sectionKey) return formatSection(data[sectionKey]);
  return [data.wang, data.simpang, data.uniciti, data.pfi, data.pauh].map(formatSection).join(' ');
}

function getFacultyDeanReply(msg) {
  const lowerMsg = msg.toLowerCase();
  const deanTerms = ['dekan', 'dean', 'pengurusan fakulti'];
  if (!deanTerms.some(term => lowerMsg.includes(term))) return null;

  const responses = FACULTY_DEAN_RESPONSES[currentLang] || FACULTY_DEAN_RESPONSES.ms;
  const facultyCodes = Object.keys(responses).sort((a, b) => b.length - a.length);
  for (const code of facultyCodes) {
    const pattern = new RegExp(`(^|[^a-z0-9])${code}([^a-z0-9]|$)`, 'i');
    if (pattern.test(lowerMsg)) {
      return responses[code];
    }
  }

  return FACULTY_DEAN_SUMMARY[currentLang] || FACULTY_DEAN_SUMMARY.ms;
}

function getPkuInfoReply(msg) {
  const lowerMsg = msg.toLowerCase();
  const pkuTerms = ['pku', 'pusat kesihatan', 'klinik unimap', 'klinik'];
  const detailTerms = ['waktu', 'operasi', 'buka', 'tutup', 'jam', 'phone', 'telefon', 'nombor', 'alamat', 'lokasi'];
  if (pkuTerms.some(term => lowerMsg.includes(term)) && detailTerms.some(term => lowerMsg.includes(term))) {
    return PKU_INFO_RESPONSE[currentLang] || PKU_INFO_RESPONSE.ms;
  }
  return null;
}

function getLibraryBookingReply(msg) {
  const lowerMsg = msg.toLowerCase();
  const bookingTerms = ['book', 'booking', 'tempah', 'reserve', 'reservation'];
  const placeTerms = ['digital hub', 'hub digital', 'libcal', 'discussion room', 'bilik perbincangan', 'bilik library', 'library', 'perpustakaan', 'carrel room', 'learning space'];
  if (bookingTerms.some(term => lowerMsg.includes(term)) && placeTerms.some(term => lowerMsg.includes(term))) {
    return LIBRARY_BOOKING_RESPONSE[currentLang] || LIBRARY_BOOKING_RESPONSE.ms;
  }
  return null;
}

function getFacultyCodeReply(msg) {
  const lowerMsg = msg.toLowerCase();
  const meaningTerms = ['apa itu', 'apa tu', 'tu apa', 'itu apa', 'maksud', 'singkatan', 'stands for', 'what is', 'what does'];
  if (!meaningTerms.some(term => lowerMsg.includes(term))) return null;

  const responses = FACULTY_CODE_RESPONSES[currentLang] || FACULTY_CODE_RESPONSES.ms;
  const facultyCodes = Object.keys(responses).sort((a, b) => b.length - a.length);
  for (const code of facultyCodes) {
    const pattern = new RegExp(`(^|[^a-z0-9])${code}([^a-z0-9]|$)`, 'i');
    if (pattern.test(lowerMsg)) {
      return responses[code];
    }
  }

  return null;
}

function getFacultyLocationReply(msg) {
  const lowerMsg = msg.toLowerCase();
  const locationTerms = ['mana', 'kat mana', 'di mana', 'lokasi', 'location', 'where', 'jarak', 'distance'];
  if (!locationTerms.some(term => lowerMsg.includes(term))) return null;

  const responses = FACULTY_LOCATION_RESPONSES[currentLang] || FACULTY_LOCATION_RESPONSES.ms;
  const facultyCodes = Object.keys(responses).sort((a, b) => b.length - a.length);
  for (const code of facultyCodes) {
    const pattern = new RegExp(`(^|[^a-z0-9])${code}([^a-z0-9]|$)`, 'i');
    if (pattern.test(lowerMsg)) {
      return responses[code];
    }
  }

  return null;
}

function getKeywordBotResponse(msg) {
  const unimapIntroReply = getUnimapIntroReply(msg);
  if (unimapIntroReply) return unimapIntroReply;

  const perlisMallReply = getPerlisMallReply(msg);
  if (perlisMallReply) return perlisMallReply;

  const collegeLocationReply = getCollegeLocationReply(msg);
  if (collegeLocationReply) return collegeLocationReply;

  const nearbyFacilitiesReply = getNearbyFacilitiesReply(msg);
  if (nearbyFacilitiesReply) return nearbyFacilitiesReply;

  const facultyDeanReply = getFacultyDeanReply(msg);
  if (facultyDeanReply) return facultyDeanReply;

  const pkuInfoReply = getPkuInfoReply(msg);
  if (pkuInfoReply) return pkuInfoReply;

  const libraryBookingReply = getLibraryBookingReply(msg);
  if (libraryBookingReply) return libraryBookingReply;

  const facultyCodeReply = getFacultyCodeReply(msg);
  if (facultyCodeReply) return facultyCodeReply;

  const facultyReply = getFacultyLocationReply(msg);
  if (facultyReply) return facultyReply;

  const lowerMsg = msg.toLowerCase();
  const responses = CHATBOT_RESPONSES[currentLang];
  let bestMatch = null;

  for (const item of responses) {
    for (const key of item.keywords) {
      if (lowerMsg.includes(key)) {
        const score = key.length + item.keywords.length;
        if (!bestMatch || score > bestMatch.score) {
          bestMatch = { reply: item.reply, score };
        }
      }
    }
  }

  return bestMatch? bestMatch.reply : null;
}

function getBotResponseFallback(msg) {
  const keywordReply = getKeywordBotResponse(msg);
  if (keywordReply) return keywordReply;
  return t('bot_default_reply');
}

async function getAIResponse(userMessage, kbResults) {
  let context = '';
  if (kbResults && kbResults.length > 0) {
    context = currentLang === 'ms'
      ? 'Maklumat daripada Knowledge Base UniMAP:\n'
      : 'Information from the UniMAP Knowledge Base:\n';

    kbResults.slice(0, 5).forEach((result, index) => {
      context += `${index + 1}. ${result.title || 'UniMAP Info'}: ${result.content}\n`;
    });
  }

  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message: userMessage,
        context,
        lang: currentLang
      })
    });

    if (!response.ok) {
      throw new Error(`Chat API error: ${response.status}`);
    }

    const data = await response.json();
    if (data.answer) return data.answer;
  } catch (err) {
    console.warn('Chat API unavailable, using local fallback.', err);
  }

  if (kbResults && kbResults.length > 0) return kbResults[0].content;
  return getBotResponseFallback(userMessage);
}

async function sendMessage() {
  const input = document.getElementById('userInput');
  if (!input) return;

  const message = input.value.trim();
  if (!message) return;

  appendChatMessage(message, 'user');
  input.value = '';
  input.disabled = true;

  const indicator = showTypingIndicator();
  const typingStartedAt = Date.now();
  if (knowledgeBaseLoadPromise) {
    await knowledgeBaseLoadPromise;
  }

  const kbResults = searchKnowledgeBase(message, 5);
  const keywordReply = getKeywordBotResponse(message);

  if (keywordReply) {
    await hideTypingIndicator(indicator, typingStartedAt);
    appendChatMessage(keywordReply, 'bot');
    input.disabled = false;
    input.focus();
    return;
  }

  if (kbResults.length > 0 && kbResults[0].source === 'manual') {
    await hideTypingIndicator(indicator, typingStartedAt);
    appendChatMessage(kbResults[0].content, 'bot', kbResults);
    input.disabled = false;
    input.focus();
    return;
  }

  // Use OpenRouter AI for smarter responses
  try {
    const aiResponse = await getAIResponse(message, kbResults);
    await hideTypingIndicator(indicator, typingStartedAt);
    appendChatMessage(aiResponse, 'bot', kbResults);
  } catch (err) {
    await hideTypingIndicator(indicator, typingStartedAt);
    // Fallback to local KB response
    if (kbResults.length > 0) {
      let answer = kbResults[0].content;
      if (kbResults[0].title) {
        answer = `**${kbResults[0].title}**: ${answer}`;
      }
      appendChatMessage(answer, 'bot', kbResults);
    } else {
      const fallback = getBotResponseFallback(message);
      appendChatMessage(fallback, 'bot');
    }
  }

  input.disabled = false;
  input.focus();
}

/* ============================================
   GLOBAL SEARCH
   ============================================ */

function initGlobalSearch() {
  const searchBtn = document.getElementById('globalSearchBtn');
  const closeBtn = document.getElementById('searchCloseBtn');
  const overlay = document.getElementById('searchOverlay');
  const input = document.getElementById('globalSearchInput');
  const resultsList = document.getElementById('searchResults');

  if (searchBtn) {
    searchBtn.addEventListener('click', () => {
      openSearchOverlay();
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      closeSearchOverlay();
    });
  }

  if (input) {
    input.addEventListener('input', debounce(performGlobalSearch, 250));
  }

  // Keyboard navigation for results
  if (input && resultsList) {
    input.addEventListener('keydown', (e) => {
      const items = resultsList.querySelectorAll('li');
      if (items.length === 0) return;

      const currentIndex = Array.from(items).findIndex(
        item => item.getAttribute('aria-selected') === 'true'
      );

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        const nextIndex = currentIndex < items.length - 1? currentIndex + 1 : 0;
        updateSelectedItem(items, nextIndex);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        const prevIndex = currentIndex > 0? currentIndex - 1 : items.length - 1;
        updateSelectedItem(items, prevIndex);
      } else if (e.key === 'Enter') {
        if (currentIndex >= 0 && items[currentIndex]) {
          items[currentIndex].click();
        }
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay && overlay.classList.contains('search-overlay--visible')) {
      closeSearchOverlay();
    }
  });

  // Click outside to close
  if (overlay) {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeSearchOverlay();
    });
  }
}

function updateSelectedItem(items, index) {
  items.forEach((item, i) => {
    item.setAttribute('aria-selected', i === index? 'true' : 'false');
  });
  items[index]?.scrollIntoView({ block: 'nearest' });
}

function openSearchOverlay() {
  const overlay = document.getElementById('searchOverlay');
  const input = document.getElementById('globalSearchInput');

  if (overlay) {
    overlay.classList.add('search-overlay--visible');
    overlay.hidden = false;
  }
  if (input) {
    input.value = '';
    setTimeout(() => input.focus(), 100);
  }

  const results = document.getElementById('searchResults');
  if (results) results.innerHTML = '';
}

function closeSearchOverlay() {
  const overlay = document.getElementById('searchOverlay');
  if (overlay) {
    overlay.classList.remove('search-overlay--visible');
    setTimeout(() => { overlay.hidden = true; }, 300);
  }
}

function performGlobalSearch() {
  const input = document.getElementById('globalSearchInput');
  const resultsList = document.getElementById('searchResults');

  if (!input ||!resultsList) return;

  const query = input.value.toLowerCase().trim();
  resultsList.innerHTML = '';

  if (query.length < 2) return;

  // Build search index dynamically based on current language
  const searchIndex = [
    { section: 'peta', text: 'peta map kampus college', label: t('map_title') },
    { section: 'tips', text: 'tips academic life social money kewangan', label: t('tips_title') },
    { section: 'kemudahan', text: 'facilities library perpustakaan sport sukan dewan lake', label: t('fac_title') },
    { section: 'kursus', text: 'course panduan fakulti program syarat kemasukan diploma ijazah sarjana muda fkta fkten fkte fktk fktm fpk fkc upu', label: t('crs_title') },
    { section: 'kewangan', text: 'finance bajet budget calculator', label: t('fin_title') },
    { section: 'faq', text: 'faq questions soalan lazim', label: t('faq_title') },
    { section: 'makanan', text: 'makanan food cafe cafeteria makan warong', label: t('food_title') },
    { section: 'perkhidmatan', text: 'perkhidmatan services telefon contact pejabat', label: t('srv_title') }
  ];

  const matches = searchIndex.filter(item =>
    item.text.toLowerCase().includes(query) || item.label.toLowerCase().includes(query)
  );

  if (matches.length === 0) {
    const li = document.createElement('li');
    li.textContent = t('search_no_res');
    li.style.color = 'var(--text-muted)';
    li.style.cursor = 'default';
    li.style.pointerEvents = 'none';
    resultsList.appendChild(li);
    return;
  }

  matches.forEach((match, i) => {
    const li = document.createElement('li');
    li.setAttribute('role', 'option');
    li.style.animationDelay = `${i * 0.05}s`;
    if (i === 0) li.setAttribute('aria-selected', 'true');
    li.innerHTML = `
      <i data-lucide="search" style="width: 18px; height: 18px; color: var(--primary-light); flex-shrink: 0;"></i>
      <span>${escapeHTML(match.label)}</span>
    `;
    li.addEventListener('click', () => {
      navigateTo(match.section);
      closeSearchOverlay();
    });
    resultsList.appendChild(li);
  });
  
  updateIcons();
}

/* ============================================
   TOAST NOTIFICATIONS
   ============================================ */
function showToast(message, type = 'info', duration = 3000) {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast${type? ` toast--${type}` : ''}`;

  // Icon mapping
  const iconName = type === 'success'? 'check-circle'
    : type === 'danger'? 'alert-circle'
    : type === 'warning'? 'alert-triangle'
    : 'info';

  toast.innerHTML = `
    <i data-lucide="${iconName}" class="toast__icon"></i>
    <span class="toast__text">${escapeHTML(message)}</span>
    <button class="toast__dismiss" aria-label="Tutup">
      <i data-lucide="x"></i>
    </button>
    <div class="toast__progress"><div class="toast__progress-bar"></div></div>
  `;

  const dismissBtn = toast.querySelector('.toast__dismiss');
  dismissBtn.addEventListener('click', () => removeToast(toast));

  container.appendChild(toast);
  updateIcons();

  const timer = setTimeout(() => removeToast(toast), duration);
  toast._timer = timer;
}

function removeToast(toast) {
  clearTimeout(toast._timer);
  if (!toast.classList.contains('toast--removing')) {
    toast.classList.add('toast--removing');
    setTimeout(() => {
      if (toast.parentNode) toast.remove();
    }, 250);
  }
}

/* ============================================
   UTILITY FUNCTIONS
   ============================================ */

function debounce(fn, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

function escapeHTML(str) {
  const div = document.createElement('div');
  div.appendChild(document.createTextNode(str));
  return div.innerHTML;
}

/* ============================================
   AUTHENTICATION
   ============================================ */

function getUsers() {
  try {
    return JSON.parse(localStorage.getItem('unimap_users')) || {};
  } catch {
    return {};
  }
}

function saveUsers(users) {
  localStorage.setItem('unimap_users', JSON.stringify(users));
}

function hashPassword(pw) {
  let hash = 0;
  for (let i = 0; i < pw.length; i++) {
    const char = pw.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash |= 0;
  }
  return 'h_' + Math.abs(hash).toString(36) + '_' + btoa(pw).slice(0, 8);
}

function isAuthenticated() {
  return!!localStorage.getItem('unimap_session');
}

function getSession() {
  try {
    return JSON.parse(localStorage.getItem('unimap_session'));
  } catch {
    return null;
  }
}

function updateAuthUI(loggedIn) {
  const drawerUser = document.getElementById('drawerUser');
  const drawerUserName = document.getElementById('drawerUserName');
  const drawerLogoutBtn = document.getElementById('drawerLogoutBtn');
  const bottomNav = document.querySelector('.bottom-nav');

  if (loggedIn) {
    const session = getSession();
    if (drawerUser) drawerUser.hidden = false;
    if (drawerUserName && session) drawerUserName.textContent = session.name;
    if (drawerLogoutBtn) drawerLogoutBtn.hidden = false;
    if (bottomNav) bottomNav.style.display = 'flex';
    // Update menu hero user info
    initMenuHero();
  } else {
    if (drawerUser) drawerUser.hidden = true;
    if (drawerLogoutBtn) drawerLogoutBtn.hidden = true;
    const currentSection = document.querySelector('.section--active');
    if (currentSection) {
      const isAuth = ['home', 'login', 'daftar'].includes(currentSection.id);
      if (bottomNav) bottomNav.style.display = isAuth? 'none' : 'flex';
    }
  }
}

function initAuth() {
  const registerForm = document.getElementById('registerForm');
  const loginForm = document.getElementById('loginForm');
  const drawerLogoutBtn = document.getElementById('drawerLogoutBtn');

  if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      handleRegister();
    });
  }

  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      handleLogin();
    });
  }

  if (drawerLogoutBtn) {
    drawerLogoutBtn.addEventListener('click', handleLogout);
  }

  document.querySelectorAll('.input-toggle-password').forEach(btn => {
    btn.addEventListener('click', () => {
      const wrap = btn.closest('.input-wrap');
      const input = wrap.querySelector('input');
      const icon = btn.querySelector('[data-lucide]');
      if (input.type === 'password') {
        input.type = 'text';
        icon.setAttribute('data-lucide', 'eye-off');
      } else {
        input.type = 'password';
        icon.setAttribute('data-lucide', 'eye');
      }
      updateIcons();
    });
  });
}

function showAuthError(fieldId, message) {
  const errorEl = document.getElementById(fieldId);
  const inputEl = document.getElementById(fieldId.replace('Error', ''));
  if (errorEl) {
    errorEl.textContent = message;
    errorEl.hidden = false;
  }
  if (inputEl) {
    inputEl.classList.add('form-input--error');
  }
}

function clearAuthErrors() {
  document.querySelectorAll('.form-error').forEach(el => {
    el.hidden = true;
    el.textContent = '';
  });
  document.querySelectorAll('.form-input--error').forEach(el => {
    el.classList.remove('form-input--error');
  });
}

function handleRegister() {
  clearAuthErrors();

  const name = document.getElementById('regName').value.trim();
  const email = document.getElementById('regEmail').value.trim().toLowerCase();
  const password = document.getElementById('regPassword').value;
  const confirmPassword = document.getElementById('regConfirmPassword').value;

  let hasError = false;

  if (!name) {
    showAuthError('regNameError', t('auth_err_name'));
    hasError = true;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email ||!emailRegex.test(email)) {
    showAuthError('regEmailError', t('auth_err_email'));
    hasError = true;
  }

  if (password.length < 6) {
    showAuthError('regPasswordError', t('auth_err_password'));
    hasError = true;
  }

  if (password!== confirmPassword) {
    showAuthError('regConfirmPasswordError', t('auth_err_confirm'));
    hasError = true;
  }

  if (hasError) return;

  const users = getUsers();
  if (users[email]) {
    showAuthError('regEmailError', t('auth_err_exists'));
    return;
  }

  users[email] = {
    name: name,
    password: hashPassword(password),
    createdAt: new Date().toISOString()
  };
  saveUsers(users);

  // Auto-login after registration
  localStorage.setItem('unimap_session', JSON.stringify({
    email: email,
    name: name,
    loggedInAt: new Date().toISOString()
  }));

  document.getElementById('registerForm').reset();
  clearAuthErrors();
  updateAuthUI(true);
  showToast(t('auth_success_register'), 'success');
  navigateTo('menu');
}

function handleLogin() {
  clearAuthErrors();

  const email = document.getElementById('loginEmail').value.trim().toLowerCase();
  const password = document.getElementById('loginPassword').value;

  let hasError = false;

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email ||!emailRegex.test(email)) {
    showAuthError('loginEmailError', t('auth_err_email'));
    hasError = true;
  }

  if (!password) {
    showAuthError('loginPasswordError', t('auth_err_password'));
    hasError = true;
  }

  if (hasError) return;

  const users = getUsers();
  const user = users[email];

  if (!user || user.password!== hashPassword(password)) {
    showAuthError('loginPasswordError', t('auth_err_login'));
    return;
  }

  localStorage.setItem('unimap_session', JSON.stringify({
    email: email,
    name: user.name,
    loggedInAt: new Date().toISOString()
  }));

  document.getElementById('loginForm').reset();
  clearAuthErrors();
  updateAuthUI(true);
  showToast(t('auth_success_login'), 'success');
  navigateTo('menu');
}

function handleLogout() {
  localStorage.removeItem('unimap_session');
  updateAuthUI(false);
  showToast(t('auth_logout'), 'warning');
  if (window.__closeDrawer) window.__closeDrawer();
  navigateTo('home');
}
