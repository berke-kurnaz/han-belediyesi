function updateDevStats() {
    const storageStr = localStorage.getItem('han_bel_db') || '';
    const kb = (storageStr.length / 1024).toFixed(2);
    if(document.getElementById('dev-storage-usage')) document.getElementById('dev-storage-usage').innerText = kb + ' KB / 5000 KB';
    if(document.getElementById('dev-news-count')) document.getElementById('dev-news-count').innerText = data[currentLang].duyurular.length;
    if(document.getElementById('dev-notice-count')) document.getElementById('dev-notice-count').innerText = data[currentLang].ilanlar.length;
    if(document.getElementById('dev-ip-address')) document.getElementById('dev-ip-address').innerText = currentUserIP;
}

function exportDatabase() {
    addLog('Yedekleme', 'Veritabanı yedeği bilgisayara indirildi.');
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(data));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", "han_belediyesi_backup_" + Date.now() + ".json");
    document.body.appendChild(downloadAnchorNode); 
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
}

function importDatabase(event) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const importedData = JSON.parse(e.target.result);
            if(importedData && importedData.tr && importedData.en) {
                data = importedData;
                addLog('Geri Yükleme', 'Sistem yedeği dışarıdan başarıyla yüklendi.');
                save();
                alert("Veritabanı başarıyla geri yüklendi!");
                location.reload();
            } else { alert("Geçersiz veya bozuk yedek dosyası!"); }
        } catch(err) { alert("Dosya okuma hatası!"); }
    };
    reader.readAsText(file);
}

function factoryReset() {
    if(confirm("TÜM VERİLER SİLİNECEK VE İLK GÜNKÜ FABRİKA AYARLARINA DÖNÜLECEK! Emin misiniz?")) {
        localStorage.removeItem('han_bel_db');
        alert("Sistem sıfırlandı. Sayfa yeniden başlatılıyor...");
        location.reload();
    }
}

function togglePreview() {
    isPreviewing = !isPreviewing;
    if(isPreviewing) {
        document.getElementById('admin-panel').classList.add('d-none'); document.getElementById('public-site').classList.remove('d-none');
        let btn = document.createElement('button'); btn.id = 'backToAdminBtn'; btn.className = 'btn btn-danger position-fixed bottom-0 end-0 m-4 rounded-pill px-4 py-2 shadow-lg'; btn.innerHTML = '<i class="fas fa-arrow-left me-2"></i>Admin Panele Dön'; btn.style.zIndex = "9999"; btn.onclick = togglePreview; document.body.appendChild(btn);
    } else {
        document.getElementById('admin-panel').classList.remove('d-none'); document.getElementById('public-site').classList.add('d-none');
        let btn = document.getElementById('backToAdminBtn'); if(btn) btn.remove();
    }
}

function switchAdminTab(t) {
    document.querySelectorAll('.adm-section').forEach(s => s.classList.add('d-none')); document.querySelectorAll('.admin-nav-item').forEach(n => n.classList.remove('active'));
    document.getElementById('adm-tab-' + t).classList.remove('d-none'); document.getElementById('btn-adm-' + t).classList.add('active'); document.getElementById('adm-tab-title').innerText = document.getElementById('btn-adm-' + t).innerText;
    editState = { slayt: null, icerik: null, muhtar: null, galeri: null, proje: null, ekip: null, video: null, ulasim: null }; 
    
    document.querySelectorAll('button[id^="btn-add-"]').forEach(b => b.innerHTML = b.innerHTML.includes('fa-youtube') ? '<i class="fab fa-youtube"></i> Ekle' : 'Ekle');
    document.querySelectorAll('.adm-section input[type="text"], .adm-section input[type="hidden"], .adm-section input[type="file"], .adm-section textarea').forEach(i => i.value = "");
    if(document.getElementById('inp-e-type')) document.getElementById('inp-e-type').disabled = false; if(document.getElementById('inp-i-type')) document.getElementById('inp-i-type').disabled = false;
    
    if(t === 'baskan') loadAdminData(); 
    if(t === 'dev') updateDevStats();
    renderAdminLists();
}

