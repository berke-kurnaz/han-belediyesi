// ==========================================
// 1. KULLANICI ROLLERİ VE GÜVENLİK
// ==========================================
const USERS = {
    "berke": { pass: "dev2026", role: "developer", name: "Berke Kurnaz" }, 
    "admin": { pass: "han2026", role: "editor", name: "Site Editörü" }     
};

let editState = { slayt: null, icerik: null, muhtar: null, galeri: null, proje: null, ekip: null, video: null, ulasim: null };
let isPreviewing = false;
let currentUserIP = "Yükleniyor..."; 
let currentPages = { arsivDuyuru: 1, arsivIlan: 1, fotoArsiv: 1, videoArsiv: 1 };
const PAGE_LIMITS = { arsivDuyuru: 9, arsivIlan: 10, fotoArsiv: 9, videoArsiv: 9 };

// --- HIZLI BİLDİRİM (TOAST) SİSTEMİ ---
// SweetAlert2'nin bekleme yapmayan, sağ üstte çıkıp kaybolan hızlı versiyonu
const Toast = typeof Swal !== 'undefined' ? Swal.mixin({
    toast: true, position: 'top-end', showConfirmButton: false, timer: 1500, timerProgressBar: true
}) : null;

function showToast(icon, title) {
    if(Toast) Toast.fire({ icon: icon, title: title });
    else alert(title);
}

// ==========================================
// 2. DİL VE VERİ YAPISI
// ==========================================
const i18n = {
    tr: {
        logo_han: "HAN", logo_bel: "BELEDİYESİ", nav_home: "Anasayfa", nav_district: "İlçemiz", nav_about: "Han Hakkında", nav_history: "Tarihçe",
        nav_muni: "Belediye", nav_mayor: "Belediye Başkanı", nav_team: "Kadromuz", nav_projects: "Projelerimiz", nav_mukhtars: "Muhtarlıklar", nav_contact: "İletişim", nav_tourism: "Turizm", nav_transport: "Ulaşım",
        mayor_subtitle: "BELEDİYE BAŞKANIMIZ", btn_bio: "Biyografi & Mesaj", title_news: "Haber & Duyurular", btn_all: "Tümünü Gör", 
        title_notices: "Resmi İlanlar", btn_archive: "Arşiv", archive_t1: "Haber ve İlan", archive_t2: "Arşivi", tab_news: "Tüm Haberler", tab_notices: "Tüm İlanlar",
        about_t1: "Han", about_t2: "Hakkında", about_desc: "Han, Eskişehir ilinin bir ilçesidir ve İç Anadolu Bölgesi'nde yer alır. Tarihi dokusu ve sakin yaşamıyla bilinir.", about_desc2: "Doğal güzellikleri ve tarihi kalıntılarıyla ziyaretçilerine eşsiz bir deneyim sunan Han, kültürel mirasına sahip çıkarak geleceğe güvenle bakmaktadır.",
        history_t1: "Han", history_t2: "Tarihçesi", history_desc1: "Han, Antik Çağ'da Frigya Epictetus olarak bilinen bölgenin sınırları içindedir.", history_desc2: "Osmanlı döneminde İpek Yolu üzerinde stratejik bir konaklama noktası olmuş, adını da burada inşa edilen görkemli \"Han\"dan almıştır.",
        projects_t1: "Belediye", projects_t2: "Projelerimiz", mayor_page_sub: "T.C. HAN BELEDİYE BAŞKANI",
        team_sub: "T.C. HAN BELEDİYESİ", team_t1: "İdari", team_t2: "Kadromuz", team_desc: "İlçemiz için özveriyle çalışan yönetim ekibimiz.",
        council_t1: "Belediye", council_t2: "Encümenleri", council_desc: "Belediyemizin karar alma organında görev yapan değerli üyelerimiz.",
        mukhtar_t1: "Mahalle", mukhtar_t2: "Muhtarlarımız", contact_t1: "Bize", contact_t2: "Ulaşın", contact_info_title: "İletişim Bilgileri",
        contact_addr: "Adres:", contact_tel: "Tel:", form_name: "Ad Soyad", form_msg: "Mesajınız", btn_send: "Mesaj Gönder",
        gallery_t1: "Foto", gallery_t2: "Galerisi", footer_rights: "© 2026 T.C. Han Belediyesi. Tüm Hakları Saklıdır.", footer_dev: "Geliştiren:",
        status_tamamlandi: "Tamamlandı", status_hazirlaniyor: "Hazırlanıyor", status_taslak: "Taslak Aşamasında",
        tourism_sub: "HAN'I KEŞFEDİN", tourism_t1: "Han'da", tourism_t2: "Turizm", tourism_desc: "İlçemizin tarihi ve doğal güzelliklerini keşfedin.",
        tourism_p1_title: "Han Yeraltı Şehri", tourism_p1_desc: "Bölgenin en büyüleyici yeraltı yerleşimlerinden biri olan Han Yeraltı Şehri, kayalara oyulmuş antik yaşamların izlerini taşıyor.",
        title_videos: "Belediyemizden Videolar", btn_all_videos: "Tüm Videolar", videos_main_title: "Video Galeri", videos_desc: "Belediyemizin tüm etkinlik ve tanıtım videoları.",
        btn_bus: "Otobüs Saatleri", btn_eskart: "ESKART Yükle", bus_title: "Otobüs Saatleri", route: "Güzergah", time: "Saat",
        btn_all_photos: "Tüm Fotoğraflar", photo_archive_title: "Fotoğraf Arşivi", photo_archive_desc: "Belediyemizin tüm etkinlik ve tarih kareleri."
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
        btn_bus: "Bus Schedules", btn_eskart: "Top up ESKART", bus_title: "Bus Schedules", route: "Route", time: "Time",
        btn_all_photos: "All Photos", photo_archive_title: "Photo Archive", photo_archive_desc: "All event and historical frames of our municipality."
    }
};

let currentLang = localStorage.getItem('han_lang') || 'tr';

window.setLanguage = function(lang) {
    currentLang = lang; localStorage.setItem('han_lang', lang);
    const selector = document.getElementById('langSelector'); if(selector) selector.innerHTML = `<i class="fas fa-globe me-1"></i> ${lang.toUpperCase()}`;
    const adminLangTr = document.getElementById('btn-lang-tr'); const adminLangEn = document.getElementById('btn-lang-en');
    if (adminLangTr && adminLangEn) { adminLangTr.checked = (lang === 'tr'); adminLangEn.checked = (lang === 'en'); }
    if(lang === 'en') { if(document.getElementById('nav-item-projects')) document.getElementById('nav-item-projects').style.display = 'none'; if(document.getElementById('nav-item-mukhtars')) document.getElementById('nav-item-mukhtars').style.display = 'none'; if(document.getElementById('nav-item-tourism')) document.getElementById('nav-item-tourism').style.display = 'block'; } else { if(document.getElementById('nav-item-projects')) document.getElementById('nav-item-projects').style.display = 'block'; if(document.getElementById('nav-item-mukhtars')) document.getElementById('nav-item-mukhtars').style.display = 'block'; if(document.getElementById('nav-item-tourism')) document.getElementById('nav-item-tourism').style.display = 'none'; }
    document.querySelectorAll('[data-i18n]').forEach(el => { const key = el.getAttribute('data-i18n'); if(i18n[lang][key]) el.innerHTML = i18n[lang][key]; });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => { const key = el.getAttribute('data-i18n-placeholder'); if(i18n[lang][key]) el.placeholder = i18n[lang][key]; });
    let visiblePage = Array.from(document.querySelectorAll('main, section')).find(el => !el.classList.contains('d-none'))?.id;
    if(lang === 'en' && (visiblePage === 'projelerPage' || visiblePage === 'muhtarPage')) showPage('home', false);
    if(lang === 'tr' && visiblePage === 'tourismPage') showPage('home', false);
    const langIndicator = document.getElementById('admin-lang-indicator'); if(langIndicator) langIndicator.innerText = lang.toUpperCase();
    if(sessionStorage.getItem('han_session') === 'active') { 
        editState = { slayt: null, icerik: null, muhtar: null, galeri: null, proje: null, ekip: null, video: null, ulasim: null };
        document.querySelectorAll('button[id^="btn-add-"]').forEach(b => b.innerHTML = b.innerHTML.includes('fa-youtube') ? '<i class="fab fa-youtube"></i> Ekle' : '<i class="fas fa-plus"></i> Ekle');
        document.querySelectorAll('.adm-section input[type="text"], .adm-section textarea').forEach(i => i.value = "");
        loadAdminData(); renderAdminLists(); 
    }
    render(); 
}

