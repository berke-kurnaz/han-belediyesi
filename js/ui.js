function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('han_lang', lang);
    
    const selector = document.getElementById('langSelector');
    if(selector) selector.innerHTML = `<i class="fas fa-globe me-1"></i> ${lang.toUpperCase()}`;
    
    const adminLangTr = document.getElementById('btn-lang-tr');
    const adminLangEn = document.getElementById('btn-lang-en');
    if (adminLangTr && adminLangEn) {
        adminLangTr.checked = (lang === 'tr'); adminLangEn.checked = (lang === 'en');
    }
    
    if(lang === 'en') {
        if(document.getElementById('nav-item-projects')) document.getElementById('nav-item-projects').style.display = 'none';
        if(document.getElementById('nav-item-mukhtars')) document.getElementById('nav-item-mukhtars').style.display = 'none';
        if(document.getElementById('nav-item-tourism')) document.getElementById('nav-item-tourism').style.display = 'block';
    } else {
        if(document.getElementById('nav-item-projects')) document.getElementById('nav-item-projects').style.display = 'block';
        if(document.getElementById('nav-item-mukhtars')) document.getElementById('nav-item-mukhtars').style.display = 'block';
        if(document.getElementById('nav-item-tourism')) document.getElementById('nav-item-tourism').style.display = 'none';
    }

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if(i18n[lang][key]) el.innerHTML = i18n[lang][key];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if(i18n[lang][key]) el.placeholder = i18n[lang][key];
    });

    let visiblePage = Array.from(document.querySelectorAll('main, section')).find(el => !el.classList.contains('d-none'))?.id;
    if(lang === 'en' && (visiblePage === 'projelerPage' || visiblePage === 'muhtarPage')) showPage('home');
    if(lang === 'tr' && visiblePage === 'tourismPage') showPage('home');

    const langIndicator = document.getElementById('admin-lang-indicator');
    if(langIndicator) langIndicator.innerText = lang.toUpperCase();

    if(sessionStorage.getItem('han_session') === 'active') { 
        editState = { slayt: null, icerik: null, muhtar: null, galeri: null, proje: null, ekip: null, video: null, ulasim: null };
        document.querySelectorAll('button[id^="btn-add-"]').forEach(b => b.innerHTML = b.innerHTML.includes('fa-youtube') ? '<i class="fab fa-youtube"></i> Ekle' : 'Ekle');
        document.querySelectorAll('.adm-section input[type="text"], .adm-section input[type="hidden"], .adm-section input[type="file"], .adm-section textarea').forEach(i => i.value = "");
        if(typeof loadAdminData === 'function') loadAdminData(); 
        if(typeof renderAdminLists === 'function') renderAdminLists(); 
    }
    render(); 
}