function loadAdminData() { 
    const bImg = data[currentLang].baskan.img;
    document.getElementById('inp-b-name').value = data[currentLang].baskan.name; 
    document.getElementById('inp-b-msg').value = data[currentLang].baskan.msg; 
    document.getElementById('inp-b-bio').value = data[currentLang].baskan.bio; 
    if(bImg && bImg.startsWith('data:image')) { document.getElementById('inp-b-img-hidden').value = bImg; document.getElementById('inp-b-img-url').value = ''; } 
    else { document.getElementById('inp-b-img-url').value = bImg; document.getElementById('inp-b-img-hidden').value = ''; }
}

function saveBaskan() { data[currentLang].baskan.name = document.getElementById('inp-b-name').value; data[currentLang].baskan.msg = document.getElementById('inp-b-msg').value; data[currentLang].baskan.bio = document.getElementById('inp-b-bio').value; data[currentLang].baskan.img = getFinalImageValue('inp-b-img-hidden', 'inp-b-img-url', 'baskan'); addLog('Güncelleme', 'Başkan bilgileri düzenlendi.'); save(); let btn = document.getElementById('btn-save-baskan'); btn.innerText = "Güncellendi!"; setTimeout(() => btn.innerText = "Bilgileri Kalıcı Kaydet", 1500); }

function addSlayt() { 
    const title = document.getElementById('inp-s-title').value, desc = document.getElementById('inp-s-desc').value, link = document.getElementById('inp-s-link').value;
    const img = getFinalImageValue('inp-s-img-hidden', 'inp-s-img-url', Date.now());
    if(!title) return alert("Başlık boş bırakılamaz!"); 
    if(editState.slayt) { let s = data[currentLang].slides.find(x => x.id === editState.slayt); if(s) { s.title = title; s.img = img; s.desc = desc; s.link = link; addLog('Güncelleme', `Slayt düzenlendi: ${title}`); } editState.slayt = null; document.getElementById('btn-add-slayt').innerText = "Ekle"; } 
    else { data[currentLang].slides.push({id: Date.now(), title, img, desc, link}); addLog('Ekleme', `Yeni slayt eklendi: ${title}`); } 
    save(); document.getElementById('inp-s-title').value = ''; document.getElementById('inp-s-img-url').value = ''; document.getElementById('inp-s-img-hidden').value = ''; if(document.getElementById('inp-s-img-file')) document.getElementById('inp-s-img-file').value = ''; document.getElementById('inp-s-desc').value = ''; document.getElementById('inp-s-link').value = '';
}

function addVideo() { 
    const title = document.getElementById('inp-v-title').value, url = document.getElementById('inp-v-url').value, ytId = getYouTubeId(url); 
    if(!title || !url) return alert("Başlık ve link boş olamaz!"); if(!ytId) return alert("Geçerli bir YouTube linki girin!"); 
    if(editState.video) { let v = data[currentLang].videolar.find(x => x.id === editState.video); if(v) { v.title = title; v.url = url; v.ytId = ytId; addLog('Güncelleme', `Video düzenlendi: ${title}`); } editState.video = null; document.getElementById('btn-add-video').innerHTML = '<i class="fab fa-youtube"></i> Ekle'; } 
    else { data[currentLang].videolar.push({id: Date.now(), title, url, ytId}); addLog('Ekleme', `Yeni video eklendi: ${title}`); } 
    if(data[currentLang].videolar.length > 15) { data[currentLang].videolar.shift(); addLog('Sistem Otomasyonu', `Video limiti dolduğu için eski video silindi.`); }
    save(); document.getElementById('inp-v-title').value = ''; document.getElementById('inp-v-url').value = ''; 
}

