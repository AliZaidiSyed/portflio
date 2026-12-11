const dialog=document.getElementById('player'),video=document.getElementById('video'),note=document.getElementById('video-note');let previous=null;
for(const b of document.querySelectorAll('.demo'))b.addEventListener('click',()=>{previous=b;document.getElementById('video-title').textContent=b.dataset.title+' — App Demo';note.textContent='Use the video controls to pause, seek or enter fullscreen.';dialog.showModal();document.body.classList.add('modal-open');video.src=b.dataset.video;video.play().catch(()=>{note.textContent='Press play to start the video.'})});
dialog.querySelector('.close').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});dialog.addEventListener('close',()=>{video.pause();video.removeAttribute('src');video.load();document.body.classList.remove('modal-open');previous?.focus()});video.addEventListener('error',()=>{if(video.getAttribute('src'))note.textContent='Video could not load. Keep the videos folder next to index.html.'});
const menu=document.querySelector('.menu'),nav=document.getElementById('navlinks');menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}));
const sections=[...document.querySelectorAll('main section[id]')];function active(){let current=sections[0].id;for(const s of sections)if(s.getBoundingClientRect().top<=150)current=s.id;if(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-4)current='contact';for(const a of nav.querySelectorAll('a')){const selected=a.hash==='#'+current;a.classList.toggle('active',selected);if(selected)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')}}window.addEventListener('scroll',active,{passive:true});active();

const profileImage = document.querySelector('.portrait img');
if (profileImage) {
    const showProfile = () => {
        if (profileImage.naturalWidth > 0) profileImage.classList.add('is-loaded');
    };
    profileImage.addEventListener('load', showProfile);
    profileImage.addEventListener('error', () => profileImage.classList.remove('is-loaded'));
    if (profileImage.complete) showProfile();
}
