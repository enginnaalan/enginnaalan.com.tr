// --- CHAT BOT LOGIC ---
const chatbotToggler = document.querySelector(".chatbot-toggler");
const closeBtn = document.querySelector(".close-btn");
const chatbox = document.querySelector(".chatbox");
const chatInput = document.querySelector(".chat-input textarea");
const sendChatBtn = document.querySelector(".chat-input span");

let userMessage = null; // Kullanıcının mesajı
const inputInitHeight = chatInput.scrollHeight;

const createChatLi = (message, className) => {
    // Chat list item oluşturma (Gelen veya Giden)
    const chatLi = document.createElement("li");
    chatLi.classList.add("chat", className);
    let chatContent = className === "outgoing" ? `<p></p>` : `<span class="material-symbols-outlined">smart_toy</span><p></p>`;
    chatLi.innerHTML = chatContent;
    chatLi.querySelector("p").textContent = message;
    return chatLi;
}

const generateResponse = (incomingChatLi) => {
    const messageElement = incomingChatLi.querySelector("p");
    
    // Basit Anahtar Kelime Bazlı Yanıt Sistemi
    const msg = userMessage.toLowerCase();
    let response = "";

    if(msg.includes("merhaba") || msg.includes("selam")) {
        response = "Merhaba! Sana nasıl yardımcı olabilirim? 👋";
    } else if (msg.includes("iletişim") || msg.includes("mail") || msg.includes("telefon")) {
        response = "İletişim bilgilerime 'İletişim' sayfasından ulaşabilirsin. Mail adresim: enginnaalan@gmail.com";
    } else if (msg.includes("hakkımda") || msg.includes("kimsin")) {
        response = "Ben Engin, İnternet ve Ağ Teknolojileri öğrencisiyim. Teknolojiye tutkulu biriyim.";
    } else if (msg.includes("hobi") || msg.includes("neler yaparsın")) {
        response = "Futbol oynamayı, kamp yapmayı ve strateji oyunlarını severim.";
    } else if (msg.includes("proje") || msg.includes("github")) {
        response = "Projelerimi GitHub profilimden inceleyebilirsin: github.com/enginnaalan";
    } else {
        response = "Bunu tam anlayamadım ama web sitemde gezerek hakkımda daha fazla bilgi edinebilirsin! 😊";
    }

    // Yapay gecikme ile cevap verme hissi
    setTimeout(() => {
        messageElement.textContent = response;
        chatbox.scrollTo(0, chatbox.scrollHeight);
    }, 600);
}

const handleChat = () => {
    userMessage = chatInput.value.trim(); 
    if(!userMessage) return;

    // Mesajı kutuya ekle
    chatInput.value = "";
    chatInput.style.height = `${inputInitHeight}px`;
    chatbox.appendChild(createChatLi(userMessage, "outgoing"));
    chatbox.scrollTo(0, chatbox.scrollHeight);

    // Botun "düşünüyor..." mesajını ekle
    setTimeout(() => {
        const incomingChatLi = createChatLi("Yazıyor...", "incoming");
        chatbox.appendChild(incomingChatLi);
        chatbox.scrollTo(0, chatbox.scrollHeight);
        generateResponse(incomingChatLi);
    }, 600);
}

chatInput.addEventListener("input", () => {
    chatInput.style.height = `${inputInitHeight}px`;
    chatInput.style.height = `${chatInput.scrollHeight}px`;
});

chatInput.addEventListener("keydown", (e) => {
    if(e.key === "Enter" && !e.shiftKey && window.innerWidth > 800) {
        e.preventDefault();
        handleChat();
    }
});

sendChatBtn.addEventListener("click", handleChat);
closeBtn.addEventListener("click", () => document.body.classList.remove("show-chatbot"));
chatbotToggler.addEventListener("click", () => document.body.classList.toggle("show-chatbot"));


// --- PARTİCÜL AĞI ANİMASYONU ---
const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');
let particlesArray;

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    initParticles();
});

const mouse = { x: null, y: null, radius: 150 }

window.addEventListener('mousemove', (event) => {
    mouse.x = event.x;
    mouse.y = event.y;
});

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 1;
        this.baseX = this.x;
        this.baseY = this.y;
        this.density = (Math.random() * 30) + 1;
        this.speedX = (Math.random() * 1) - 0.5;
        this.speedY = (Math.random() * 1) - 0.5;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x > canvas.width || this.x < 0) this.speedX = -this.speedX;
        if (this.y > canvas.height || this.y < 0) this.speedY = -this.speedY;

        let dx = mouse.x - this.x;
        let dy = mouse.y - this.y;
        let distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < 100) {
             const forceDirectionX = dx / distance;
             const forceDirectionY = dy / distance;
             const force = (100 - distance) / 100;
             const directionX = forceDirectionX * force * this.density * 0.1;
             const directionY = forceDirectionY * force * this.density * 0.1;
             this.x -= directionX;
             this.y -= directionY;
        }
    }

    draw() {
        ctx.fillStyle = 'rgba(148, 163, 184, 0.5)';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.closePath();
        ctx.fill();
    }
}