function addEkip() { const type = document.getElementById('inp-e-type').value, name = document.getElementById('inp-e-name').value, title = document.getElementById('inp-e-title').value, mail = document.getElementById('inp-e-mail').value; if(!name || !title) return alert("İsim ve unvan boş bırakılamaz!"); if(editState.ekip) { let foundKadro = data[currentLang].kadro.find(x => x.id === editState.ekip), foundEncumen = data[currentLang].encumen.find(x => x.id === editState.ekip); if(foundKadro) { foundKadro.name = name; foundKadro.title = title; foundKadro.mail = mail; } else if(foundEncumen) { foundEncumen.name = name; foundEncumen.title = title; foundEncumen.mail = mail; } addLog('Güncelleme', `Personel/Encümen düzenlendi: ${name}`); editState.ekip = null; document.getElementById('btn-add-ekip').innerText = "Ekle"; document.getElementById('inp-e-type').disabled = false; } else { if(type === 'kadro') data[currentLang].kadro.push({id: Date.now(), name, title, mail}); else data[currentLang].encumen.push({id: Date.now(), name, title, mail}); addLog('Ekleme', `Yeni Personel/Encümen eklendi: ${name}`); } save(); document.getElementById('inp-e-name').value = ''; document.getElementById('inp-e-title').value = ''; document.getElementById('inp-e-mail').value = ''; }

function addProje() { const title = document.getElementById('inp-p-title').value, status = document.getElementById('inp-p-status').value; const img = getFinalImageValue('inp-p-img-hidden', 'inp-p-img-url', Date.now()); if(!title) return alert("Boş bırakılamaz!"); if(editState.proje) { let p = data[currentLang].projeler.find(x => x.id === editState.proje); if(p) { p.title = title; p.status = status; p.img = img; addLog('Güncelleme', `Proje düzenlendi: ${title}`); } editState.proje = null; document.getElementById('btn-add-proje').innerText = "Ekle"; } else { data[currentLang].projeler.push({id: Date.now(), title, status, img}); addLog('Ekleme', `Yeni proje eklendi: ${title}`); } save(); document.getElementById('inp-p-title').value = ''; document.getElementById('inp-p-img-url').value = ''; document.getElementById('inp-p-img-hidden').value = ''; if(document.getElementById('inp-p-img-file')) document.getElementById('inp-p-img-file').value = ''; }

function addIcerik() { 
    const type = document.getElementById('inp-i-type').value, title = document.getElementById('inp-i-title').value; 
    const customDate = document.getElementById('inp-i-date') ? document.getElementById('inp-i-date').value : '';
    const finalDate = customDate.trim() !== '' ? customDate : new Date().toLocaleDateString('tr-TR');
    const img = getFinalImageValue('inp-i-img-hidden', 'inp-i-img-url', Date.now()), content = document.getElementById('inp-i-content') ? document.getElementById('inp-i-content').value : ''; 
    const isSlider = document.getElementById('inp-i-slider') ? document.getElementById('inp-i-slider').checked : false; 
    if(!title) return alert("Başlık boş olamaz!"); 
    
    let list = type === 'duyuru' ? data[currentLang].duyurular : data[currentLang].ilanlar;

    if(editState.icerik) { 
        let i = list.find(x => x.id === editState.icerik); 
        if(i) { i.title = title; i.content = content; i.date = finalDate; if(type === 'duyuru') { i.img = img; i.isSlider = isSlider; } addLog('Güncelleme', `Haber/İlan düzenlendi: ${title}`); } 
        editState.icerik = null; document.getElementById('btn-add-icerik').innerText = "Yayınla"; document.getElementById('inp-i-type').disabled = false; 
    } else { 
        let item = {id: Date.now(), title, content, img: type === 'duyuru' ? img : '', date: finalDate, isSlider: type === 'duyuru' ? isSlider : false}; 
        list.push(item); 
        addLog('Ekleme', `Yeni ${type === 'duyuru' ? 'Haber' : 'İlan'} eklendi: ${title}`); 
    } 

    list.sort((a, b) => {
        let parseDate = (d) => { let p = d.split('.'); return p.length === 3 ? new Date(p[2], p[1]-1, p[0]).getTime() : 0; };
        return parseDate(b.date) - parseDate(a.date);
    });

    if(list.length > 15) { list.pop(); addLog('Sistem Otomasyonu', `${type === 'duyuru' ? 'Haber' : 'İlan'} limiti dolduğu için en eski kayıt silindi.`); }
    save(); 
    document.getElementById('inp-i-title').value = ''; document.getElementById('inp-i-date').value = ''; document.getElementById('inp-i-img-url').value = ''; document.getElementById('inp-i-img-hidden').value = ''; if(document.getElementById('inp-i-img-file')) document.getElementById('inp-i-img-file').value = ''; if(document.getElementById('inp-i-content')) document.getElementById('inp-i-content').value = ''; if(document.getElementById('inp-i-slider')) document.getElementById('inp-i-slider').checked = false; 
}

