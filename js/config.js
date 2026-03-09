const USERS = {
    "berke": { pass: "dev2026", role: "developer", name: "Berke Kurnaz" }, 
    "admin": { pass: "han2026", role: "editor", name: "Site Editörü" }     
};

const i18n = {
    tr: {
        logo_han: "HAN", logo_bel: "BELEDİYESİ", nav_home: "Anasayfa", nav_district: "İlçemiz", nav_about: "Han Hakkında", nav_history: "Tarihçe",
        nav_muni: "Belediye", nav_mayor: "Belediye Başkanı", nav_team: "Kadromuz", nav_projects: "Projelerimiz", nav_mukhtars: "Muhtarlıklar", nav_contact: "İletişim", nav_tourism: "Turizm", nav_transport: "Ulaşım",
        mayor_subtitle: "BELEDİYE BAŞKANIMIZ", btn_bio: "Biyografi & Mesaj", title_news: "Haber & Duyurular", btn_all: "Tümünü Gör", 
        title_notices: "Resmi İlanlar", btn_archive: "Arşiv", archive_t1: "Haber ve İlan", archive_t2: "Arşivi", tab_news: "Tüm Haberler", tab_notices: "Tüm İlanlar",
        about_t1: "Han", about_t2: "Hakkında", about_desc: "Han, Eskişehir ilinin bir ilçesidir ve İç Anadolu Bölgesi'nde yer alır. Tarihi dokusu ve sakin yaşamıyla bilinir.", about_desc2: "Doğal güzellikleri ve tarihi kalıntılarıyla ziyaretçilerine eşsiz bir deneyim sunan Han, kültürel mirasına sahip çıkarak geleceğe güvenle bakmaktadır.",
        history_t1: "Han", history_t2: "Tarihçesi", history_desc1: "Han, Antik Çağ'da Frigya Epictetus (Küçük Frigya) olarak bilinen bölgenin sınırları içindedir.", history_desc2: "Osmanlı döneminde İpek Yolu üzerinde stratejik bir konaklama noktası olmuş, adını da burada inşa edilen görkemli \"Han\"dan almıştır.",
        projects_t1: "Belediye", projects_t2: "Projelerimiz", mayor_page_sub: "T.C. HAN BELEDİYE BAŞKANI",
        team_sub: "T.C. HAN BELEDİYESİ", team_t1: "İdari", team_t2: "Kadromuz", team_desc: "İlçemiz için özveriyle çalışan yönetim ekibimiz.",
        council_t1: "Belediye", council_t2: "Encümenleri", council_desc: "Belediyemizin karar alma organında görev yapan değerli üyelerimiz.",
        mukhtar_t1: "Mahalle", mukhtar_t2: "Muhtarlarımız", contact_t1: "Bize", contact_t2: "Ulaşın", contact_info_title: "İletişim Bilgileri",
        contact_addr: "Adres:", contact_tel: "Tel:", form_name: "Ad Soyad", form_msg: "Mesajınız", btn_send: "Mesaj Gönder",
        gallery_t1: "Foto", gallery_t2: "Galerisi", footer_rights: "© 2026 T.C. Han Belediyesi. Tüm Hakları Saklıdır.", footer_dev: "Geliştiren:",
        status_tamamlandi: "Tamamlandı", status_hazirlaniyor: "Hazırlanıyor", status_taslak: "Taslak Aşamasında",
        tourism_sub: "HAN'I KEŞFEDİN", tourism_t1: "Han'da", tourism_t2: "Turizm", tourism_desc: "İlçemizin tarihi ve doğal güzelliklerini keşfedin.",
        tourism_p1_title: "Han Yeraltı Şehri", tourism_p1_desc: "Bölgenin en büyüleyici yeraltı yerleşimlerinden biri olan Han Yeraltı Şehri, kayalara oyulmuş antik yaşamların izlerini taşıyor.",
        title_videos: "Belediyemizden Videolar", btn_all_videos: "Tüm Videolar", videos_main_title: "Video Gallery", videos_desc: "Belediyemizin tüm etkinlik ve tanıtım videoları.",
        btn_bus: "Otobüs Saatleri", btn_eskart: "ESKART Yükle", bus_title: "Otobüs Saatleri", route: "Güzergah", time: "Saat"
    },
    en: {
        logo_han: "HAN", logo_bel: "MUNICIPALITY", nav_home: "Home", nav_district: "District", nav_about: "About Han", nav_history: "History",
        nav_muni: "Municipality", nav_mayor: "The Mayor", nav_team: "Our Team", nav_projects: "Projects", nav_mukhtars: "Mukhtars", nav_contact: "Contact", nav_tourism: "Tourism", nav_transport: "Transportation",
        mayor_subtitle: "OUR MAYOR", btn_bio: "Biography & Message", title_news: "News & Announcements", btn_all: "See All", 
        title_notices: "Official Notices", btn_archive: "Archive", archive_t1: "News and Notice", archive_t2: "Archive", tab_news: "All News", tab_notices: "All Notices",
        about_t1: "About", about_t2: "Han", about_desc: "Han is a district of Eskişehir province located in the Central Anatolia Region. It is known for its historical texture and peaceful life.", about_desc2: "Offering a unique experience to its visitors with its natural beauties and historical ruins, Han looks to the future with confidence.",
        history_t1: "History of", history_t2: "Han", history_desc1: "Han is located within the borders of the region known as Phrygia Epictetus in Antiquity.", history_desc2: "During the Ottoman period, it became a strategic accommodation point on the Silk Road and took its name from the magnificent 'Han' (Inn) built here.",
        projects_t1: "Municipal", projects_t2: "Projects", mayor_page_sub: "MAYOR OF HAN MUNICIPALITY",
        team_sub: "HAN MUNICIPALITY", team_t1: "Administrative", team_t2: "Team", team_desc: "Our management team working with dedication for our district.",
        council_t1: "Municipal", council_t2: "Council", council_desc: "Valued members serving in the decision-making body of our municipality.",
        mukhtar_t1: "Neighborhood", mukhtar_t2: "Mukhtars", contact_t1: "Contact", contact_t2: "Us", contact_info_title: "Contact Information",
        contact_addr: "Address:", contact_tel: "Phone:", form_name: "Full Name", form_msg: "Your Message", btn_send: "Send Message",
        gallery_t1: "Photo", gallery_t2: "Gallery", footer_rights: "© 2026 Han Municipality. All Rights Reserved.", footer_dev: "Developed by:",
        status_tamamlandi: "Completed", status_hazirlaniyor: "In Progress", status_taslak: "Draft Phase",
        tourism_sub: "DISCOVER HAN", tourism_t1: "Tourism", tourism_t2: "in Han", tourism_desc: "Explore the historical and natural beauties of our district.",
        tourism_p1_title: "Han Underground City", tourism_p1_desc: "One of the most fascinating underground settlements in the region, the Han Underground City carries the traces of ancient lives carved into the rocks.",
        title_videos: "Videos from Our Municipality", btn_all_videos: "All Videos", videos_main_title: "Video Gallery", videos_desc: "All event and promotional videos of our municipality.",
        btn_bus: "Bus Schedules", btn_eskart: "Top up ESKART", bus_title: "Bus Schedules", route: "Route", time: "Time"
    }
};