let defaultData = {
    logs: [],
    tr: {
        baskan: { name: "Bekir Belceli", msg: "Han için canla başla çalışıyoruz.", bio: "Han ilçemizin kalkınması için göreve gelmiştir.", img: "https://www.han.bel.tr/images/kurumsal/baskan.jpeg" },
        ulasim: [ { id: 101, route: "Eskişehir Otogar - Han Merkez", time: "08:00 | 15:00", desc: "Hafta içi her gün seferimiz vardır." }, { id: 102, route: "Han Merkez - Eskişehir Otogar", time: "10:00 | 17:00", desc: "Hafta sonu saatleri değişkenlik gösterebilir." } ],
        kadro: [{id: 20, name: "Ahmet Yılmaz", title: "Belediye Başkan Yardımcısı", mail: "iletisim@han.bel.tr"}], encumen: [{id: 30, name: "Hasan Can", title: "Encümen Üyesi"}],
        slides: [{id: 1, title: "Tarihin Kalbi Han", desc: "İlçemizin eşsiz tarihi ve doğasını keşfedin.", link: "#tarihce", img: "https://picsum.photos/seed/han1/1600/600"}],
        duyurular: [{id: 3, title: "Yeni Sosyal Tesis İnşaatımız", img: "https://picsum.photos/seed/tesis/800/600", date: "24.02.2026", content: "Han ilçemize değer katacak yeni sosyal tesisimizin temelleri atıldı.", isSlider: false}],
        ilanlar: [{id: 10, title: "2026 Mart Meclis Toplantısı", date: "25.02.2026", content: "Toplantı saat 14:00'da.", img: "https://picsum.photos/seed/ilan1/800/1000"}],
        muhtarlar: [{id: 6, name: "Ahmet Yılmaz", mahalle: "Cumhuriyet", phone: "0222 621 00 01"}], galeri: [{id: 7, title: "Han Yeraltı Şehri", img: "https://picsum.photos/seed/yeralti/800/600"}],
        projeler: [{id: 11, title: "Modern Kapalı Pazar Yeri", status: "Tamamlandı", img: "https://picsum.photos/seed/proje1/800/600"}], videolar: [{id: 101, title: "Han İlçesi Genel Tanıtım", url: "https://www.youtube.com/watch?v=jNQXAC9IVRw", ytId: "jNQXAC9IVRw"}]
    },
    en: {
        baskan: { name: "Bekir Belceli", msg: "We work wholeheartedly for Han.", bio: "He took office for the development of our Han district.", img: "https://www.han.bel.tr/images/kurumsal/baskan.jpeg" },
        ulasim: [ { id: 101, route: "Eskisehir Bus Station - Han Center", time: "08:00 | 15:00", desc: "Available every weekday." }, { id: 102, route: "Han Center - Eskisehir Bus Station", time: "10:00 | 17:00", desc: "Weekend schedules may vary." } ],
        kadro: [{id: 20, name: "Ahmet Yılmaz", title: "Deputy Mayor", mail: "iletisim@han.bel.tr"}], encumen: [{id: 30, name: "Hasan Can", title: "Council Member"}],
        slides: [{id: 1, title: "Heart of History Han", desc: "Discover the unique history of our district.", link: "#tourism", img: "https://picsum.photos/seed/han1/1600/600"}],
        duyurular: [{id: 3, title: "New Social Facility Construction", img: "https://picsum.photos/seed/tesis/800/600", date: "24.02.2026", content: "The foundation of our new social facility has been laid.", isSlider: false}],
        ilanlar: [{id: 10, title: "2026 March Council Meeting", date: "25.02.2026", content: "The meeting will be held at 14:00.", img: "https://picsum.photos/seed/ilan1/800/1000"}],
        muhtarlar: [{id: 6, name: "Ahmet Yılmaz", mahalle: "Cumhuriyet", phone: "0222 621 00 01"}], galeri: [{id: 7, title: "Han Underground City", img: "https://picsum.photos/seed/yeralti/800/600"}],
        projeler: [{id: 11, title: "Modern Indoor Marketplace", status: "Tamamlandı", img: "https://picsum.photos/seed/proje1/800/600"}], videolar: [{id: 101, title: "Han District General Overview", url: "https://www.youtube.com/watch?v=jNQXAC9IVRw", ytId: "jNQXAC9IVRw"}]
    }
};

let data;
try {
    let stored = JSON.parse(localStorage.getItem('han_bel_db'));
    if (stored && !stored.tr) { data = { tr: stored, en: defaultData.en, logs: stored.logs || [] }; } else if (stored) { data = stored; } else { data = defaultData; }
    if(!data.logs) data.logs = []; 
    ['tr', 'en'].forEach(l => {
        if(!data[l].ulasim) data[l].ulasim = [...defaultData[l].ulasim]; if(!data[l].projeler) data[l].projeler = [...defaultData[l].projeler];
        if(!data[l].kadro) data[l].kadro = [...defaultData[l].kadro]; if(!data[l].encumen) data[l].encumen = [...defaultData[l].encumen];
        if(!data[l].videolar) data[l].videolar = [...defaultData[l].videolar]; if(!data[l].slides || data[l].slides.length === 0) data[l].slides = [...defaultData[l].slides];
        if(!data[l].duyurular) data[l].duyurular = []; if(!data[l].ilanlar) data[l].ilanlar = [];
        if(!data[l].muhtarlar) data[l].muhtarlar = []; if(!data[l].galeri) data[l].galeri = []; if(!data[l].baskan) data[l].baskan = defaultData[l].baskan;
    });
} catch(e) { data = defaultData; }

// --- IP & LOGS ---
async function fetchUserIP() { try { const response = await fetch('https://api.ipify.org?format=json'); const result = await response.json(); currentUserIP = result.ip; } catch (e) { currentUserIP = "Bilinmiyor"; } }

window.addLog = function(action, detail) {
    try {
        if(!data.logs) data.logs = []; const username = sessionStorage.getItem('han_user') || 'Otomasyon'; const role = sessionStorage.getItem('han_role') || 'Sistem';
        const userObj = USERS[username]; const displayName = userObj ? userObj.name : username; const dateStr = new Date().toLocaleString('tr-TR');
        data.logs.unshift({ id: Date.now(), user: displayName, role: role.toUpperCase(), ip: currentUserIP, action: action, detail: detail, date: dateStr });
        if(data.logs.length > 200) data.logs.pop(); localStorage.setItem('han_bel_db', JSON.stringify(data));
    } catch (e) { console.error(e); }
}

function verifyDeveloperAccess() {
    if (sessionStorage.getItem('han_role') !== 'developer') { if (typeof Swal !== 'undefined') Swal.fire('Erişim Reddedildi', 'Bu yetki sadece Geliştirici (Developer) hesabına aittir.', 'error'); return false; } return true;
}

window.clearLogs = function() {
    if (!verifyDeveloperAccess()) return;
    if (typeof Swal !== 'undefined') {
        Swal.fire({ title: 'Emin misiniz?', text: "Tüm sistem log geçmişini sileceksiniz!", icon: 'warning', showCancelButton: true, confirmButtonColor: '#d33', cancelButtonColor: '#3085d6', confirmButtonText: 'Evet, Temizle!', cancelButtonText: 'İptal'
        }).then((result) => { if (result.isConfirmed) { data.logs = []; addLog('Temizleme', 'Developer tarafından tüm sistem logları sıfırlandı.'); save(); showToast('success', 'Log kayıtları temizlendi.'); } });
    } else { if(confirm('Emin misiniz?')) { data.logs = []; addLog('Temizleme', 'Tüm loglar sıfırlandı.'); save(); } }
}

