// Datos de álbumes
const albums = [
    { name: "Sonámbulo", year: 2017, desc: "Álbum debut independiente, grabado entre Los Ángeles, Miami y Monterrey.", cover: "https://yt3.googleusercontent.com/8qrXnQA5UKtO-mk36s5-D82Kjtwios-yZ8ivMY1iF1dxFi7OaNi6fm0x2Bg5805wtnIuYabmKwV718qg=w544-h544-l90-rj", spotify: "https://open.spotify.com/intl-es/album/7cDgpvAVujyriu78aIkw4M" },
    { name: "Entropía", year: 2021, desc: "Nominado al Latin GRAMMY. El sencillo 'El Poeta' obtuvo Disco de Oro.", cover: "https://yt3.googleusercontent.com/H7vezBG8e_hrsDvbjVl0xecFKo8uqMBUa0sxyfyBmvsj1ZOexKMJB0vqdnIpxREqgdd6bqkAwD8GZKd-og=w544-h544-l90-rj", spotify: "https://open.spotify.com/intl-es/album/34ra2lYORSjzzupmCDKz46" },
    { name: "Aurora", year: 2021, desc: "Contiene 'Amor de cine' y 'Confieso', dos himnos virales.", cover: "https://yt3.googleusercontent.com/bhTYc5-OhndtXyoYLaPefWrj7Ayfk1636qz7VJOC25pmbh2vT_80AJKzAec999FU5zmQOzxwruU_Ynk=w544-h544-l90-rj", spotify: "https://open.spotify.com/intl-es/track/0NHsOitbhh1DJy1b6otZHf" },
    { name: "Esencia", year: 2023, desc: "'Fantasmas' supera los 115 millones de streams.", cover: "https://yt3.googleusercontent.com/sLUt2J8yFt98F_G2WlZJE1FRpcGfglBDJACxmoJ1UW8L8HK7N-Yz9S2PRdqvTy4_DZwA2YH63dUkww4O=w544-h544-l90-rj", spotify: "http://open.spotify.com/search/humbe%20esencia" },
    { name: "Armagedón", year: 2024, desc: "Primer lanzamiento bajo su sello independiente.", cover: "https://yt3.googleusercontent.com/0C1prq2tutpWfnvo2RRfVHa8PdILWd9Q3gY8ooaS-W2X2JQ2I-H6JcNwkjynZebthRau9R3OQWioECA=w544-h544-l90-rj", spotify: "https://open.spotify.com/intl-es/track/3v4irP0x7cyz0FCx08w4mW" },
    { name: "Dueño del Cielo", year: 2025, desc: "Álbum doble grabado en Islandia. Concierto récord.", cover: "https://yt3.googleusercontent.com/qRM5rRFrwlv4njVYIVPNLw_gYwpUH6_rQnC98Bl7jcqRI33PnFH8NuAQ_ATPBiDVADr5lP8CbmkvB4mE=w544-h544-l90-rj", spotify: "https://open.spotify.com/intl-es/album/7h9iBBAZPjCnpStB4XXLgx" }
];

// Canciones destacadas con imágenes
const featuredSongs = [
    { title: "Fantasmas", desc: "+115M reproducciones · Un himno sobre la ausencia.", image: "https://yt3.googleusercontent.com/124GlpS-daqiVnh_Gww15n3VW9rou_LR0HX49LF9lOjDeNtlGBUoozRM0aMIg27YH5UHFoXge-DP6Y78=w544-h544-l90-rj" },
    { title: "El Poeta", desc: "Disco de Oro · La canción que definió su estilo.", image: "https://yt3.googleusercontent.com/H7vezBG8e_hrsDvbjVl0xecFKo8uqMBUa0sxyfyBmvsj1ZOexKMJB0vqdnIpxREqgdd6bqkAwD8GZKd-og=w544-h544-l90-rj" },
    { title: "Kintsugi", desc: "Metáfora de sanar las heridas.", image: "https://yt3.googleusercontent.com/DlIK9hDniGoKaFGw9TNwZxpSt5qAOKyeJV52TZtOasxr_iU-4rqRtfmXP-Mb5ArDy3jyprUpi_C6lNStVw=w544-h544-l90-rj" },
    { title: "Confieso", desc: "Éxito viral, Top Viral 50 en 13 países.", image: "https://yt3.googleusercontent.com/ayr53E3QQYVYsAssyvyQR8nmlnKlG8zs0j8myFoKP9LXaXZmWChUXSxHbQapp1y-83PpTKOeMLUuFdY=w544-h544-l90-rj" }
];

// Colaboraciones
const collaborations = [
    { name: "Malbec", details: "con Reik · Lanzada en junio de 2024", image: "https://i.pinimg.com/1200x/31/a8/8d/31a88dc4de1cc39d37a59609a161269d.jpg" },
    { name: "Patadas de ahogado", details: "con Latin Mafia · Colaboración indie 2023", image: "https://i.pinimg.com/1200x/4c/6a/44/4c6a440f90a71797a4fd33861635b56f.jpg" },
    { name: "Templo de Piceas", details: "con Sebastián Yatra · Julio 2025", image: "https://i.pinimg.com/1200x/81/71/4c/81714c40de24003a5cd9c109ad43fde0.jpg" },
    { name: "Embajador de Cartier", details: "Abril 2025 · Asistió al Met Gala", image: "https://turbologo.com/articles/wp-content/uploads/2020/07/cartier-logo.png.webp" }
];

// Giras
const tours = [
    { name: "El Poeta Tour", period: "Jun - dic 2022", description: "Primera gran gira de consolidación." },
    { name: "Esencia Tour", period: "Mar - nov 2024", description: "Agotó localidades en varios países." },
    { name: "Dueño del Cielo Tour", period: "Inicia feb 2026", description: "51 presentaciones internacionales." }
];

