// --- 1. CONTADOR DE TIEMPO REAL ---
// Edita esta fecha con tu fecha de aniversario exacta: (Año, Mes-1, Día, Hora, Minutos)
const startDate = new Date(2026, 1, 14, 14, 0, 0); 

function updateCounter() {
    const now = new Date();
    const difference = now - startDate;
    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    document.getElementById("days").innerText = days < 10 ? "0" + days : days;
    document.getElementById("hours").innerText = hours < 10 ? "0" + hours : hours;
    document.getElementById("minutes").innerText = minutes < 10 ? "0" + minutes : minutes;
    document.getElementById("seconds").innerText = seconds < 10 ? "0" + seconds : seconds;
}
setInterval(updateCounter, 1000);
updateCounter();


// --- 2. CARRUSEL LIMPIO ESTILO POLAROID ---
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const track = document.getElementById('carousel-track');

function showSlide(index) {
    if (index >= slides.length) index = 0;
    if (index < 0) index = slides.length - 1;
    
    slides.forEach(slide => slide.classList.remove('active'));
    currentSlide = index;
    slides[currentSlide].classList.add('active');
}

function moveSlide(direction) { 
    showSlide(currentSlide + direction); 
}

// Soporte gestual para teléfonos móviles (Swipe)
let startX = 0;
track.addEventListener('touchstart', e => startX = e.touches[0].clientX);
track.addEventListener('touchend', e => {
    let endX = e.changedTouches[0].clientX;
    if (startX - endX > 50) moveSlide(1);  // Deslizar izquierda -> siguiente
    if (endX - startX > 50) moveSlide(-1); // Deslizar derecha -> anterior
});

// Inicialización del Carrusel
showSlide(0);


// --- 3. ACCIÓN DEL BOTÓN MÁGICO "NO TOQUES ESTO" ---
function triggerSecret() {
    const overlay = document.getElementById('secret-overlay');
    overlay.classList.remove('hidden');
    
    const container = document.getElementById('sparkles-container');
    container.innerHTML = ''; 
    
    // Crear ráfaga de estrellas/partículas de color champagne de fondo
    for (let i = 0; i < 35; i++) {
        const sparkle = document.createElement('div');
        sparkle.classList.add('sparkle');
        sparkle.style.top = Math.random() * 100 + 'vh';
        sparkle.style.left = Math.random() * 100 + 'vw';
        
        const size = Math.random() * 5 + 2;
        sparkle.style.width = size + 'px';
        sparkle.style.height = size + 'px';
        
        sparkle.style.animationDelay = Math.random() * 2 + 's';
        sparkle.style.animationDuration = (Math.random() * 1.5 + 1.5) + 's';
        container.appendChild(sparkle);
    }
}

function closeSecret() {
    document.getElementById('secret-overlay').classList.add('hidden');
}

// ===============================
// SECCIÓN FINAL
// ===============================

const finalContent = document.querySelector(".final-content");

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            finalContent.classList.add("visible");

        }

    });

},{
    threshold:.3
});

observer.observe(document.getElementById("finalSection"));



// Mostrar mensaje cuando termina el video

const video = document.getElementById("loveVideo");

const ending = document.getElementById("endingText");

video.addEventListener("ended",()=>{

    ending.classList.remove("hidden-ending");

    ending.scrollIntoView({

        behavior:"smooth",
        block:"center"

    });

});

let proposalDate = localStorage.getItem("proposalDate");

function acceptProposal(){

    if(!proposalDate){

        proposalDate = new Date().getTime();
        localStorage.setItem("proposalDate", proposalDate);
    }

    showProposalCounter();
}

function wrongAnswer(){

    alert("Respuesta incorrecta 😡❤️");
}

function showProposalCounter(){

    document.getElementById("proposalButtons").style.display="none";
    document.getElementById("proposalCounter").style.display="block";

    updateProposalCounter();

    setInterval(updateProposalCounter,1000);
}

function updateProposalCounter(){

    const diff = new Date().getTime()-proposalDate;

    const days=Math.floor(diff/86400000);
    const hours=Math.floor((diff%86400000)/3600000);
    const minutes=Math.floor((diff%3600000)/60000);
    const seconds=Math.floor((diff%60000)/1000);

    document.getElementById("loveDays").innerText=days;
    document.getElementById("loveHours").innerText=hours;
    document.getElementById("loveMinutes").innerText=minutes;
    document.getElementById("loveSeconds").innerText=seconds;
}

if(proposalDate){

    showProposalCounter();
}