function render() {
    let cData = data[currentLang]; 
    
    const slider = document.getElementById('sliderItems');
    if(slider) {
        let allSlides = [...cData.slides];
        let sliderDuyurular = cData.duyurular.filter(d => d.isSlider).map(d => ({
            img: d.img, title: d.title, desc: d.content ? d.content.substring(0, 80) + "..." : "", clickType: 'duyuru', id: d.id
        }));
        let finalSlides = [...allSlides, ...sliderDuyurular];

        if(finalSlides.length > 0) {
            slider.innerHTML = finalSlides.map((s, idx) => {
                let onclick = s.clickType === 'duyuru' ? `showDetail('duyuru', ${s.id})` : (s.link ? `window.open('${s.link}', '${s.link.startsWith('http') ? '_blank' : '_self'}')` : '');
                return `<div class="carousel-item ${idx === 0 ? 'active' : ''}" style="${onclick ? 'cursor:pointer;' : ''}" ${onclick ? `onclick="${onclick}"` : ''}><img src="${s.img}" class="w-100" alt="${s.title}"><div class="slider-caption-box shadow-lg"><h2>${s.title}</h2>${s.desc ? `<p class="mb-0 mt-2">${s.desc}</p>` : ''}</div></div>`;
            }).join('');
        } else {
            slider.innerHTML = `<div class="carousel-item active"><img src="https://picsum.photos/seed/han1/1600/600" class="w-100" alt="Han"><div class="slider-caption-box shadow-lg"><h2>Han Belediyesi</h2></div></div>`;
        }
    }
    
    if(document.getElementById('home-baskan-name')) {
        document.getElementById('home-baskan-name').innerText = cData.baskan.name;
        document.getElementById('home-baskan-msg').innerText = cData.baskan.msg;
        document.getElementById('home-baskan-img').src = cData.baskan.img;
        document.getElementById('full-baskan-name').innerText = cData.baskan.name;
        document.getElementById('full-baskan-bio').innerText = cData.baskan.bio;
        document.getElementById('full-baskan-img').src = cData.baskan.img;
    }

    const kadroList = document.getElementById('view-kadro-list');
    if(kadroList) kadroList.innerHTML = cData.kadro.map(k => `<div class="col-md-4 col-sm-6"><div class="card p-4 shadow-sm border-0 border-bottom border-4 border-gold card-hover h-100"><div class="mb-3"><i class="fas fa-user-tie fa-3x text-secondary bg-light p-3 rounded-circle"></i></div><h5 class="fw-bold mb-1">${k.name}</h5><p class="small text-gold fw-bold mb-2">${k.title}</p>${k.mail ? `<a href="mailto:${k.mail}" class="text-muted small text-decoration-none"><i class="fas fa-envelope me-1"></i> ${k.mail}</a>` : ''}</div></div>`).join('');

    const encumenList = document.getElementById('view-encumen-list');
    if(encumenList) encumenList.innerHTML = cData.encumen.map(e => `<div class="col-md-3 col-sm-6"><div class="card p-4 shadow-sm border-0 border-bottom border-4 border-primary card-hover h-100"><div class="mb-3"><i class="fas fa-user fa-2x text-secondary bg-light p-3 rounded-circle"></i></div><h6 class="fw-bold mb-1">${e.name}</h6><p class="small text-primary fw-bold mb-0">${e.title}</p></div></div>`).join('');

    const duyuru = document.getElementById('view-duyuru-list');
    if(duyuru) duyuru.innerHTML = cData.duyurular.slice(0, 3).map(d => `<div class="col-md-4"><div class="card border-0 shadow-sm rounded-4 overflow-hidden card-hover clickable-item h-100" onclick="showDetail('duyuru', ${d.id})"><img src="${d.img}" class="card-img-top" style="height:180px; width:100%; object-fit:cover; object-position:top center; background-color:#f0f2f5;"><div class="card-body p-3"><h6>${d.title}</h6><small class="text-muted">${d.date}</small></div></div></div>`).join('');
    
    const ilan = document.getElementById('view-ilan-list');
    if(ilan) ilan.innerHTML = cData.ilanlar.slice(0, 3).map(i => `<div class="list-group-item list-group-item-action p-3 small clickable-item" onclick="showDetail('ilan', ${i.id})"><b>${i.date}</b><br>${i.title}</div>`).join('');
    
    const arsivDuyuru = document.getElementById('view-arsiv-duyuru-list');
    if(arsivDuyuru) arsivDuyuru.innerHTML = cData.duyurular.map(d => `<div class="col-md-3"><div class="card border-0 shadow-sm rounded-4 overflow-hidden card-hover clickable-item h-100" onclick="showDetail('duyuru', ${d.id})"><img src="${d.img}" class="card-img-top" style="height:160px; width:100%; object-fit:cover; object-position:top center; background-color:#f0f2f5;"><div class="card-body p-3"><h6>${d.title}</h6><small class="text-muted">${d.date}</small></div></div></div>`).join('');

    const arsivIlan = document.getElementById('view-arsiv-ilan-list');
    if(arsivIlan) arsivIlan.innerHTML = cData.ilanlar.map(i => `<div class="list-group-item list-group-item-action p-3 clickable-item" onclick="showDetail('ilan', ${i.id})"><div class="d-flex justify-content-between"><b>${i.title}</b><span class="badge bg-light text-dark border">${i.date}</span></div></div>`).join('');

    const muhtar = document.getElementById('view-muhtar-list');
    if(muhtar) muhtar.innerHTML = cData.muhtarlar.map(m => `<div class="col-md-4"><div class="card p-4 shadow-sm border-0 border-bottom border-4 border-gold card-hover text-center"><h6 class="fw-bold mb-1">${m.name}</h6><p class="small text-gold fw-bold mb-2">${m.mahalle}</p><small>${m.phone}</small></div></div>`).join('');
    
    const galeri = document.getElementById('view-gallery-list');
    if(galeri) galeri.innerHTML = cData.galeri.map(g => `<div class="col-md-3 col-6"><div class="gallery-item shadow-sm"><img src="${g.img}"><div class="gallery-overlay"><h6>${g.title}</h6></div></div></div>`).join('');

    const proje = document.getElementById('view-proje-list');
    if(proje) proje.innerHTML = cData.projeler.map(p => {
        let sKey = p.status === 'Tamamlandı' ? 'status_tamamlandi' : p.status === 'Hazırlanıyor' ? 'status_hazirlaniyor' : 'status_taslak';
        let translatedStatus = i18n[currentLang][sKey] || p.status;
        let color = p.status === 'Tamamlandı' ? 'success' : p.status === 'Hazırlanıyor' ? 'warning' : 'secondary';
        return `<div class="col-md-4"><div class="card border-0 shadow-sm rounded-4 overflow-hidden card-hover h-100"><div class="position-absolute m-3"><span class="badge bg-${color}">${translatedStatus}</span></div><img src="${p.img}" class="card-img-top" style="height:200px; width:100%; object-fit:cover; object-position:top center; background-color:#f0f2f5;"><div class="card-body p-3"><h6 class="fw-bold mb-0">${p.title}</h6></div></div></div>`;
    }).join('');

    const videoList = document.getElementById('view-video-list');
    if(videoList) {
        videoList.innerHTML = cData.videolar.slice(0, 3).map(v => `<div class="col-md-6 col-lg-4"><div class="card border-0 shadow-sm rounded-4 overflow-hidden h-100 bg-white"><div class="ratio ratio-16x9"><iframe src="https://www.youtube.com/embed/${v.ytId}" title="${v.title}" allowfullscreen></iframe></div><div class="card-body p-3"><h6 class="fw-bold mb-0 text-dark">${v.title}</h6></div></div></div>`).join('');
    }

    const allVideoList = document.getElementById('view-all-video-list');
    if(allVideoList) {
        allVideoList.innerHTML = cData.videolar.map(v => `<div class="col-md-6 col-lg-4"><div class="card border-0 shadow-sm rounded-4 overflow-hidden h-100 bg-white"><div class="ratio ratio-16x9"><iframe src="https://www.youtube.com/embed/${v.ytId}" title="${v.title}" allowfullscreen></iframe></div><div class="card-body p-3"><h6 class="fw-bold mb-0 text-dark">${v.title}</h6></div></div></div>`).join('');
    }

    const busHome = document.getElementById('view-bus-home');
    if(busHome) {
        busHome.innerHTML = cData.ulasim.map(u => `<tr><td>${u.route}</td><td>${u.time}</td></tr>`).join('');
    }

    const busUlasim = document.getElementById('view-bus-ulasim');
    if(busUlasim) {
        busUlasim.innerHTML = cData.ulasim.map(u => `<tr><td class="py-3">${u.route}</td><td class="py-3">${u.time}</td></tr>`).join('');
    }
}