// Curiosidades
const curiosities = [
    { front: "Aprendió piano solo", back: "A los 9 años, en casa de su abuela, sin clases formales." },
    { front: "Latin GRAMMY 2021", back: "Nominado a Mejor Nuevo Artista." },
    { front: "Letras vulnerables", back: "Rompe estereotipos masculinos." },
    { front: "Met Gala 2025", back: "Único mexicano invitado." },
    { front: "Sello independiente", back: "Fundó PARASIEMPRE.wav." },
    { front: "Logros", back: "2.14M unidades + 9.1M oyentes." }
];

function renderAlbums() {
    const grid = document.getElementById("albumsGrid");
    if (!grid) return;
    grid.innerHTML = albums.map(a => `
        <div class="album-card" data-spotify="${a.spotify}">
            <img class="album-cover" src="${a.cover}" alt="${a.name}">
            <div class="album-info">
                <h3>${a.name}</h3>
                <p style="color:#708eb0;">${a.year}</p>
                <p style="font-size:0.85rem;">${a.desc.substring(0,70)}...</p>
                <div class="album-spotify-link"><i class="fab fa-spotify"></i> Escuchar en Spotify</div>
            </div>
        </div>
    `).join('');
    
    document.querySelectorAll('.album-card').forEach(card => {
        card.addEventListener('click', () => window.open(card.dataset.spotify, '_blank'));
    });
}

function renderSongs() {
    const grid = document.getElementById("songsGrid");
    if (!grid) return;
    grid.innerHTML = featuredSongs.map(s => `
        <div class="song-card">
            <img class="song-image" src="${s.image}" alt="${s.title}">
            <div class="song-info">
                <h3>${s.title}</h3>
                <p>${s.desc}</p>
            </div>
        </div>
    `).join('');
}

function renderCollaborations() {
    const grid = document.getElementById("collabGrid");
    if (!grid) return;
    grid.innerHTML = collaborations.map(c => `
        <div class="collab-card">
            <img class="collab-image" src="${c.image}" alt="${c.name}">
            <h3>${c.name}</h3>
            <p>${c.details}</p>
        </div>
    `).join('');
}

function renderTours() {
    const grid = document.getElementById("tourGrid");
    if (!grid) return;
    grid.innerHTML = tours.map(t => `
        <div class="tour-card">
            <i class="fas fa-microphone-alt"></i>
            <h3 style="margin: 0.8rem 0;">${t.name}</h3>
            <p><strong>${t.period}</strong></p>
            <p>${t.description}</p>
        </div>
    `).join('');
}

function renderCuriosities() {
    const grid = document.getElementById("curiositiesGrid");
    if (!grid) return;
    grid.innerHTML = curiosities.map(c => `
        <div class="curio-card">
            <div class="curio-front">${c.front}</div>
            <div class="curio-back">${c.back}</div>
        </div>
    `).join('');
    
    document.querySelectorAll('.curio-card').forEach(card => {
        card.addEventListener('click', () => card.classList.toggle('active'));
    });
}

// Nubes del Hero
function generateHeroClouds() {
    const container = document.getElementById('heroClouds');
    if (!container) return;
    for (let i = 0; i < 16; i++) {
        const cloud = document.createElement('div');
        cloud.classList.add('hero-cloud');
        const size = 120 + Math.random() * 220;
        cloud.style.width = `${size}px`;
        cloud.style.height = `${size * 0.55}px`;
        cloud.style.top = `${Math.random() * 100}%`;
        cloud.style.left = `${Math.random() * 100}%`;
        const duration = 18 + Math.random() * 35;
        cloud.style.animation = `floatCloudHorizontal ${duration}s linear infinite`;
        cloud.style.animationDelay = `${Math.random() * 20}s`;
        container.appendChild(cloud);
    }
}

// Inicialización de funciones al cargar el DOM
document.addEventListener("DOMContentLoaded", () => {
    // Scroll reveal
    const reveals = document.querySelectorAll('.reveal');
    const obs = new IntersectionObserver((entries) => {
        entries.forEach(e => { 
            if (e.isIntersecting) e.target.classList.add('active'); 
        });
    }, { threshold: 0.15 });
    
    reveals.forEach(r => obs.observe(r));

    generateHeroClouds();
    renderAlbums();
    renderSongs();
    renderCollaborations();
    renderTours();
    renderCuriosities();
});

// ========== CONTROL DE MÚSICA DE FONDO ==========
const audio = document.getElementById('bgAudio');
const playPauseBtn = document.getElementById('playPauseBtn');
const muteBtn = document.getElementById('muteBtn');

let isPlaying = false;
let isMuted = false;

// Intentar autoplay silenciado (requiere interacción del usuario para sonido)
audio.muted = true;
audio.play().then(() => {
    isPlaying = true;
    if (playPauseBtn) playPauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
}).catch(() => {
    console.log("Autoplay bloqueado. Usa los botones para iniciar.");
});

// Botón Play/Pause
if (playPauseBtn) {
    playPauseBtn.addEventListener('click', () => {
        if (isPlaying) {
            audio.pause();
            playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
            isPlaying = false;
        } else {
            audio.play();
            playPauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
            isPlaying = true;
        }
    });
}

// Botón Silenciar/Activar sonido
if (muteBtn) {
    muteBtn.addEventListener('click', () => {
        if (isMuted) {
            audio.muted = false;
            muteBtn.innerHTML = '<i class="fas fa-volume-up"></i>';
            isMuted = false;
        } else {
            audio.muted = true;
            muteBtn.innerHTML = '<i class="fas fa-volume-mute"></i>';
            isMuted = true;
        }
    });
}