let defaultData = {
    logs: [],
    tr: {
        baskan: { name: "Bekir Belceli", msg: "Han için canla başla çalışıyoruz.", bio: "Han ilçemizin kalkınması için göreve gelmiştir.", img: "https://www.han.bel.tr/images/kurumsal/baskan.jpeg" },
        kadro: [{id: 20, name: "Ahmet Yılmaz", title: "Belediye Başkan Yardımcısı", mail: "iletisim@han.bel.tr"}],
        encumen: [{id: 30, name: "Hasan Can", title: "Encümen Üyesi"}],
        slides: [{id: 1, title: "Tarihin Kalbi Han", desc: "İlçemizin eşsiz tarihi ve doğasını keşfedin.", link: "#tarihce", img: "https://picsum.photos/seed/han1/1600/600"}],
        duyurular: [{id: 3, title: "Yeni Sosyal Tesis İnşaatımız", img: "https://picsum.photos/seed/tesis/800/600", date: "24.02.2026", content: "Han ilçemize değer katacak yeni sosyal tesisimizin temelleri atıldı.", isSlider: false}],
        ilanlar: [{id: 10, title: "2026 Mart Meclis Toplantısı", date: "25.02.2026", content: "Toplantı saat 14:00'da.", img: "https://picsum.photos/seed/ilan1/800/1000"}],
        muhtarlar: [{id: 6, name: "Ahmet Yılmaz", mahalle: "Cumhuriyet", phone: "0222 621 00 01"}],
        galeri: [{id: 7, title: "Han Yeraltı Şehri", img: "https://picsum.photos/seed/yeralti/800/600"}],
        projeler: [{id: 11, title: "Modern Kapalı Pazar Yeri", status: "Tamamlandı", img: "https://picsum.photos/seed/proje1/800/600"}],
        videolar: [{id: 101, title: "Han İlçesi Genel Tanıtım", url: "https://www.youtube.com/watch?v=jNQXAC9IVRw", ytId: "jNQXAC9IVRw"}],
        ulasim: [{id: 1, route: "Eskişehir - Han Merkez", time: "08:00 | 15:00"}, {id: 2, route: "Han Merkez - Eskişehir", time: "10:00 | 17:00"}]
    },
    en: {
        baskan: { name: "Bekir Belceli", msg: "We work wholeheartedly for Han.", bio: "He took office for the development of our Han district.", img: "https://www.han.bel.tr/images/kurumsal/baskan.jpeg" },
        kadro: [{id: 20, name: "Ahmet Yılmaz", title: "Deputy Mayor", mail: "iletisim@han.bel.tr"}],
        encumen: [{id: 30, name: "Hasan Can", title: "Council Member"}],
        slides: [{id: 1, title: "Heart of History Han", desc: "Discover the unique history of our district.", link: "#tourism", img: "https://picsum.photos/seed/han1/1600/600"}],
        duyurular: [{id: 3, title: "New Social Facility Construction", img: "https://picsum.photos/seed/tesis/800/600", date: "24.02.2026", content: "The foundation of our new social facility has been laid.", isSlider: false}],
        ilanlar: [{id: 10, title: "2026 March Council Meeting", date: "25.02.2026", content: "The meeting will be held at 14:00.", img: "https://picsum.photos/seed/ilan1/800/1000"}],
        muhtarlar: [{id: 6, name: "Ahmet Yılmaz", mahalle: "Cumhuriyet", phone: "0222 621 00 01"}],
        galeri: [{id: 7, title: "Han Underground City", img: "https://picsum.photos/seed/yeralti/800/600"}],
        projeler: [{id: 11, title: "Modern Indoor Marketplace", status: "Tamamlandı", img: "https://picsum.photos/seed/proje1/800/600"}],
        videolar: [{id: 101, title: "Han District General Overview", url: "https://www.youtube.com/watch?v=jNQXAC9IVRw", ytId: "jNQXAC9IVRw"}],
        ulasim: [{id: 1, route: "Eskişehir - Han Center", time: "08:00 | 15:00"}, {id: 2, route: "Han Center - Eskişehir", time: "10:00 | 17:00"}]
    }
};