function initParticles() {
    particlesArray = [];
    let numberOfParticles = (canvas.height * canvas.width) / 15000; 
    for (let i = 0; i < numberOfParticles; i++) {
        particlesArray.push(new Particle());
    }
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
        particlesArray[i].draw();

        for (let j = i; j < particlesArray.length; j++) {
            const dx = particlesArray[i].x - particlesArray[j].x;
            const dy = particlesArray[i].y - particlesArray[j].y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 120) {
                ctx.beginPath();
                ctx.strokeStyle = `rgba(148, 163, 184, ${0.2 - distance/600})`;
                ctx.lineWidth = 1;
                ctx.moveTo(particlesArray[i].x, particlesArray[i].y);
                ctx.lineTo(particlesArray[j].x, particlesArray[j].y);
                ctx.stroke();
                ctx.closePath();
            }
        }
    }
    requestAnimationFrame(animateParticles);
}

initParticles();
animateParticles();


// --- DİL VE NAVİGASYON ---
let currentLang = 'tr';

function toggleLanguage() {
    currentLang = currentLang === 'tr' ? 'en' : 'tr';
    const langBtn = document.getElementById('langBtn');
    if(langBtn) langBtn.textContent = currentLang === 'tr' ? 'EN' : 'TR';
    
    const elements = document.querySelectorAll('[data-tr][data-en]');
    elements.forEach(el => {
        // Eğer element sadece text içeriyorsa
        if(el.children.length === 0) {
             el.textContent = el.getAttribute('data-' + currentLang);
        } else {
            // Karışık yapılar için özel durumlar eklenebilir
            // Genelde basit text içerenler bu attribute'u taşır
        }
    });

    // Özel Seçimler
    const homeDesc = document.querySelector('.home-desc');
    if(homeDesc) homeDesc.textContent = homeDesc.getAttribute('data-' + currentLang);
    
    const badgeGreeting = document.querySelector('.badge-greeting');
    if(badgeGreeting) badgeGreeting.textContent = badgeGreeting.getAttribute('data-' + currentLang);
    
    const homeSubtitle = document.querySelector('.home-subtitle');
    if(homeSubtitle) homeSubtitle.textContent = homeSubtitle.getAttribute('data-' + currentLang);
    
    const roleBadge = document.querySelector('.profile-role-badge');
    if(roleBadge) roleBadge.textContent = roleBadge.getAttribute('data-' + currentLang);
    
    const bioText = document.querySelector('.profile-bio-text');
    if(bioText) bioText.textContent = bioText.getAttribute('data-' + currentLang);
    
    const badges = document.querySelectorAll('.info-badge span');
    if(badges.length > 0 && badges[2] && badges[2].hasAttribute('data-' + currentLang)) {
        badges[2].textContent = badges[2].getAttribute('data-' + currentLang);
    }
    
    document.querySelectorAll('.timeline-desc, .timeline-title, .timeline-date').forEach(el => {
         el.textContent = el.getAttribute('data-' + currentLang);
    });

    document.querySelectorAll('.hobby-title-new, .hobby-desc-new, .category-badge').forEach(el => {
         el.textContent = el.getAttribute('data-' + currentLang);
    });

     document.querySelectorAll('.contact-title-new, .contact-value-new, .contact-btn, .contact-intro').forEach(el => {
        if(el.hasAttribute('data-' + currentLang)) {
             el.textContent = el.getAttribute('data-' + currentLang);
        }
    });

    // Nav Linklerini Güncelle
    document.querySelectorAll('.nav-link').forEach(el => {
        el.textContent = el.getAttribute('data-' + currentLang);
    });

     // Anasayfa Başlığı içindeki "Ben/I'm"
     const homeTitleSpan = document.querySelector('.home-title span:first-child');
     if(homeTitleSpan) homeTitleSpan.textContent = homeTitleSpan.getAttribute('data-' + currentLang);
}

// Menü Toggle (Mobil)
function toggleMenu() {
    const navLinks = document.getElementById('navLinks');
    if(navLinks) navLinks.classList.toggle('active');
}