// DASHBOARD STATS
window.updateDevStats = function() {
    const storageStr = localStorage.getItem('han_bel_db') || ''; const kb = (storageStr.length / 1024).toFixed(2);
    if(document.getElementById('dev-storage-usage')) document.getElementById('dev-storage-usage').innerText = kb + ' KB / 5000 KB';
    if(document.getElementById('dash-mem')) document.getElementById('dash-mem').innerText = kb + ' KB';
    if(document.getElementById('dev-news-count')) document.getElementById('dev-news-count').innerText = data[currentLang].duyurular.length;
    if(document.getElementById('dash-news')) document.getElementById('dash-news').innerText = data[currentLang].duyurular.length;
    if(document.getElementById('dev-notice-count')) document.getElementById('dev-notice-count').innerText = data[currentLang].ilanlar.length;
    if(document.getElementById('dash-proj')) document.getElementById('dash-proj').innerText = data[currentLang].projeler.length;
    if(document.getElementById('dash-foto')) document.getElementById('dash-foto').innerText = data[currentLang].galeri.length;
    if(document.getElementById('dev-ip-address')) document.getElementById('dev-ip-address').innerText = currentUserIP;
    if(document.getElementById('dash-ip')) document.getElementById('dash-ip').innerText = currentUserIP;
}

window.exportDatabase = function() {
    if (!verifyDeveloperAccess()) return;
    addLog('Yedekleme', 'Veritabanı yedeği bilgisayara indirildi.');
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(data));
    const downloadAnchorNode = document.createElement('a'); downloadAnchorNode.setAttribute("href", dataStr); downloadAnchorNode.setAttribute("download", "han_belediyesi_backup_" + Date.now() + ".json");
    document.body.appendChild(downloadAnchorNode); downloadAnchorNode.click(); downloadAnchorNode.remove();
}

window.importDatabase = function(event) {
    if (!verifyDeveloperAccess()) return;
    const file = event.target.files[0]; if (!file) return; const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const importedData = JSON.parse(e.target.result);
            if(importedData && importedData.tr && importedData.en) { data = importedData; addLog('Geri Yükleme', 'Sistem yedeği yüklendi.'); save(); Swal.fire('Başarılı', 'Veritabanı geri yüklendi!', 'success').then(()=> location.reload()); } else { Swal.fire('Hata', 'Geçersiz yedek!', 'error'); }
        } catch(err) { Swal.fire('Hata', 'Dosya okuma hatası!', 'error'); }
    }; reader.readAsText(file);
}

window.factoryReset = function() {
    if (!verifyDeveloperAccess()) return;
    if (typeof Swal !== 'undefined') {
        Swal.fire({ title: 'SİSTEMİ SIFIRLA?', text: "TÜM VERİLER SİLİNECEK! Emin misiniz?", icon: 'error', showCancelButton: true, confirmButtonColor: '#000', cancelButtonColor: '#d33', confirmButtonText: 'Evet, Formata Başla', cancelButtonText: 'İptal Et'
        }).then((result) => { if (result.isConfirmed) { localStorage.removeItem('han_bel_db'); location.reload(); } });
    }
}

// --- OPTİMİZASYON ---
function optimizeStorage() {
    try {
        let base64Items = []; let cData = data[currentLang];
        const collect = (arr, type) => { if(arr && Array.isArray(arr)) { arr.forEach(item => { if(item && item.img && typeof item.img === 'string' && item.img.startsWith('data:image')) base64Items.push({item, type}); }); } };
        collect(cData.slides, 'slides'); collect(cData.duyurular, 'duyurular'); collect(cData.projeler, 'projeler'); collect(cData.galeri, 'galeri');
        if(base64Items.length > 25) { base64Items.sort((a, b) => a.item.id - b.item.id); let itemsToDelete = base64Items.length - 25; for(let i = 0; i < itemsToDelete; i++) { let obj = base64Items[i].item; obj.img = `https://picsum.photos/seed/${obj.id}/800/600`; } }
    } catch(e) { console.error(e); }
}

window.save = function() { optimizeStorage(); localStorage.setItem('han_bel_db', JSON.stringify(data)); render(); if(sessionStorage.getItem('han_session') === 'active') { renderAdminLists(); updateDevStats(); } }

// --- GÖRSEL ÖNİZLEME VE SIKIŞTIRMA ---
window.handleImageUpload = function(inputElement, targetHiddenId, targetUrlId, previewId) {
    const file = inputElement.files[0]; if(!file) return; 
    if(targetUrlId && document.getElementById(targetUrlId)) document.getElementById(targetUrlId).value = ''; 
    const reader = new FileReader();
    reader.onload = function(event) {
        const img = new Image();
        img.onload = function() {
            const canvas = document.createElement('canvas'); const MAX_WIDTH = 1200; const MAX_HEIGHT = 1200; let width = img.width; let height = img.height;
            if (width > height) { if (width > MAX_WIDTH) { height *= MAX_WIDTH / width; width = MAX_WIDTH; } } else { if (height > MAX_HEIGHT) { width *= MAX_HEIGHT / height; height = MAX_HEIGHT; } }
            canvas.width = width; canvas.height = height; const ctx = canvas.getContext('2d'); ctx.drawImage(img, 0, 0, width, height);
            const compressedBase64 = canvas.toDataURL('image/webp', 0.6);
            if(document.getElementById(targetHiddenId)) document.getElementById(targetHiddenId).value = compressedBase64;
            
            // Görsel Önizleme Kutusunu Güncelle (Varsa)
            if(previewId && document.getElementById(previewId)) {
                document.getElementById(previewId).src = compressedBase64;
                document.getElementById(previewId).style.display = 'block';
                if(document.getElementById(`preview-text-${previewId.split('-')[1]}`)) {
                    document.getElementById(`preview-text-${previewId.split('-')[1]}`).style.display = 'none';
                }
            }
            
            addLog('Dosya Yükleme', `WebP formatında resim yüklendi.`);
            if(targetHiddenId === 'inp-b-img-hidden') { data[currentLang].baskan.img = compressedBase64; render(); showToast('success', 'Başkan fotoğrafı belleğe alındı, kaydetmeyi unutmayın.'); }
        }; img.src = event.target.result;
    }; reader.readAsDataURL(file);
};

window.getFinalImageValue = function(hiddenId, urlId, seed) {
    const hiddenVal = document.getElementById(hiddenId) ? document.getElementById(hiddenId).value : ''; const urlVal = document.getElementById(urlId) ? document.getElementById(urlId).value : '';
    if(hiddenVal && hiddenVal.startsWith('data:image')) return hiddenVal; if(urlVal && urlVal.trim() !== '') return urlVal.trim(); return `https://picsum.photos/seed/${seed}/800/600`;
}