function showDetail(type, id) {
    let item, categoryName;
    if(type === 'duyuru') { item = data[currentLang].duyurular.find(x => x.id === id); categoryName = i18n[currentLang].title_news; } 
    else { item = data[currentLang].ilanlar.find(x => x.id === id); categoryName = i18n[currentLang].title_notices; }
    if(!item) return;

    document.getElementById('detailModalLabel').innerText = categoryName;
    document.getElementById('detailModalTitle').innerText = item.title;
    document.getElementById('detailModalDate').innerText = item.date;

    const imgEl = document.getElementById('detailModalImg');
    if(item.img) { imgEl.src = item.img; imgEl.style.display = 'block'; imgEl.classList.remove('zoomed'); imgEl.onclick = function() { this.classList.toggle('zoomed'); }; } 
    else { imgEl.style.display = 'none'; }

    document.getElementById('detailModalContent').innerHTML = item.content || "";
    let modal = new bootstrap.Modal(document.getElementById('detailModal'));
    modal.show();
}

function showPage(p, addToHistory = true) {
    const loader = document.getElementById('page-loader');
    if(loader) loader.classList.add('active'); 

    setTimeout(() => {
        document.querySelectorAll('main, section').forEach(s => s.classList.add('d-none'));
        const page = document.getElementById(p + 'Page');
        if(page) page.classList.remove('d-none');
        
        const gallery = document.getElementById('gallerySection');
        if(gallery) { if(p === 'home') gallery.classList.remove('d-none'); else gallery.classList.add('d-none'); }
        window.scrollTo({ top: 0, behavior: 'smooth' });

        if (addToHistory) { history.pushState({ page: p }, "", "#" + p); }
        if(loader) loader.classList.remove('active'); 
    }, 300); 
}

window.addEventListener('popstate', (event) => {
    if (event.state && event.state.page) { showPage(event.state.page, false); } 
    else { showPage('home', false); }
});

window.addEventListener('hashchange', () => {
    const hash = window.location.hash.replace('#', '');
    if(hash) showPage(hash, false);
});