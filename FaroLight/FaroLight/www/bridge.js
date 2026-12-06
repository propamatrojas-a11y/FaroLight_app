if (window.parent !== window && sessionStorage.getItem('faroPortal') === 'ok') {
 sessionStorage.setItem('faroLightSession','ok');sessionStorage.setItem('farolight_session','admin');sessionStorage.setItem('farolight_login','1');
 document.documentElement.classList.add('embedded');
 document.addEventListener('click',e=>{if(e.target.closest('#logout,#logoutBtn')){e.preventDefault();e.stopImmediatePropagation();parent.postMessage('faro-logout',location.origin==='null'?'*':location.origin)}},true);
}