// --- EKRAN ÇİZİMİ ---
function render() {
    let cData = data[currentLang]; 
    const homeUlasim = document.getElementById('view-home-ulasim'); if(homeUlasim) homeUlasim.innerHTML = cData.ulasim.map(u => `<tr><td>${u.route}</td><td>${u.time}</td></tr>`).join('');
    const pageUlasim = document.getElementById('view-page-ulasim'); if(pageUlasim) pageUlasim.innerHTML = cData.ulasim.map(u => `<tr><td class="py-3 fw-bold">${u.route}</td><td class="py-3">${u.time}</td><td class="py-3 text-muted small">${u.desc || '-'}</td></tr>`).join('');
    
    const slider = document.getElementById('sliderItems');
    if(slider) {
        let allSlides = [...cData.slides]; let sliderDuyurular = cData.duyurular.filter(d => d.isSlider).map(d => ({ img: d.img, title: d.title, desc: d.content ? d.content.substring(0, 80) + "..." : "", clickType: 'duyuru', id: d.id }));
        let finalSlides = [...allSlides, ...sliderDuyurular];
        if(finalSlides.length > 0) { slider.innerHTML = finalSlides.map((s, idx) => { let onclick = s.clickType === 'duyuru' ? `showDetail('duyuru', '${s.id}')` : (s.link ? `window.open('${s.link}', '${s.link.startsWith('http') ? '_blank' : '_self'}')` : ''); return `<div class="carousel-item ${idx === 0 ? 'active' : ''}" style="${onclick ? 'cursor:pointer;' : ''}" ${onclick ? `onclick="${onclick}"` : ''}><img src="${s.img}" class="w-100" alt="${s.title}"><div class="slider-caption-box shadow-lg"><h2>${s.title}</h2>${s.desc ? `<p class="mb-0 mt-2">${s.desc}</p>` : ''}</div></div>`; }).join(''); } else { slider.innerHTML = `<div class="carousel-item active"><img src="https://picsum.photos/seed/han1/1600/600" class="w-100" alt="Han"><div class="slider-caption-box shadow-lg"><h2>Han Belediyesi</h2></div></div>`; }
    }
    
    if(document.getElementById('home-baskan-name')) { document.getElementById('home-baskan-name').innerText = cData.baskan.name; document.getElementById('home-baskan-msg').innerText = cData.baskan.msg; document.getElementById('home-baskan-img').src = cData.baskan.img; document.getElementById('full-baskan-name').innerText = cData.baskan.name; document.getElementById('full-baskan-bio').innerText = cData.baskan.bio; document.getElementById('full-baskan-img').src = cData.baskan.img; }
    const kadroList = document.getElementById('view-kadro-list'); if(kadroList) kadroList.innerHTML = cData.kadro.map(k => `<div class="col-md-4 col-sm-6"><div class="card p-4 shadow-sm border-0 border-bottom border-4 border-gold card-hover h-100"><div class="mb-3"><i class="fas fa-user-tie fa-3x text-secondary bg-light p-3 rounded-circle"></i></div><h5 class="fw-bold mb-1">${k.name}</h5><p class="small text-gold fw-bold mb-2">${k.title}</p>${k.mail ? `<a href="mailto:${k.mail}" class="text-muted small text-decoration-none"><i class="fas fa-envelope me-1"></i> ${k.mail}</a>` : ''}</div></div>`).join('');
    const encumenList = document.getElementById('view-encumen-list'); if(encumenList) encumenList.innerHTML = cData.encumen.map(e => `<div class="col-md-3 col-sm-6"><div class="card p-4 shadow-sm border-0 border-bottom border-4 border-primary card-hover h-100"><div class="mb-3"><i class="fas fa-user fa-2x text-secondary bg-light p-3 rounded-circle"></i></div><h6 class="fw-bold mb-1">${e.name}</h6><p class="small text-primary fw-bold mb-0">${e.title}</p></div></div>`).join('');
    const muhtar = document.getElementById('view-muhtar-list'); if(muhtar) muhtar.innerHTML = cData.muhtarlar.map(m => `<div class="col-md-4"><div class="card p-4 shadow-sm border-0 border-bottom border-4 border-gold card-hover text-center"><h6 class="fw-bold mb-1">${m.name}</h6><p class="small text-gold fw-bold mb-2">${m.mahalle}</p><small>${m.phone}</small></div></div>`).join('');
    const proje = document.getElementById('view-proje-list'); if(proje) proje.innerHTML = cData.projeler.map(p => { let sKey = p.status === 'Tamamlandı' ? 'status_tamamlandi' : p.status === 'Hazırlanıyor' ? 'status_hazirlaniyor' : 'status_taslak'; let translatedStatus = i18n[currentLang][sKey] || p.status; let color = p.status === 'Tamamlandı' ? 'success' : p.status === 'Hazırlanıyor' ? 'warning' : 'secondary'; return `<div class="col-md-4"><div class="card border-0 shadow-sm rounded-4 overflow-hidden card-hover h-100"><div class="position-absolute m-3"><span class="badge bg-${color}">${translatedStatus}</span></div><img src="${p.img}" class="card-img-top" style="height:200px; width:100%; object-fit:cover; object-position:top center; background-color:#f0f2f5;"><div class="card-body p-3"><h6 class="fw-bold mb-0">${p.title}</h6></div></div></div>`; }).join('');

    const duyuru = document.getElementById('view-duyuru-list'); if(duyuru) duyuru.innerHTML = cData.duyurular.slice(0, 3).map(d => `<div class="col-md-4"><div class="card border-0 shadow-sm rounded-4 overflow-hidden card-hover clickable-item h-100" onclick="showDetail('duyuru', '${d.id}')"><img src="${d.img}" class="card-img-top" style="height:180px; width:100%; object-fit:cover; object-position:top center; background-color:#f0f2f5;"><div class="card-body p-3"><h6>${d.title}</h6><small class="text-muted">${d.date}</small></div></div></div>`).join('');
    const ilan = document.getElementById('view-ilan-list'); if(ilan) ilan.innerHTML = cData.ilanlar.slice(0, 3).map(i => `<div class="list-group-item list-group-item-action p-3 small clickable-item" onclick="showDetail('ilan', '${i.id}')"><b>${i.date}</b><br>${i.title}</div>`).join('');
    const galeri = document.getElementById('view-gallery-list'); if(galeri) galeri.innerHTML = cData.galeri.slice(0, 4).map(g => `<div class="col-md-3 col-6"><div class="gallery-item shadow-sm"><img src="${g.img}"><div class="gallery-overlay"><h6>${g.title}</h6></div></div></div>`).join('');
    const videoList = document.getElementById('view-video-list'); if(videoList) { videoList.innerHTML = cData.videolar.slice(0, 3).map(v => `<div class="col-md-4"><div class="card border-0 shadow-sm rounded-4 overflow-hidden h-100 bg-white"><div class="ratio ratio-16x9"><iframe src="https://www.youtube.com/embed/${v.ytId}" title="${v.title}" allowfullscreen></iframe></div><div class="card-body p-3"><h6 class="fw-bold mb-0 text-dark">${v.title}</h6></div></div></div>`).join(''); }

    // SAYFALAMA LİSTELERİ
    const arsivDuyuru = document.getElementById('view-arsiv-duyuru-list'); 
    if(arsivDuyuru) {
        let start = (currentPages.arsivDuyuru - 1) * PAGE_LIMITS.arsivDuyuru; let paginatedData = cData.duyurular.slice(start, start + PAGE_LIMITS.arsivDuyuru);
        arsivDuyuru.innerHTML = paginatedData.map(d => `<div class="col-md-4"><div class="card border-0 shadow-sm rounded-4 overflow-hidden card-hover clickable-item h-100" onclick="showDetail('duyuru', '${d.id}')"><img src="${d.img}" class="card-img-top" style="height:180px; width:100%; object-fit:cover; object-position:top center; background-color:#f0f2f5;"><div class="card-body p-3"><h6>${d.title}</h6><small class="text-muted">${d.date}</small></div></div></div>`).join('');
        renderPaginationButtons(cData.duyurular.length, PAGE_LIMITS.arsivDuyuru, currentPages.arsivDuyuru, 'arsivDuyuru', 'pag-duyuru');
    }
    const arsivIlan = document.getElementById('view-arsiv-ilan-list'); 
    if(arsivIlan) {
        let start = (currentPages.arsivIlan - 1) * PAGE_LIMITS.arsivIlan; let paginatedData = cData.ilanlar.slice(start, start + PAGE_LIMITS.arsivIlan);
        arsivIlan.innerHTML = paginatedData.map(i => `<div class="list-group-item list-group-item-action p-3 clickable-item" onclick="showDetail('ilan', '${i.id}')"><div class="d-flex justify-content-between"><b>${i.title}</b><span class="badge bg-light text-dark border">${i.date}</span></div></div>`).join('');
        renderPaginationButtons(cData.ilanlar.length, PAGE_LIMITS.arsivIlan, currentPages.arsivIlan, 'arsivIlan', 'pag-ilan');
    }
    const fotoArsiv = document.getElementById('view-fotoarsiv-list'); 
    if(fotoArsiv) {
        let start = (currentPages.fotoArsiv - 1) * PAGE_LIMITS.fotoArsiv; let paginatedData = cData.galeri.slice(start, start + PAGE_LIMITS.fotoArsiv);
        fotoArsiv.innerHTML = paginatedData.map(g => `<div class="col-md-4 col-sm-6"><div class="gallery-item shadow-sm"><img src="${g.img}"><div class="gallery-overlay"><h6>${g.title}</h6></div></div></div>`).join('');
        renderPaginationButtons(cData.galeri.length, PAGE_LIMITS.fotoArsiv, currentPages.fotoArsiv, 'fotoArsiv', 'pag-galeri');
    }
    const allVideoList = document.getElementById('view-all-video-list'); 
    if(allVideoList) {
        let start = (currentPages.videoArsiv - 1) * PAGE_LIMITS.videoArsiv; let paginatedData = cData.videolar.slice(start, start + PAGE_LIMITS.videoArsiv);
        allVideoList.innerHTML = paginatedData.map(v => `<div class="col-md-4"><div class="card border-0 shadow-sm rounded-4 overflow-hidden h-100 bg-white"><div class="ratio ratio-16x9"><iframe src="https://www.youtube.com/embed/${v.ytId}" title="${v.title}" allowfullscreen></iframe></div><div class="card-body p-3"><h6 class="fw-bold mb-0 text-dark">${v.title}</h6></div></div></div>`).join('');
        renderPaginationButtons(cData.videolar.length, PAGE_LIMITS.videoArsiv, currentPages.videoArsiv, 'videoArsiv', 'pag-video');
    }
}

