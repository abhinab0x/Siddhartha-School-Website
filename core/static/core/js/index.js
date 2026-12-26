/* =============================================
   INDEX PAGE — SIDDHARTHA SECONDARY SCHOOL
   File: core/static/core/js/index.js
   ============================================= */

document.addEventListener('DOMContentLoaded', function () {

    /* ── GALLERY LIGHTBOX ──────────────────────── */
    const galleryItems = document.querySelectorAll('.gallery-item img');

    if (galleryItems.length) {
        // Build overlay DOM once
        const overlay = document.createElement('div');
        overlay.id = 'gallery-overlay';
        overlay.setAttribute('role', 'dialog');
        overlay.setAttribute('aria-modal', 'true');
        overlay.setAttribute('aria-label', 'School photo gallery');
        overlay.innerHTML = `
            <div class="glo-backdrop"></div>
            <div class="glo-content">
                <button class="glo-close" aria-label="Close">&times;</button>
                <button class="glo-prev" aria-label="Previous">&#8249;</button>
                <img class="glo-img" alt="">
                <button class="glo-next" aria-label="Next">&#8250;</button>
                <div class="glo-caption"></div>
            </div>
        `;
        document.body.appendChild(overlay);

        // Minimal inline styles for lightbox (so no extra CSS file needed)
        const style = document.createElement('style');
        style.textContent = `
            #gallery-overlay { position:fixed; inset:0; z-index:9999; display:none; align-items:center; justify-content:center; }
            #gallery-overlay.active { display:flex; }
            .glo-backdrop { position:absolute; inset:0; background:rgba(10,22,40,0.92);  cursor:pointer; }
            .glo-content  { position:relative; z-index:1; max-width:95vw; max-height:90vh; display:flex; align-items:center; gap:10px; }
            .glo-img      { max-width:calc(95vw - 108px); max-height:76vh; border-radius:8px; object-fit:contain; box-shadow:0 20px 60px rgba(0,0,0,0.5); }
            .glo-close    { position:absolute; top:-44px; right:0; background:none; border:none; color:#fff; font-size:2rem; cursor:pointer; line-height:1; }
            .glo-prev, .glo-next { background:rgba(255,255,255,0.12); border:1px solid rgba(255,255,255,0.2); color:#fff; border-radius:50%; width:44px; height:44px; font-size:1.4rem; cursor:pointer; display:flex; align-items:center; justify-content:center; flex-shrink:0; transition:background 0.2s; }
            .glo-prev:hover, .glo-next:hover { background:rgba(201,168,76,0.5); }
            .glo-caption  { position:absolute; bottom:-32px; left:0; right:0; text-align:center; color:rgba(255,255,255,0.5); font-size:0.8rem; }
            @media(max-width: 560px) { .glo-content { gap:5px; } .glo-prev, .glo-next { width:34px; height:34px; } .glo-img { max-width:calc(95vw - 78px); } }
        `;
        document.head.appendChild(style);

        const imgs     = Array.from(galleryItems);
        let current    = 0;
        let returnFocus = null;
        const gloImg   = overlay.querySelector('.glo-img');
        const gloCaption = overlay.querySelector('.glo-caption');

        function openAt(idx) {
            if (!overlay.classList.contains('active')) returnFocus = document.activeElement;
            current = (idx + imgs.length) % imgs.length;
            gloImg.src = imgs[current].src;
            gloImg.alt = imgs[current].alt;
            gloCaption.textContent = imgs[current].alt;
            overlay.classList.add('active');
            document.body.style.overflow = 'hidden';
            if (!overlay.contains(document.activeElement)) overlay.querySelector('.glo-close').focus();
        }

        function closeOverlay() {
            overlay.classList.remove('active');
            document.body.style.overflow = '';
            if (returnFocus) returnFocus.focus();
        }

        imgs.forEach((img, i) => img.closest('.gallery-item').addEventListener('click', () => openAt(i)));

        overlay.querySelector('.glo-close').addEventListener('click', closeOverlay);
        overlay.querySelector('.glo-backdrop').addEventListener('click', closeOverlay);
        overlay.querySelector('.glo-prev').addEventListener('click', () => openAt(current - 1));
        overlay.querySelector('.glo-next').addEventListener('click', () => openAt(current + 1));

        document.addEventListener('keydown', e => {
            if (!overlay.classList.contains('active')) return;
            if (e.key === 'Tab') {
                const controls = [...overlay.querySelectorAll('button')];
                const last = controls[controls.length - 1];
                if (e.shiftKey && document.activeElement === controls[0]) { e.preventDefault(); last.focus(); }
                if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); controls[0].focus(); }
            }
            if (e.key === 'Escape')     closeOverlay();
            if (e.key === 'ArrowLeft')  openAt(current - 1);
            if (e.key === 'ArrowRight') openAt(current + 1);
        });
    }


});