function addMuhtar() { const name = document.getElementById('inp-m-name').value, mah = document.getElementById('inp-m-mah').value, tel = document.getElementById('inp-m-tel').value; if(!name || !mah) return alert("Boş bırakılamaz!"); if(editState.muhtar) { let m = data[currentLang].muhtarlar.find(x => x.id === editState.muhtar); if(m) { m.name = name; m.mahalle = mah; m.phone = tel; addLog('Güncelleme', `Muhtar düzenlendi: ${name}`); } editState.muhtar = null; document.getElementById('btn-add-muhtar').innerText = "Ekle"; } else { data[currentLang].muhtarlar.push({id: Date.now(), name, mahalle: mah, phone: tel}); addLog('Ekleme', `Yeni muhtar eklendi: ${name}`); } save(); document.getElementById('inp-m-name').value = ''; document.getElementById('inp-m-mah').value = ''; document.getElementById('inp-m-tel').value = ''; }

function addGaleri() { 
    const title = document.getElementById('inp-g-title').value; const img = getFinalImageValue('inp-g-img-hidden', 'inp-g-img-url', Date.now()); 
    if(!title) return alert("Boş bırakılamaz!"); 
    if(editState.galeri) { let g = data[currentLang].galeri.find(x => x.id === editState.galeri); if(g) { g.title = title; g.img = img; addLog('Güncelleme', `Fotoğraf düzenlendi: ${title}`); } editState.galeri = null; document.getElementById('btn-add-galeri').innerText = "Ekle"; } 
    else { data[currentLang].galeri.push({id: Date.now(), title, img}); addLog('Ekleme', `Galeriye fotoğraf eklendi: ${title}`); } 
    if(data[currentLang].galeri.length > 15) { data[currentLang].galeri.shift(); addLog('Sistem Otomasyonu', `Galeri limiti dolduğu için eski fotoğraf silindi.`); }
    save(); document.getElementById('inp-g-title').value = ''; document.getElementById('inp-g-img-url').value = ''; document.getElementById('inp-g-img-hidden').value = ''; if(document.getElementById('inp-g-img-file')) document.getElementById('inp-g-img-file').value = ''; 
}

function addUlasim() { 
    const route = document.getElementById('inp-u-route').value, time = document.getElementById('inp-u-time').value; 
    if(!route || !time) return alert("Boş bırakılamaz!"); 
    if(editState.ulasim) { 
        let u = data[currentLang].ulasim.find(x => x.id === editState.ulasim); 
        if(u) { u.route = route; u.time = time; addLog('Güncelleme', `Otobüs saati düzenlendi: ${route}`); } 
        editState.ulasim = null; document.getElementById('btn-add-ulasim').innerText = "Ekle"; 
    } else { 
        data[currentLang].ulasim.push({id: Date.now(), route, time}); addLog('Ekleme', `Yeni otobüs saati eklendi: ${route}`); 
    } 
    save(); document.getElementById('inp-u-route').value = ''; document.getElementById('inp-u-time').value = ''; 
}