// --- CRUD OPERASYONLARI VE TOAST UYARILARI ---
window.addUlasim = function() {
    const route = document.getElementById('inp-u-route').value, time = document.getElementById('inp-u-time').value, desc = document.getElementById('inp-u-desc').value;
    if(!route || !time) { showToast('warning', 'Güzergah ve Saat boş olamaz!'); return; }
    if(editState.ulasim) { let u = data[currentLang].ulasim.find(x => x.id.toString() === editState.ulasim); if(u) { u.route = route; u.time = time; u.desc = desc; addLog('Güncelleme', `Ulaşım saati düzenlendi: ${route}`); } editState.ulasim = null; document.getElementById('btn-add-ulasim').innerHTML = '<i class="fas fa-plus"></i> Ekle'; } 
    else { data[currentLang].ulasim.push({id: Date.now(), route, time, desc}); addLog('Ekleme', `Yeni ulaşım saati eklendi: ${route}`); }
    save(); showToast('success', 'Ulaşım saati kaydedildi!');
    document.getElementById('inp-u-route').value = ''; document.getElementById('inp-u-time').value = ''; document.getElementById('inp-u-desc').value = '';
}

window.addIcerik = function() { 
    const type = document.getElementById('inp-i-type').value, title = document.getElementById('inp-i-title').value; 
    const img = getFinalImageValue('inp-i-img-hidden', 'inp-i-img-url', Date.now()); const content = document.getElementById('inp-i-content') ? document.getElementById('inp-i-content').value : ''; const isSlider = document.getElementById('inp-i-slider') ? document.getElementById('inp-i-slider').checked : false; 
    if(!title) { showToast('warning', 'Başlık boş olamaz!'); return; }
    if(editState.icerik) { let list = type === 'duyuru' ? data[currentLang].duyurular : data[currentLang].ilanlar, i = list.find(x => x.id.toString() === editState.icerik); if(i) { i.title = title; i.content = content; if(type === 'duyuru') { i.img = img; i.isSlider = isSlider; } addLog('Güncelleme', `Haber/İlan düzenlendi: ${title}`); } editState.icerik = null; document.getElementById('btn-add-icerik').innerHTML = '<i class="fas fa-plus"></i> Yayınla'; document.getElementById('inp-i-type').disabled = false; } 
    else { let item = {id: Date.now(), title, content, img: type === 'duyuru' ? img : '', date: new Date().toLocaleDateString('tr-TR'), isSlider: type === 'duyuru' ? isSlider : false}; if(type === 'duyuru') data[currentLang].duyurular.unshift(item); else data[currentLang].ilanlar.unshift(item); addLog('Ekleme', `Yeni ${type === 'duyuru' ? 'Haber' : 'İlan'} eklendi: ${title}`); } 
    if(data[currentLang].duyurular.length > 50) data[currentLang].duyurular.pop(); if(data[currentLang].ilanlar.length > 50) data[currentLang].ilanlar.pop();
    save(); showToast('success', 'İçerik başarıyla yayınlandı!'); document.getElementById('inp-i-title').value = ''; document.getElementById('inp-i-img-url').value = ''; if(document.getElementById('inp-i-img-hidden')) document.getElementById('inp-i-img-hidden').value = ''; if(document.getElementById('inp-i-img-file')) document.getElementById('inp-i-img-file').value = ''; if(document.getElementById('inp-i-content')) document.getElementById('inp-i-content').value = ''; if(document.getElementById('inp-i-slider')) document.getElementById('inp-i-slider').checked = false; 
}
window.addSlayt = function() { const title = document.getElementById('inp-s-title').value, desc = document.getElementById('inp-s-desc').value, link = document.getElementById('inp-s-link').value; const img = getFinalImageValue('inp-s-img-hidden', 'inp-s-img-url', Date.now()); if(!title) { showToast('warning', 'Başlık boş olamaz!'); return;} if(editState.slayt) { let s = data[currentLang].slides.find(x => x.id.toString() === editState.slayt); if(s) { s.title = title; s.img = img; s.desc = desc; s.link = link; addLog('Güncelleme', `Slayt düzenlendi: ${title}`); } editState.slayt = null; document.getElementById('btn-add-slayt').innerHTML = '<i class="fas fa-plus"></i> Ekle'; } else { data[currentLang].slides.unshift({id: Date.now(), title, img, desc, link}); addLog('Ekleme', `Yeni slayt eklendi: ${title}`); } save(); showToast('success', 'Slayt Eklendi!'); document.getElementById('inp-s-title').value = ''; document.getElementById('inp-s-img-url').value = ''; if(document.getElementById('inp-s-img-hidden')) document.getElementById('inp-s-img-hidden').value = ''; if(document.getElementById('inp-s-img-file')) document.getElementById('inp-s-img-file').value = ''; document.getElementById('inp-s-desc').value = ''; document.getElementById('inp-s-link').value = ''; }
window.addVideo = function() { const title = document.getElementById('inp-v-title').value, url = document.getElementById('inp-v-url').value, ytId = getYouTubeId(url); if(!title || !url || !ytId) { showToast('error', 'Geçerli bir başlık ve link girin!'); return; } if(editState.video) { let v = data[currentLang].videolar.find(x => x.id.toString() === editState.video); if(v) { v.title = title; v.url = url; v.ytId = ytId; } editState.video = null; document.getElementById('btn-add-video').innerHTML = '<i class="fab fa-youtube"></i> Ekle'; } else { data[currentLang].videolar.unshift({id: Date.now(), title, url, ytId}); } if(data[currentLang].videolar.length > 50) data[currentLang].videolar.pop(); save(); showToast('success', 'Video Eklendi!'); document.getElementById('inp-v-title').value = ''; document.getElementById('inp-v-url').value = ''; }
window.addEkip = function() { const type = document.getElementById('inp-e-type').value, name = document.getElementById('inp-e-name').value, title = document.getElementById('inp-e-title').value, mail = document.getElementById('inp-e-mail').value; if(!name || !title) { showToast('warning', 'İsim ve unvan boş olamaz!'); return; } if(editState.ekip) { let foundKadro = data[currentLang].kadro.find(x => x.id.toString() === editState.ekip), foundEncumen = data[currentLang].encumen.find(x => x.id.toString() === editState.ekip); if(foundKadro) { foundKadro.name = name; foundKadro.title = title; foundKadro.mail = mail; } else if(foundEncumen) { foundEncumen.name = name; foundEncumen.title = title; foundEncumen.mail = mail; } editState.ekip = null; document.getElementById('btn-add-ekip').innerHTML = '<i class="fas fa-plus"></i> Ekle'; document.getElementById('inp-e-type').disabled = false; } else { if(type === 'kadro') data[currentLang].kadro.unshift({id: Date.now(), name, title, mail}); else data[currentLang].encumen.unshift({id: Date.now(), name, title, mail}); } save(); showToast('success', 'Kişi Eklendi!'); document.getElementById('inp-e-name').value = ''; document.getElementById('inp-e-title').value = ''; document.getElementById('inp-e-mail').value = ''; }
window.addProje = function() { const title = document.getElementById('inp-p-title').value, status = document.getElementById('inp-p-status').value; const img = getFinalImageValue('inp-p-img-hidden', 'inp-p-img-url', Date.now()); if(!title) { showToast('warning', 'Proje adı boş olamaz!'); return; } if(editState.proje) { let p = data[currentLang].projeler.find(x => x.id.toString() === editState.proje); if(p) { p.title = title; p.status = status; p.img = img; } editState.proje = null; document.getElementById('btn-add-proje').innerHTML = '<i class="fas fa-plus"></i> Ekle'; } else { data[currentLang].projeler.unshift({id: Date.now(), title, status, img}); } save(); showToast('success', 'Proje Kaydedildi!'); document.getElementById('inp-p-title').value = ''; document.getElementById('inp-p-img-url').value = ''; if(document.getElementById('inp-p-img-hidden')) document.getElementById('inp-p-img-hidden').value = ''; if(document.getElementById('inp-p-img-file')) document.getElementById('inp-p-img-file').value = ''; }
window.addMuhtar = function() { const name = document.getElementById('inp-m-name').value, mah = document.getElementById('inp-m-mah').value, tel = document.getElementById('inp-m-tel').value; if(!name || !mah) { showToast('warning', 'Bilgileri doldurun!'); return;} if(editState.muhtar) { let m = data[currentLang].muhtarlar.find(x => x.id.toString() === editState.muhtar); if(m) { m.name = name; m.mahalle = mah; m.phone = tel; } editState.muhtar = null; document.getElementById('btn-add-muhtar').innerHTML = '<i class="fas fa-plus"></i> Ekle'; } else { data[currentLang].muhtarlar.unshift({id: Date.now(), name, mahalle: mah, phone: tel}); } save(); showToast('success', 'Muhtar Eklendi!'); document.getElementById('inp-m-name').value = ''; document.getElementById('inp-m-mah').value = ''; document.getElementById('inp-m-tel').value = ''; }
window.addGaleri = function() { const title = document.getElementById('inp-g-title').value; const img = getFinalImageValue('inp-g-img-hidden', 'inp-g-img-url', Date.now()); if(!title) { showToast('warning', 'Başlık girin!'); return;} if(editState.galeri) { let g = data[currentLang].galeri.find(x => x.id.toString() === editState.galeri); if(g) { g.title = title; g.img = img; } editState.galeri = null; document.getElementById('btn-add-galeri').innerHTML = '<i class="fas fa-plus"></i> Ekle'; } else { data[currentLang].galeri.unshift({id: Date.now(), title, img}); } if(data[currentLang].galeri.length > 50) data[currentLang].galeri.pop(); save(); showToast('success', 'Fotoğraf Eklendi!'); document.getElementById('inp-g-title').value = ''; document.getElementById('inp-g-img-url').value = ''; if(document.getElementById('inp-g-img-hidden')) document.getElementById('inp-g-img-hidden').value = ''; if(document.getElementById('inp-g-img-file')) document.getElementById('inp-g-img-file').value = ''; }

