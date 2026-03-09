let editState = { slayt: null, icerik: null, muhtar: null, galeri: null, proje: null, ekip: null, video: null, ulasim: null };
let isPreviewing = false;
let currentUserIP = "Yükleniyor..."; 
let currentLang = localStorage.getItem('han_lang') || 'tr';
let data;

try {
    let stored = JSON.parse(localStorage.getItem('han_bel_db'));
    if (stored && !stored.tr) { data = { tr: stored, en: defaultData.en, logs: stored.logs || [] }; } 
    else if (stored) { data = stored; } 
    else { data = defaultData; }
    
    if(!data.logs) data.logs = []; 

    ['tr', 'en'].forEach(l => {
        if(!data[l].projeler) data[l].projeler = [...defaultData[l].projeler];
        if(!data[l].kadro) data[l].kadro = [...defaultData[l].kadro];
        if(!data[l].encumen) data[l].encumen = [...defaultData[l].encumen];
        if(!data[l].videolar) data[l].videolar = [...defaultData[l].videolar];
        if(!data[l].slides || data[l].slides.length === 0) data[l].slides = [...defaultData[l].slides];
        if(!data[l].duyurular) data[l].duyurular = [];
        if(!data[l].ilanlar) data[l].ilanlar = [];
        if(!data[l].muhtarlar) data[l].muhtarlar = [];
        if(!data[l].galeri) data[l].galeri = [];
        if(!data[l].baskan) data[l].baskan = defaultData[l].baskan;
        if(!data[l].ulasim) data[l].ulasim = [...defaultData[l].ulasim];
    });
} catch(e) { data = defaultData; }

async function fetchUserIP() {
    try {
        const response = await fetch('https://api.ipify.org?format=json');
        const result = await response.json();
        currentUserIP = result.ip;
    } catch (e) {
        currentUserIP = "Bilinmiyor";
    }
}

function addLog(action, detail) {
    if(!data.logs) data.logs = [];
    const username = sessionStorage.getItem('han_user') || 'Otomasyon';
    const role = sessionStorage.getItem('han_role') || 'Sistem';
    const userObj = USERS[username];
    const displayName = userObj ? userObj.name : username;
    const dateStr = new Date().toLocaleString('tr-TR');
    
    data.logs.unshift({ id: Date.now(), user: displayName, role: role.toUpperCase(), ip: currentUserIP, action: action, detail: detail, date: dateStr });
    if(data.logs.length > 200) data.logs.pop(); 
    localStorage.setItem('han_bel_db', JSON.stringify(data));
}

function clearLogs() {
    if(!confirm('Tüm log geçmişini silmek istediğinize emin misiniz?')) return;
    data.logs = [];
    addLog('Temizleme', 'Developer tarafından tüm sistem logları sıfırlandı.');
    save();
}

function optimizeStorage() {
    let base64Items = [];
    let cData = data[currentLang];
    const collect = (arr, type) => { arr.forEach(item => { if(item.img && item.img.startsWith('data:image')) base64Items.push({item, type}); }); };
    
    collect(cData.slides, 'slides'); collect(cData.duyurular, 'duyurular');
    collect(cData.projeler, 'projeler'); collect(cData.galeri, 'galeri');

    if(base64Items.length > 25) {
        base64Items.sort((a, b) => a.item.id - b.item.id); 
        for(let i = 0; i < base64Items.length - 25; i++) {
            let obj = base64Items[i].item;
            obj.img = `https://picsum.photos/seed/${obj.id}/800/600`; 
            addLog('Sistem Otomasyonu', `Hafıza limiti aşıldığı için eski görsel otomatik silindi (ID: ${obj.id})`);
        }
    }
}

function save() { 
    optimizeStorage(); 
    localStorage.setItem('han_bel_db', JSON.stringify(data)); 
    if(typeof render === 'function') render(); 
    if(sessionStorage.getItem('han_session') === 'active' && typeof renderAdminLists === 'function') renderAdminLists(); 
}

window.handleImageUpload = function(inputElement, targetHiddenId, targetUrlId) {
    const file = inputElement.files[0];
    if(!file) return;
    if(targetUrlId) document.getElementById(targetUrlId).value = ''; 

    const reader = new FileReader();
    reader.onload = function(event) {
        const img = new Image();
        img.onload = function() {
            const canvas = document.createElement('canvas');
            const MAX_WIDTH = 1200; const MAX_HEIGHT = 1200;
            let width = img.width; let height = img.height;
            if (width > height) { if (width > MAX_WIDTH) { height *= MAX_WIDTH / width; width = MAX_WIDTH; } } 
            else { if (height > MAX_HEIGHT) { width *= MAX_HEIGHT / height; height = MAX_HEIGHT; } }
            canvas.width = width; canvas.height = height;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, width, height);

            const compressedBase64 = canvas.toDataURL('image/webp', 0.6);
            document.getElementById(targetHiddenId).value = compressedBase64;
            addLog('Dosya Yükleme', `WebP formatında resim yüklendi.`);

            if(targetHiddenId === 'inp-b-img-hidden') {
                data[currentLang].baskan.img = compressedBase64;
                render();
            }
        };
        img.src = event.target.result;
    };
    reader.readAsDataURL(file);
};

function getFinalImageValue(hiddenId, urlId, seed) {
    const hiddenVal = document.getElementById(hiddenId) ? document.getElementById(hiddenId).value : '';
    const urlVal = document.getElementById(urlId) ? document.getElementById(urlId).value : '';
    if(hiddenVal && hiddenVal.startsWith('data:image')) return hiddenVal;
    if(urlVal && urlVal.trim() !== '') return urlVal.trim();
    return `https://picsum.photos/seed/${seed}/800/600`;
}

function getYouTubeId(url) { const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/; const match = url.match(regExp); return (match && match[2].length === 11) ? match[2] : null; }