function editItem(type, id) {
    let cData = data[currentLang];
    if(type === 'slides') { let s = cData.slides.find(x => x.id === id); document.getElementById('inp-s-title').value = s.title; if(s.img.startsWith('data:image')){ document.getElementById('inp-s-img-hidden').value = s.img; document.getElementById('inp-s-img-url').value = ''; } else { document.getElementById('inp-s-img-url').value = s.img; document.getElementById('inp-s-img-hidden').value = ''; } document.getElementById('inp-s-desc').value = s.desc || ''; document.getElementById('inp-s-link').value = s.link || ''; editState.slayt = id; document.getElementById('btn-add-slayt').innerText = "Güncelle"; }
    else if(type === 'duyuru' || type === 'ilan') { 
        let s = type === 'duyuru' ? cData.duyurular.find(x => x.id === id) : cData.ilanlar.find(x => x.id === id); 
        document.getElementById('inp-i-type').value = type; document.getElementById('inp-i-type').disabled = true; document.getElementById('inp-i-title').value = s.title; document.getElementById('inp-i-date').value = s.date || ''; 
        if(s.img && s.img.startsWith('data:image')){ document.getElementById('inp-i-img-hidden').value = s.img; document.getElementById('inp-i-img-url').value = ''; } else { document.getElementById('inp-i-img-url').value = s.img || ''; document.getElementById('inp-i-img-hidden').value = ''; } 
        if(document.getElementById('inp-i-content')) document.getElementById('inp-i-content').value = s.content || ''; 
        if(document.getElementById('inp-i-slider') && type === 'duyuru') document.getElementById('inp-i-slider').checked = s.isSlider || false; 
        editState.icerik = id; document.getElementById('btn-add-icerik').innerText = "Güncelle"; 
    }
    else if(type === 'kadro' || type === 'encumen') { let s = type === 'kadro' ? cData.kadro.find(x => x.id === id) : cData.encumen.find(x => x.id === id); document.getElementById('inp-e-type').value = type; document.getElementById('inp-e-type').disabled = true; document.getElementById('inp-e-name').value = s.name; document.getElementById('inp-e-title').value = s.title; document.getElementById('inp-e-mail').value = s.mail || ''; editState.ekip = id; document.getElementById('btn-add-ekip').innerText = "Güncelle"; }
    else if(type === 'video') { let v = cData.videolar.find(x => x.id === id); document.getElementById('inp-v-title').value = v.title; document.getElementById('inp-v-url').value = v.url; editState.video = id; document.getElementById('btn-add-video').innerHTML = '<i class="fab fa-youtube"></i> Güncelle'; }
    else if(type === 'muhtar') { let m = cData.muhtarlar.find(x => x.id === id); document.getElementById('inp-m-name').value = m.name; document.getElementById('inp-m-mah').value = m.mahalle; document.getElementById('inp-m-tel').value = m.phone; editState.muhtar = id; document.getElementById('btn-add-muhtar').innerText = "Güncelle"; }
    else if(type === 'galeri') { let g = cData.galeri.find(x => x.id === id); document.getElementById('inp-g-title').value = g.title; if(g.img.startsWith('data:image')){ document.getElementById('inp-g-img-hidden').value = g.img; document.getElementById('inp-g-img-url').value = ''; } else { document.getElementById('inp-g-img-url').value = g.img; document.getElementById('inp-g-img-hidden').value = ''; } editState.galeri = id; document.getElementById('btn-add-galeri').innerText = "Güncelle"; }
    else if(type === 'proje') { let p = cData.projeler.find(x => x.id === id); document.getElementById('inp-p-title').value = p.title; document.getElementById('inp-p-status').value = p.status; if(p.img.startsWith('data:image')){ document.getElementById('inp-p-img-hidden').value = p.img; document.getElementById('inp-p-img-url').value = ''; } else { document.getElementById('inp-p-img-url').value = p.img; document.getElementById('inp-p-img-hidden').value = ''; } editState.proje = id; document.getElementById('btn-add-proje').innerText = "Güncelle"; }
    else if(type === 'ulasim') { let u = cData.ulasim.find(x => x.id === id); document.getElementById('inp-u-route').value = u.route; document.getElementById('inp-u-time').value = u.time; editState.ulasim = id; document.getElementById('btn-add-ulasim').innerText = "Güncelle"; }
}