window.editItem = function(type, id) {
    let cData = data[currentLang]; const targetId = id.toString();
    if(type === 'ulasim') { let u = cData.ulasim.find(x => x.id.toString() === targetId); document.getElementById('inp-u-route').value = u.route; document.getElementById('inp-u-time').value = u.time; document.getElementById('inp-u-desc').value = u.desc || ''; editState.ulasim = targetId; document.getElementById('btn-add-ulasim').innerHTML = '<i class="fas fa-save"></i> Güncelle'; }
    else if(type === 'slides') { let s = cData.slides.find(x => x.id.toString() === targetId); document.getElementById('inp-s-title').value = s.title; if(s.img.startsWith('data:image') && document.getElementById('inp-s-img-hidden')){ document.getElementById('inp-s-img-hidden').value = s.img; document.getElementById('inp-s-img-url').value = ''; } else { document.getElementById('inp-s-img-url').value = s.img; if(document.getElementById('inp-s-img-hidden')) document.getElementById('inp-s-img-hidden').value = ''; } document.getElementById('inp-s-desc').value = s.desc || ''; document.getElementById('inp-s-link').value = s.link || ''; editState.slayt = targetId; document.getElementById('btn-add-slayt').innerHTML = '<i class="fas fa-save"></i> Güncelle'; }
    else if(type === 'duyuru' || type === 'ilan') { let s = type === 'duyuru' ? cData.duyurular.find(x => x.id.toString() === targetId) : cData.ilanlar.find(x => x.id.toString() === targetId); document.getElementById('inp-i-type').value = type; document.getElementById('inp-i-type').disabled = true; document.getElementById('inp-i-title').value = s.title; if(s.img && s.img.startsWith('data:image') && document.getElementById('inp-i-img-hidden')){ document.getElementById('inp-i-img-hidden').value = s.img; document.getElementById('inp-i-img-url').value = ''; } else { document.getElementById('inp-i-img-url').value = s.img || ''; if(document.getElementById('inp-i-img-hidden')) document.getElementById('inp-i-img-hidden').value = ''; } if(document.getElementById('inp-i-content')) document.getElementById('inp-i-content').value = s.content || ''; if(document.getElementById('inp-i-slider') && type === 'duyuru') document.getElementById('inp-i-slider').checked = s.isSlider || false; editState.icerik = targetId; document.getElementById('btn-add-icerik').innerHTML = '<i class="fas fa-save"></i> Güncelle'; }
    else if(type === 'kadro' || type === 'encumen') { let s = type === 'kadro' ? cData.kadro.find(x => x.id.toString() === targetId) : cData.encumen.find(x => x.id.toString() === targetId); document.getElementById('inp-e-type').value = type; document.getElementById('inp-e-type').disabled = true; document.getElementById('inp-e-name').value = s.name; document.getElementById('inp-e-title').value = s.title; document.getElementById('inp-e-mail').value = s.mail || ''; editState.ekip = targetId; document.getElementById('btn-add-ekip').innerHTML = '<i class="fas fa-save"></i> Güncelle'; }
    else if(type === 'video') { let v = cData.videolar.find(x => x.id.toString() === targetId); document.getElementById('inp-v-title').value = v.title; document.getElementById('inp-v-url').value = v.url; editState.video = targetId; document.getElementById('btn-add-video').innerHTML = '<i class="fas fa-save"></i> Güncelle'; }
    else if(type === 'muhtar') { let m = cData.muhtarlar.find(x => x.id.toString() === targetId); document.getElementById('inp-m-name').value = m.name; document.getElementById('inp-m-mah').value = m.mahalle; document.getElementById('inp-m-tel').value = m.phone; editState.muhtar = targetId; document.getElementById('btn-add-muhtar').innerHTML = '<i class="fas fa-save"></i> Güncelle'; }
    else if(type === 'galeri') { let g = cData.galeri.find(x => x.id.toString() === targetId); document.getElementById('inp-g-title').value = g.title; if(g.img.startsWith('data:image') && document.getElementById('inp-g-img-hidden')){ document.getElementById('inp-g-img-hidden').value = g.img; document.getElementById('inp-g-img-url').value = ''; } else { document.getElementById('inp-g-img-url').value = g.img; if(document.getElementById('inp-g-img-hidden')) document.getElementById('inp-g-img-hidden').value = ''; } editState.galeri = targetId; document.getElementById('btn-add-galeri').innerHTML = '<i class="fas fa-save"></i> Güncelle'; }
    else if(type === 'proje') { let p = cData.projeler.find(x => x.id.toString() === targetId); document.getElementById('inp-p-title').value = p.title; document.getElementById('inp-p-status').value = p.status; if(p.img.startsWith('data:image') && document.getElementById('inp-p-img-hidden')){ document.getElementById('inp-p-img-hidden').value = p.img; document.getElementById('inp-p-img-url').value = ''; } else { document.getElementById('inp-p-img-url').value = p.img; if(document.getElementById('inp-p-img-hidden')) document.getElementById('inp-p-img-hidden').value = ''; } editState.proje = targetId; document.getElementById('btn-add-proje').innerHTML = '<i class="fas fa-save"></i> Güncelle'; }
}

// --- ANINDA SİLME ANİMASYONU (OPTIMISTIC UI) ---
window.deleteItem = function(type, id, btnElement) { 
    if (typeof Swal !== 'undefined') {
        Swal.fire({ title: 'Silinsin mi?', text: "Geri alınamaz!", icon: 'warning', showCancelButton: true, confirmButtonColor: '#d33', cancelButtonColor: '#3085d6', confirmButtonText: 'Evet, Sil!', cancelButtonText: 'İptal'
        }).then((result) => { 
            if (result.isConfirmed) { 
                // HTML öğesini anında yok eden efekt
                if(btnElement) {
                    const listItem = btnElement.closest('.admin-list-item');
                    if(listItem) listItem.classList.add('removing');
                }
                // Efekt bittikten sonra veritabanından sil
                setTimeout(() => { executeDelete(type, id); showToast('success', 'Silindi!'); }, 300);
            } 
        });
    } else { if(confirm('Emin misiniz?')) executeDelete(type, id); }
}

