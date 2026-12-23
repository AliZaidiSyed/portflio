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


// Reference-inspired loading screen: show for at least four seconds,
// while waiting for the browser's real page-load event as well.
const siteLoader = document.getElementById('site-loader');
if (siteLoader && document.documentElement.classList.contains('js-enabled')) {
    const progressTrack = document.getElementById('loader-progress');
    const progressBar = document.getElementById('loader-progress-bar');
    const progressLabel = document.getElementById('loader-percent');
    const startedAt = performance.now();
    const minimumDisplayTime = 6000;
    let pageLoaded = document.readyState === 'complete';
    let finished = false;

    const updateProgress = (value) => {
        const progress = Math.max(0, Math.min(100, value));
        progressBar.style.width = `${progress}%`;
        progressLabel.textContent = `${Math.round(progress)}%`;
        progressTrack.setAttribute('aria-valuenow', String(Math.round(progress)));
    };

    // Animate smoothly toward 94%; reserve 100% for the moment the page is ready.
    const progressTimer = window.setInterval(() => {
        const elapsed = performance.now() - startedAt;
        updateProgress(Math.min(94, (elapsed / minimumDisplayTime) * 94));
    }, 50);

    const revealPortfolio = () => {
        if (finished || !pageLoaded) return;
        finished = true;
        window.clearInterval(progressTimer);
        updateProgress(100);
        siteLoader.classList.add('is-hidden');
        document.documentElement.classList.remove('js-enabled');
        window.setTimeout(() => siteLoader.remove(), 700);
    };

    const finishLoading = () => {
        pageLoaded = true;
        const elapsed = performance.now() - startedAt;
        const remaining = Math.max(0, minimumDisplayTime - elapsed);
        window.setTimeout(revealPortfolio, remaining);
    };

    if (pageLoaded) {
        finishLoading();
    } else {
        window.addEventListener('load', finishLoading, { once: true });
    }
}