function deleteItem(type, id) { 
    if(!confirm('Silmek istediğinize emin misiniz?')) return; 
    let cData = data[currentLang];
    addLog('Silme', `Sistemden bir öğe (${type}) kalıcı olarak silindi.`);
    if(type === 'slides') cData.slides = cData.slides.filter(x => x.id !== id); 
    else if(type === 'galeri') cData.galeri = cData.galeri.filter(x => x.id !== id); 
    else if(type === 'muhtar') cData.muhtarlar = cData.muhtarlar.filter(x => x.id !== id); 
    else if(type === 'duyuru') cData.duyurular = cData.duyurular.filter(x => x.id !== id); 
    else if(type === 'ilan') cData.ilanlar = cData.ilanlar.filter(x => x.id !== id); 
    else if(type === 'proje') cData.projeler = cData.projeler.filter(x => x.id !== id); 
    else if(type === 'kadro') cData.kadro = cData.kadro.filter(x => x.id !== id); 
    else if(type === 'encumen') cData.encumen = cData.encumen.filter(x => x.id !== id); 
    else if(type === 'video') cData.videolar = cData.videolar.filter(x => x.id !== id); 
    else if(type === 'ulasim') cData.ulasim = cData.ulasim.filter(x => x.id !== id);
    save(); 
}

function renderAdminLists() {
    let cData = data[currentLang];
    
    const logList = document.getElementById('adm-log-list');
    if(logList && data.logs) {
        logList.innerHTML = data.logs.map(log => `
            <tr>
                <td class="text-muted">${log.date}</td>
                <td class="fw-bold">${log.user}</td>
                <td><span class="badge bg-secondary">${log.role}</span></td>
                <td class="font-monospace text-muted">${log.ip || 'Bilinmiyor'}</td>
                <td><span class="badge ${log.action === 'Silme' ? 'bg-danger' : log.action === 'Ekleme' ? 'bg-success' : log.action === 'Giriş' ? 'bg-primary' : 'bg-warning text-dark'}">${log.action}</span></td>
                <td>${log.detail}</td>
            </tr>
        `).join('');
    }

    const mapList = [
        {el: 'adm-slayt-list', arr: cData.slides, t: 'slides', lbl: 'title'}, 
        {el: 'adm-duyuru-list', arr: cData.duyurular, t: 'duyuru', lbl: 'title', checkSlider: true},
        {el: 'adm-ilan-list', arr: cData.ilanlar, t: 'ilan', lbl: 'title'}, 
        {el: 'adm-muhtar-list', arr: cData.muhtarlar, t: 'muhtar', lbl: 'name'},
        {el: 'adm-galeri-list', arr: cData.galeri, t: 'galeri', lbl: 'title'}, 
        {el: 'adm-kadro-list', arr: cData.kadro, t: 'kadro', lbl: 'name'}, 
        {el: 'adm-encumen-list', arr: cData.encumen, t: 'encumen', lbl: 'name'}, 
        {el: 'adm-video-list', arr: cData.videolar, t: 'video', lbl: 'title'},
        {el: 'adm-ulasim-list', arr: cData.ulasim, t: 'ulasim', lbl: 'route'}
    ];
    mapList.forEach(m => {
        let el = document.getElementById(m.el);
        if(el) el.innerHTML = m.arr.map(x => `<div class="list-group-item d-flex justify-content-between align-items-center"><span>${x[m.lbl]} ${x.title && m.t !== 'video' && m.t !== 'slides' && m.t !== 'duyuru' && m.t !== 'ilan' ? `(${x.title})` : ''} ${m.checkSlider && x.isSlider ? '<span class="badge bg-danger ms-2">Slider</span>' : ''}</span><div><button class="btn btn-sm btn-warning me-1" onclick="editItem('${m.t}', ${x.id})">Düzenle</button><button class="btn btn-sm btn-danger" onclick="deleteItem('${m.t}', ${x.id})">Sil</button></div></div>`).join('');
    });
    const pList = document.getElementById('adm-proje-list');
    if(pList) pList.innerHTML = cData.projeler.map(p => `<div class="list-group-item d-flex justify-content-between align-items-center"><span><b>[${p.status}]</b> ${p.title}</span><div><button class="btn btn-sm btn-warning me-1" onclick="editItem('proje', ${p.id})">Düzenle</button><button class="btn btn-sm btn-danger" onclick="deleteItem('proje', ${p.id})">Sil</button></div></div>`).join('');
}