window.executeDelete = function(type, id) {
    try {
        let cData = data[currentLang]; const targetId = id.toString(); addLog('Silme', `${type.toUpperCase()} listesinden kayıt silindi.`);
        if(type === 'ulasim') cData.ulasim = cData.ulasim.filter(x => x.id.toString() !== targetId);
        else if(type === 'slides') cData.slides = cData.slides.filter(x => x.id.toString() !== targetId); 
        else if(type === 'galeri') cData.galeri = cData.galeri.filter(x => x.id.toString() !== targetId); 
        else if(type === 'muhtar') cData.muhtarlar = cData.muhtarlar.filter(x => x.id.toString() !== targetId); 
        else if(type === 'duyuru') cData.duyurular = cData.duyurular.filter(x => x.id.toString() !== targetId); 
        else if(type === 'ilan') cData.ilanlar = cData.ilanlar.filter(x => x.id.toString() !== targetId); 
        else if(type === 'proje') cData.projeler = cData.projeler.filter(x => x.id.toString() !== targetId); 
        else if(type === 'kadro') cData.kadro = cData.kadro.filter(x => x.id.toString() !== targetId); 
        else if(type === 'encumen') cData.encumen = cData.encumen.filter(x => x.id.toString() !== targetId); 
        else if(type === 'video') cData.videolar = cData.videolar.filter(x => x.id.toString() !== targetId); 
        
        editState = { slayt: null, icerik: null, muhtar: null, galeri: null, proje: null, ekip: null, video: null, ulasim: null };
        document.querySelectorAll('button[id^="btn-add-"]').forEach(b => b.innerHTML = b.innerHTML.includes('fa-youtube') ? '<i class="fab fa-youtube"></i> Ekle' : '<i class="fas fa-plus"></i> Ekle');
        document.querySelectorAll('.adm-section input[type="text"], .adm-section textarea').forEach(i => i.value = ""); save(); 
    } catch (e) { console.error(e); }
}

window.renderAdminLists = function() {
    let cData = data[currentLang];
    const logList = document.getElementById('adm-log-list');
    if(logList && data.logs) { logList.innerHTML = data.logs.map(log => `<tr><td class="text-muted">${log.date}</td><td class="fw-bold">${log.user}</td><td><span class="badge bg-secondary">${log.role}</span></td><td class="font-monospace text-muted">${log.ip || 'Bilinmiyor'}</td><td><span class="badge ${log.action === 'Silme' ? 'bg-danger' : log.action === 'Ekleme' ? 'bg-success' : log.action === 'Giriş' ? 'bg-primary' : 'bg-warning text-dark'}">${log.action}</span></td><td>${log.detail}</td></tr>`).join(''); }

    const mapList = [
        {el: 'adm-ulasim-list', arr: cData.ulasim, t: 'ulasim', lbl: 'route'}, {el: 'adm-slayt-list', arr: cData.slides, t: 'slides', lbl: 'title'}, {el: 'adm-duyuru-list', arr: cData.duyurular, t: 'duyuru', lbl: 'title', checkSlider: true},
        {el: 'adm-ilan-list', arr: cData.ilanlar, t: 'ilan', lbl: 'title'}, {el: 'adm-muhtar-list', arr: cData.muhtarlar, t: 'muhtar', lbl: 'name'},
        {el: 'adm-galeri-list', arr: cData.galeri, t: 'galeri', lbl: 'title'}, {el: 'adm-kadro-list', arr: cData.kadro, t: 'kadro', lbl: 'name'}, {el: 'adm-encumen-list', arr: cData.encumen, t: 'encumen', lbl: 'name'}, {el: 'adm-video-list', arr: cData.videolar, t: 'video', lbl: 'title'}
    ];
    
    // GÜNCELLENMİŞ TASARIM VE BUTON GEÇİŞİ (this)
    mapList.forEach(m => {
        let el = document.getElementById(m.el);
        if(el) el.innerHTML = m.arr.map(x => `
            <div class="admin-list-item">
                <div>
                    <strong class="d-block text-dark">${x[m.lbl]} ${m.t==='ulasim'? `(${x.time})`:''} ${x.title && m.t !== 'video' && m.t !== 'slides' && m.t !== 'duyuru' && m.t !== 'ilan' ? `(${x.title})` : ''}</strong>
                    ${m.checkSlider && x.isSlider ? '<span class="badge bg-danger mt-1"><i class="fas fa-star me-1"></i>Slider</span>' : ''}
                </div>
                <div>
                    <button class="btn btn-sm btn-outline-primary me-1" onclick="window.editItem('${m.t}', '${x.id}')"><i class="fas fa-edit"></i></button>
                    <button class="btn btn-sm btn-outline-danger" onclick="window.deleteItem('${m.t}', '${x.id}', this)"><i class="fas fa-trash"></i></button>
                </div>
            </div>`).join('');
    });
    
    const pList = document.getElementById('adm-proje-list');
    if(pList) pList.innerHTML = cData.projeler.map(p => `
        <div class="admin-list-item">
            <div>
                <span class="badge ${p.status === 'Tamamlandı' ? 'bg-success' : p.status === 'Hazırlanıyor' ? 'bg-warning text-dark' : 'bg-secondary'} me-2">${p.status}</span>
                <strong class="text-dark">${p.title}</strong>
            </div>
            <div>
                <button class="btn btn-sm btn-outline-primary me-1" onclick="window.editItem('proje', '${p.id}')"><i class="fas fa-edit"></i></button>
                <button class="btn btn-sm btn-outline-danger" onclick="window.deleteItem('proje', '${p.id}', this)"><i class="fas fa-trash"></i></button>
            </div>
        </div>`).join('');
}

// --- TEMEL YÖNLENDİRMELER (ROUTING) VE BAŞLATICI ---
window.changePage = function(type, page) { currentPages[type] = page; render(); let targetId = ''; if(type === 'arsivDuyuru' || type === 'arsivIlan') targetId = 'arsivPage'; if(type === 'fotoArsiv') targetId = 'fotoArsivPage'; if(type === 'videoArsiv') targetId = 'videolarPage'; const targetEl = document.getElementById(targetId); if(targetEl) { const y = targetEl.getBoundingClientRect().top + window.scrollY - 100; window.scrollTo({top: y, behavior: 'smooth'}); } }

function renderPaginationButtons(totalItems, limit, currentPage, type, containerId) {
    const container = document.getElementById(containerId); if (!container) return; const totalPages = Math.ceil(totalItems / limit);
    if (currentPage > totalPages && totalPages > 0) { currentPages[type] = totalPages; setTimeout(render, 10); return; }
    if (totalPages <= 1) { container.innerHTML = ''; return; }
    let html = '<nav><ul class="pagination justify-content-center custom-pagination">';
    html += `<li class="page-item ${currentPage === 1 ? 'disabled' : ''}"><button class="page-link shadow-sm" onclick="window.changePage('${type}', ${currentPage - 1})"><i class="fas fa-chevron-left"></i></button></li>`;
    for (let i = 1; i <= totalPages; i++) { html += `<li class="page-item ${currentPage === i ? 'active' : ''}"><button class="page-link shadow-sm" onclick="window.changePage('${type}', ${i})">${i}</button></li>`; }
    html += `<li class="page-item ${currentPage === totalPages ? 'disabled' : ''}"><button class="page-link shadow-sm" onclick="window.changePage('${type}', ${currentPage + 1})"><i class="fas fa-chevron-right"></i></button></li>`;
    html += '</ul></nav>'; container.innerHTML = html;
}

