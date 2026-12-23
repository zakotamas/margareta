document.addEventListener('DOMContentLoaded', () => {
    /* =========================================
       1. NAVIGÁCIÓ & MOBIL MENÜ
       ========================================= */
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    hamburger.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('open');
        hamburger.setAttribute('aria-expanded', isOpen);
    });

    // Menü bezárása linkre kattintáskor mobilon
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('open');
            hamburger.setAttribute('aria-expanded', 'false');
        });
    });

    /* =========================================
       2. EREDMÉNYKÖZPONT & SZŰRHETŐ RANGLISTA
       ========================================= */
    const leaderboardData = [
        // 2026 - Egyéni
        { year: '2026', tournament: 'oszi-kupa', tournamentName: 'Margaréta Őszi Kupa', type: 'egyeni', name: 'Kovács Péter', split: '384 / 198', score: 582 },
        { year: '2026', tournament: 'oszi-kupa', tournamentName: 'Margaréta Őszi Kupa', type: 'egyeni', name: 'Nagy Tamás', split: '378 / 193', score: 571 },
        { year: '2026', tournament: 'varosi-bajnoksag', tournamentName: 'Városi Amatőr Bajnokság', type: 'egyeni', name: 'Szabó Gábor', split: '372 / 192', score: 564 },
        { year: '2026', tournament: 'tavaszi-nyito', tournamentName: 'Tavaszi Nyitóverseny', type: 'egyeni', name: 'Tóth László', split: '366 / 186', score: 552 },
        { year: '2026', tournament: 'varosi-bajnoksag', tournamentName: 'Városi Amatőr Bajnokság', type: 'egyeni', name: 'Horváth Balázs', split: '360 / 181', score: 541 },
        
        // 2026 - Csapat
        { year: '2026', tournament: 'oszi-kupa', tournamentName: 'Margaréta Őszi Kupa', type: 'csapat', name: 'Margaréta SE I.', split: '1490 / 742', score: 2232 },
        { year: '2026', tournament: 'varosi-bajnoksag', tournamentName: 'Városi Amatőr Bajnokság', type: 'csapat', name: 'Zalai Gurítók', split: '1455 / 715', score: 2170 },
        { year: '2026', tournament: 'tavaszi-nyito', tournamentName: 'Tavaszi Nyitóverseny', type: 'csapat', name: 'Arany Bábuk Klub', split: '1420 / 698', score: 2118 },

        // 2025 - Egyéni & Csapat
        { year: '2025', tournament: 'oszi-kupa', tournamentName: 'Margaréta Őszi Kupa', type: 'egyeni', name: 'Nagy Tamás', split: '380 / 196', score: 576 },
        { year: '2025', tournament: 'varosi-bajnoksag', tournamentName: 'Városi Amatőr Bajnokság', type: 'egyeni', name: 'Kovács Péter', split: '375 / 190', score: 565 },
        { year: '2025', tournament: 'oszi-kupa', tournamentName: 'Margaréta Őszi Kupa', type: 'csapat', name: 'Margaréta SE I.', split: '1475 / 730', score: 2205 }
    ];

    let currentType = 'egyeni';
    const yearSelect = document.getElementById('filter-year');
    const tournamentSelect = document.getElementById('filter-tournament');
    const toggleBtns = document.querySelectorAll('.toggle-btn');
    const leaderboardBody = document.getElementById('leaderboard-body');
    const colNameHeader = document.getElementById('col-name-header');

    function renderLeaderboard() {
        const selectedYear = yearSelect.value;
        const selectedTour = tournamentSelect.value;

        colNameHeader.textContent = currentType === 'egyeni' ? 'Versenyző' : 'Csapat neve';

        const filtered = leaderboardData
            .filter(item => item.year === selectedYear)
            .filter(item => item.type === currentType)
            .filter(item => selectedTour === 'all' || item.tournament === selectedTour)
            .sort((a, b) => b.score - a.score);

        if (filtered.length === 0) {
            leaderboardBody.innerHTML = `<tr><td colspan="5" style="text-align:center; padding: 2rem;">Nincs megjeleníthető eredmény a választott szűrőkkel.</td></tr>`;
            return;
        }

        leaderboardBody.innerHTML = filtered.map((row, index) => {
            const rank = index + 1;
            const rankClass = rank <= 3 ? `rank-${rank}` : '';
            return `
                <tr>
                    <td><span class="rank-badge ${rankClass}">${rank}.</span></td>
                    <td><strong>${row.name}</strong></td>
                    <td>${row.tournamentName}</td>
                    <td>${row.split}</td>
                    <td class="score-cell">${row.score}</td>
                </tr>
            `;
        }).join('');
    }

    yearSelect.addEventListener('change', renderLeaderboard);
    tournamentSelect.addEventListener('change', renderLeaderboard);

    toggleBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            toggleBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentType = btn.dataset.type;
            renderLeaderboard();
        });
    });

    // Korábbi versenyek gyorsgombjai
    document.querySelectorAll('.t-pill').forEach(pill => {
        pill.addEventListener('click', () => {
            yearSelect.value = '2026';
            tournamentSelect.value = pill.dataset.selectTour;
            renderLeaderboard();
        });
    });

    renderLeaderboard();

    /* =========================================
       3. DIGITÁLIS ITALLAP (KÖNNYEN FRISSÍTHETŐ)
       ========================================= */
    const drinkMenu = {
        kavek: [
            { name: 'Eszpresszó', desc: '100% Arabica pörkölés, krémes habbal', price: '550 Ft' },
            { name: 'Hosszú kávé', desc: 'Lágyabb ízvilág, tejjel vagy tejszínnel', price: '590 Ft' },
            { name: 'Cappuccino', desc: 'Gőzölt tejhabbal és kakaószórással', price: '720 Ft' },
            { name: 'Latte Macchiato', desc: 'Rétegezett tejeskávé különlegesség', price: '850 Ft' }
        ],
        uditok: [
            { name: 'Házi Margaréta Limonádé (0,5 l)', desc: 'Friss citrom, bodza, menta és szóda', price: '990 Ft' },
            { name: 'Coca-Cola / Fanta / Sprite (0,25 l)', desc: 'Üveges szénsavas üdítők', price: '620 Ft' },
            { name: 'Rostos gyümölcslevek (0,25 l)', desc: 'Őszibarack, alma, narancs', price: '650 Ft' },
            { name: 'Ásványvíz (0,5 l)', desc: 'Szénsavas vagy szénsavmentes', price: '450 Ft' }
        ],
        sorok: [
            { name: 'Csapolt Világos Sör (0,5 l)', desc: 'Jéghideg, frissen csapolva', price: '890 Ft' },
            { name: 'Csapolt Világos Sör (0,3 l)', desc: 'Korsó vagy pohár kiszerelésben', price: '620 Ft' },
            { name: 'Prémium Üveges Lager (0,5 l)', desc: 'Válogatott cseh és hazai sörök', price: '980 Ft' },
            { name: 'Alkoholmentes Sör / Radler (0,5 l)', desc: 'Citromos vagy natúr változatban', price: '850 Ft' }
        ],
        borok: [
            { name: 'Ház Fehérbora (Olaszrizling - 1 dl)', desc: 'Friss, gyümölcsös zalai borvidéki tétel', price: '420 Ft' },
            { name: 'Ház Vörösbora (Kékfrankos - 1 dl)', desc: 'Bársonyos, közepesen testes vörösbor', price: '450 Ft' },
            { name: 'Rosé Cuvée (1 dl)', desc: 'Könnyed, üde nyári ízvilág – fröccsnek kiváló', price: '440 Ft' },
            { name: 'Nagyfröccs (2 dl bor + 1 dl szóda)', desc: 'Klasszikus frissítő', price: '950 Ft' }
        ],
        roviditalok: [
            { name: 'Kisüsti Pálinka (4 cl)', desc: 'Szilva, barack, körte vagy meggy', price: '1 190 Ft' },
            { name: 'Unicum / Unicum Szilva (4 cl)', desc: 'Hagyományos magyar gyógynövénylikőr', price: '1 090 Ft' },
            { name: 'Jägermeister (4 cl)', desc: 'Jéghidegen szervírozva', price: '1 090 Ft' },
            { name: 'Minőségi Whisky / Rum (4 cl)', desc: 'Kérdezze pultosunkat az aktuális kínálatról', price: '1 290 Ft' }
        ],
        egyeb: [
            { name: 'Sós mogyoró / Ropi / Chips', desc: 'Kiváló ropogtatnivaló a meccsek mellé', price: '550 Ft' },
            { name: 'Melegszendvics (Sonkás-sajtos)', desc: 'Frissen sütve, pirított bagetten', price: '1 150 Ft' },
            { name: 'Forró tea válogatás', desc: 'Mézzel és friss citrommal', price: '650 Ft' }
        ]
    };

    const menuContainer = document.getElementById('menu-items-container');
    const menuTabs = document.querySelectorAll('.menu-tab');

    function renderMenu(category) {
        const items = drinkMenu[category] || [];
        menuContainer.innerHTML = items.map(item => `
            <div class="menu-item">
                <div class="menu-item-info">
                    <h4>${item.name}</h4>
                    <p>${item.desc}</p>
                </div>
                <span class="menu-price">${item.price}</span>
            </div>
        `).join('');
    }

    menuTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            menuTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            renderMenu(tab.dataset.category);
        });
    });

    renderMenu('kavek');

    /* =========================================
       4. GALÉRIA SZŰRÉS & LIGHTBOX
       ========================================= */
    const galFilters = document.querySelectorAll('.gal-filter');
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxClose = document.getElementById('lightbox-close');

    galFilters.forEach(btn => {
        btn.addEventListener('click', () => {
            galFilters.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.dataset.filter;

            galleryItems.forEach(item => {
                if (filter === 'all' || item.dataset.category === filter) {
                    item.classList.remove('hide');
                } else {
                    item.classList.add('hide');
                }
            });
        });
    });

    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img');
            const caption = item.querySelector('figcaption').textContent;
            lightboxImg.src = img.src;
            lightboxImg.alt = img.alt;
            lightboxCaption.textContent = caption;
            lightbox.classList.add('open');
            lightbox.setAttribute('aria-hidden', 'false');
        });
    });

    function closeLightbox() {
        lightbox.classList.remove('open');
        lightbox.setAttribute('aria-hidden', 'true');
    }

    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    /* =========================================
       5. HÍR MEGOSZTÁS GOMB (FACEBOOK / WEB SHARE)
       ========================================= */
    document.querySelectorAll('.share-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const title = btn.dataset.shareTitle;
            const url = encodeURIComponent(window.location.href);
            if (navigator.share) {
                navigator.share({ title: `Margaréta – ${title}`, url: window.location.href });
            } else {
                window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, '_blank', 'width=600,height=400');
            }
        });
    });

    /* =========================================
       6. GÖRGETÉSVEZÉRELT MEGJELENÉS (INTERSECTION OBSERVER)
       ========================================= */
    const revealElements = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealElements.forEach(el => observer.observe(el));
});