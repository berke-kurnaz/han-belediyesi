async function login() { 
    const u = document.getElementById('adm-u').value;
    const p = document.getElementById('adm-p').value;
    
    if(USERS[u] && USERS[u].pass === p) { 
        sessionStorage.setItem('han_session', 'active'); 
        sessionStorage.setItem('han_user', u);
        sessionStorage.setItem('han_role', USERS[u].role);
        
        let modal = bootstrap.Modal.getInstance(document.getElementById('adminLoginModal')); 
        if(modal) modal.hide(); 
        
        addLog('Giriş', 'Sisteme başarıyla giriş yapıldı.');
        checkSession(); 
    } else {
        alert("Kullanıcı adı veya şifre hatalı!"); 
    }
}

function logout() { 
    addLog('Çıkış', 'Sistemden güvenli çıkış yapıldı.');
    sessionStorage.removeItem('han_session'); 
    sessionStorage.removeItem('han_user');
    sessionStorage.removeItem('han_role');
    location.reload(); 
}

function checkSession() { 
    if(sessionStorage.getItem('han_session') === 'active') { 
        document.getElementById('public-site').classList.add('d-none'); 
        document.getElementById('admin-panel').classList.remove('d-none'); 
        
        const role = sessionStorage.getItem('han_role');
        const username = sessionStorage.getItem('han_user');
        
        const roleBadge = document.getElementById('admin-role-badge');
        if(roleBadge) roleBadge.innerText = USERS[username]?.name || 'Yetkili';

        const logsBtn = document.getElementById('btn-adm-logs');
        const devBtn = document.getElementById('btn-adm-dev');
        
        if(role === 'developer') {
            if(logsBtn) logsBtn.style.display = 'block';
            if(devBtn) devBtn.style.display = 'block';
            if(typeof updateDevStats === 'function') updateDevStats();
        } else {
            if(logsBtn) logsBtn.style.display = 'none';
            if(devBtn) devBtn.style.display = 'none';
        }

        if(typeof loadAdminData === 'function') loadAdminData(); 
        if(typeof renderAdminLists === 'function') renderAdminLists(); 
    } 
}