window.showPage = function(p, addToHistory = true) {
    const loader = document.getElementById('page-loader'); if(loader) loader.classList.add('active'); 
    setTimeout(() => {
        document.querySelectorAll('main, section').forEach(s => s.classList.add('d-none'));
        const page = document.getElementById(p + 'Page'); if(page) page.classList.remove('d-none');
        const gallery = document.getElementById('gallerySection'); if(gallery) { if(p === 'home') gallery.classList.remove('d-none'); else gallery.classList.add('d-none'); }
        window.scrollTo({ top: 0, behavior: 'smooth' }); if (addToHistory) { history.pushState({ page: p }, "", "#" + p); }
        const navbarCollapse = document.getElementById('navbarNav'); if (navbarCollapse && navbarCollapse.classList.contains('show') && typeof bootstrap !== 'undefined') { let bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse); if (!bsCollapse) { bsCollapse = new bootstrap.Collapse(navbarCollapse, { toggle: false }); } bsCollapse.hide(); }
        if(loader) loader.classList.remove('active');
    }, 300); 
}

window.showDetail = function(type, id) {
    let item, categoryName;
    if(type === 'duyuru') { item = data[currentLang].duyurular.find(x => String(x.id) === String(id)); categoryName = i18n[currentLang].title_news; } 
    else { item = data[currentLang].ilanlar.find(x => String(x.id) === String(id)); categoryName = i18n[currentLang].title_notices; }
    if(!item) return;
    document.getElementById('detailModalLabel').innerText = categoryName; document.getElementById('detailModalTitle').innerText = item.title; document.getElementById('detailModalDate').innerText = item.date;
    const imgEl = document.getElementById('detailModalImg'); if(item.img) { imgEl.src = item.img; imgEl.style.display = 'block'; imgEl.classList.remove('zoomed'); imgEl.onclick = function() { this.classList.toggle('zoomed'); }; } else { imgEl.style.display = 'none'; }
    document.getElementById('detailModalContent').innerHTML = item.content || "";
    let modal = new bootstrap.Modal(document.getElementById('detailModal')); modal.show();
}

window.login = async function() { 
    const u = document.getElementById('adm-u').value; const p = document.getElementById('adm-p').value;
    if(USERS[u] && USERS[u].pass === p) { 
        sessionStorage.setItem('han_session', 'active'); sessionStorage.setItem('han_user', u); sessionStorage.setItem('han_role', USERS[u].role);
        if (typeof bootstrap !== 'undefined') { let modal = bootstrap.Modal.getInstance(document.getElementById('adminLoginModal')); if(modal) modal.hide(); }
        addLog('Giriş', 'Sisteme başarıyla giriş yapıldı.'); checkSession(); showToast('success', `Hoş geldiniz, ${USERS[u].name}`);
    } else { if(typeof Swal !== 'undefined') Swal.fire({ icon: 'error', title: 'Giriş Başarısız', text: 'Kullanıcı adı veya şifre hatalı!' }); else alert("Hatalı Giriş!"); }
}

window.logout = function() { addLog('Çıkış', 'Oturum sonlandırıldı.'); sessionStorage.removeItem('han_session'); sessionStorage.removeItem('han_user'); sessionStorage.removeItem('han_role'); location.reload(); }

window.checkSession = function() { 
    if(sessionStorage.getItem('han_session') === 'active') { 
        document.getElementById('public-site').classList.add('d-none'); document.getElementById('admin-panel').classList.remove('d-none'); 
        const role = sessionStorage.getItem('han_role'), username = sessionStorage.getItem('han_user');
        const roleBadge = document.getElementById('admin-role-badge'); if(roleBadge) roleBadge.innerText = USERS[username]?.name || 'Yetkili';
        const logsBtn = document.getElementById('btn-adm-logs'), devBtn = document.getElementById('btn-adm-dev');
        if(role === 'developer') { if(logsBtn) logsBtn.style.display = 'block'; if(devBtn) devBtn.style.display = 'block'; updateDevStats(); } 
        else { if(logsBtn) logsBtn.style.display = 'none'; if(devBtn) devBtn.style.display = 'none'; }
        loadAdminData(); renderAdminLists(); 
    } 
}

window.togglePreview = function() {
    isPreviewing = !isPreviewing;
    if(isPreviewing) { document.getElementById('admin-panel').classList.add('d-none'); document.getElementById('public-site').classList.remove('d-none'); let btn = document.createElement('button'); btn.id = 'backToAdminBtn'; btn.className = 'btn btn-danger position-fixed bottom-0 end-0 m-4 rounded-pill px-4 py-2 shadow-lg'; btn.innerHTML = '<i class="fas fa-arrow-left me-2"></i>Admin Panele Dön'; btn.style.zIndex = "9999"; btn.onclick = togglePreview; document.body.appendChild(btn); } 
    else { document.getElementById('admin-panel').classList.remove('d-none'); document.getElementById('public-site').classList.add('d-none'); let btn = document.getElementById('backToAdminBtn'); if(btn) btn.remove(); }
}

window.switchAdminTab = function(t) {
    document.querySelectorAll('.adm-section').forEach(s => s.classList.add('d-none')); document.querySelectorAll('.admin-nav-item').forEach(n => n.classList.remove('active'));
    document.getElementById('adm-tab-' + t).classList.remove('d-none'); document.getElementById('btn-adm-' + t).classList.add('active'); document.getElementById('adm-tab-title').innerText = document.getElementById('btn-adm-' + t).innerText;
    editState = { slayt: null, icerik: null, muhtar: null, galeri: null, proje: null, ekip: null, video: null, ulasim: null };
    document.querySelectorAll('button[id^="btn-add-"]').forEach(b => b.innerHTML = b.innerHTML.includes('fa-youtube') ? '<i class="fab fa-youtube"></i> Ekle' : '<i class="fas fa-plus"></i> Ekle');
    document.querySelectorAll('.adm-section input[type="text"], .adm-section input[type="hidden"], .adm-section input[type="file"], .adm-section textarea').forEach(i => i.value = "");
    
    // Açılan sekmede önizleme resmi varsa gizle
    document.querySelectorAll('.img-preview-box img').forEach(img => img.style.display = 'none');
    document.querySelectorAll('[id^="preview-text-"]').forEach(txt => txt.style.display = 'block');

    if(t === 'baskan') loadAdminData(); if(t === 'dashboard') updateDevStats(); renderAdminLists();
}

window.loadAdminData = function() { 
    if(!document.getElementById('inp-b-name')) return;
    const bImg = data[currentLang].baskan.img;
    document.getElementById('inp-b-name').value = data[currentLang].baskan.name; 
    document.getElementById('inp-b-msg').value = data[currentLang].baskan.msg; 
    document.getElementById('inp-b-bio').value = data[currentLang].baskan.bio; 
    if(bImg && bImg.startsWith('data:image') && document.getElementById('inp-b-img-hidden')) { 
        document.getElementById('inp-b-img-hidden').value = bImg; document.getElementById('inp-b-img-url').value = ''; 
        if(document.getElementById('preview-baskan')) { document.getElementById('preview-baskan').src = bImg; document.getElementById('preview-baskan').style.display = 'block'; document.getElementById('preview-text-baskan').style.display = 'none'; }
    } else if (document.getElementById('inp-b-img-url')) { 
        document.getElementById('inp-b-img-url').value = bImg; if(document.getElementById('inp-b-img-hidden')) document.getElementById('inp-b-img-hidden').value = ''; 
        if(document.getElementById('preview-baskan') && bImg) { document.getElementById('preview-baskan').src = bImg; document.getElementById('preview-baskan').style.display = 'block'; document.getElementById('preview-text-baskan').style.display = 'none'; }
    }
}

async function loadComponent(elementId, filePath) {
    try { const response = await fetch(filePath); if (!response.ok) throw new Error("Bulunamadı: " + filePath); const html = await response.text(); const el = document.getElementById(elementId); if(el) el.innerHTML = html; } catch (error) { console.error(error); }
}

async function initApp() {
    fetchUserIP(); 
    await loadComponent('layout-navbar', 'components/navbar.html'); await loadComponent('layout-footer', 'components/footer.html'); await loadComponent('layout-admin', 'components/admin.html');
    setTimeout(() => { setLanguage(currentLang); checkSession(); const hash = window.location.hash.replace('#', ''); if (hash) { showPage(hash, false); } else { showPage('home', false); } const loader = document.getElementById('page-loader'); if(loader) loader.classList.remove('active'); }, 100);
}

window.addEventListener('popstate', (event) => { if (event.state && event.state.page) showPage(event.state.page, false); else showPage('home', false); });
window.addEventListener('hashchange', () => { const hash = window.location.hash.replace('#', ''); if(hash) showPage(hash, false); });
window.onload = initApp;