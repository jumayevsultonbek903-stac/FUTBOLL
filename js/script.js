// DOM elementlari
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = document.querySelector('.theme-icon');
const liveMatchesContainer = document.getElementById('live-matches');
const newsSliderContainer = document.getElementById('news-slider');

// 1. Dark Mode Funksiyasi
themeToggle.addEventListener('click', () => {
    // Joriy mavzu holatini tekshirish
    let currentTheme = document.documentElement.getAttribute('data-theme');
    let targetTheme = (currentTheme === 'dark') ? 'light' : 'dark';

    // Mavzuni o'zgartirish va lokal saqlash
    document.documentElement.setAttribute('data-theme', targetTheme);
    localStorage.setItem('theme', targetTheme);

    // Ikonkani yangilash
    updateThemeIcon(targetTheme);
});

// Ikonkani yangilash funksiyasi
function updateThemeIcon(theme) {
    if (theme === 'dark') {
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
    } else {
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
    }
}

// Bosh sahifada ikonka holatini tekshirish
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
    updateThemeIcon(savedTheme);
}

// 2. Jonli O'yinlar Ma'lumotlarini Taqlid qilish (Mock Data)
const mockLiveMatches = [
    {
        homeTeam: "Uzbekistan", homeLogo: "https://flagcdn.com/w80/uz.png",
        awayTeam: "Qatar", awayLogo: "https://flagcdn.com/w80/qa.png",
        score: "2 - 1", minute: "75'", status: "LIVE"
    },
    {
        homeTeam: "Real Madrid", homeLogo: "https://purepng.com/public/uploads/large/purepng.com-real-madrid-cf-logo-iconssymbolslogosreal-madrid-cf-1522824933939z4t5n.png",
        awayTeam: "FC Barcelona", awayLogo: "https://flagcdn.com/w80/es-ct.png", // Masalan
        score: "1 - 3", minute: "60'", status: "LIVE"
    },
    {
        homeTeam: "Greenfield FC", homeLogo: "assets/images/logo.png", // O'z logotipingiz
        awayTeam: "Riverside United", awayLogo: "assets/images/logo.png",
        score: "4 - 2", minute: "90+3'", status: "LIVE"
    }
];

function renderLiveMatches() {
    liveMatchesContainer.innerHTML = ''; // Loadingni o'chirish
    mockLiveMatches.forEach(match => {
        const matchCard = `
            <div class="live-match-card">
                <div class="team home">
                    <img src="${match.homeLogo}" alt="${match.homeTeam}" class="team-logo">
                    <span>${match.homeTeam}</span>
                </div>
                <div class="score-container">
                    <div class="score">${match.score}</div>
                    <div class="match-info">${match.minute} - ${match.status}</div>
                </div>
                <div class="team away">
                    <span>${match.awayTeam}</span>
                    <img src="${match.awayLogo}" alt="${match.awayTeam}" class="team-logo">
                </div>
            </div>
        `;
        liveMatchesContainer.innerHTML += matchCard;
    });
}

// 3. Yangiliklar Slayderi (Mock Data) - image_0.png dan ilhomlangan
const mockNewsSlides = [
    {
        title: "Messi WINS 2016 Ballon d'Or!",
        image: "_ .jpg", //image_0.png dan rasm
        excerpt: "Lionel Messi has added yet another accolade to his incredible career."
    },
    {
        title: "Press STUNNED BY BARCA!",
        image: "assets/images/news-slider-1.jpg", // image_0.png slayder
        excerpt: "FC Barcelona delivers a dominant performance that left the press stunned."
    },
    {
        title: "BARCA to FACE SEVILLA at THE COPA FINAL",
        image: "assets/images/news-slider-2.jpg",
        excerpt: "The final of the Copa del Rey is set. Get ready for an epic battle."
    },
    {
        title: "New arrivals in the club store!",
        image: "⚽🔥 MATCHDAY ENERGY IS HERE! 🔥⚽(1).jpg", //image_1.png
        excerpt: "Check out the latest jerseys and accessories."
    }
];

function renderNewsSlider() {
    newsSliderContainer.innerHTML = '';
    mockNewsSlides.forEach(slide => {
        const newsSlide = `
            <div class="news-slide">
                <img src="${slide.image}" alt="${slide.title}" class="slide-image">
                <div class="slide-content">
                    <h3>${slide.title}</h3>
                    <p>${slide.excerpt}</p>
                    <a href="news.html" class="btn btn-secondary btn-sm">Batafsil</a>
                </div>
            </div>
        `;
        newsSliderContainer.innerHTML += newsSlide;
    });
}

// Slayderni boshqarish (Oddiy integratsiya, kutubxona o'rniga JS)
let currentSlideIndex = 0;
const slides = document.querySelectorAll('.news-slide');
const totalSlides = mockNewsSlides.length;

function showSlide(index) {
    if (index >= totalSlides / 3) {
        currentSlideIndex = 0;
    } else if (index < 0) {
        currentSlideIndex = Math.floor((totalSlides - 1) / 3);
    } else {
        currentSlideIndex = index;
    }

    const offset = -currentSlideIndex * 100;
    newsSliderContainer.style.transform = `translateX(${offset}%)`;
}

// Avtomatik slayder (Hozircha o'chirib qo'yilgan)
// setInterval(() => { showSlide(currentSlideIndex + 1); }, 5000);

// Slayderni surish (Drag n Drop, Touch) (Kelajakda qo'shish)

// Initial render
renderLiveMatches();
renderNewsSlider();

// Boshqa sahifalarni kelajakda qo'shish (matches.html, stats.html, news.html)
// Ular ham shunday CSS va JS dan foydalanadi.