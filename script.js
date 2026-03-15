/* ========================= */
/* SMOOTH SCROLL NAVIGATION */
/* ========================= */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
anchor.addEventListener("click", function(e) {
e.preventDefault();

document.querySelector(this.getAttribute("href")).scrollIntoView({
behavior: "smooth"
});

});
});

/* ========================= */
/* MOBILE MENU */
/* ========================= */

const menuBtn = document.getElementById("menu-btn");
const menu = document.getElementById("menu");

if(menuBtn && menu){
menuBtn.addEventListener("click", () => {
menu.classList.toggle("hidden");
});
}

/* ========================= */
/* FADE IN SCROLL ANIMATION */
/* ========================= */

const faders = document.querySelectorAll(".fade-in");

const appearOptions = {
threshold: 0.2
};

const appearOnScroll = new IntersectionObserver((entries, observer) => {

entries.forEach(entry => {

if(!entry.isIntersecting) return;

entry.target.classList.add("show");
observer.unobserve(entry.target);

});

}, appearOptions);

faders.forEach(fader => appearOnScroll.observe(fader));

/* ========================= */
/* STATS COUNTER */
/* ========================= */

function animateCounter(id, target){

let count = 0;
const element = document.getElementById(id);

if(!element) return;

const interval = setInterval(() => {

count++;

element.textContent = count + "+";

if(count >= target){
clearInterval(interval);
}

},20);

}

animateCounter("members",150);
animateCounter("eventsCount",30);
animateCounter("workshops",12);
animateCounter("hackathons",5);

/* ========================= */
/* GALLERY LIGHTBOX */
/* ========================= */

function openImage(src){
const popup = document.getElementById("imagePopup");
const popupImg = document.getElementById("popupImage");

popupImg.src = src;
popup.classList.remove("hidden");
popup.classList.add("flex");
}

function closeImage(){
const popup = document.getElementById("imagePopup");
popup.classList.add("hidden");
}

document.addEventListener("keydown",(e)=>{
if(e.key === "Escape"){
closeImage();
}
});

/* ========================= */
/* INTRO SCREEN */
/* ========================= */

function enterSite(){
const intro = document.getElementById("introScreen");

intro.style.opacity = "0";

setTimeout(()=>{
intro.style.display = "none";
},500);
}

/* ========================= */
/* HERO PARALLAX EFFECT */
/* ========================= */

const hero = document.getElementById("heroSection");
const heroTitle = document.getElementById("heroTitle");

if(hero){

hero.addEventListener("mousemove", (e) => {

const x = (window.innerWidth / 2 - e.pageX) / 40;
const y = (window.innerHeight / 2 - e.pageY) / 40;

heroTitle.style.transform = `translate(${x}px, ${y}px)`;

});

hero.addEventListener("mouseleave", () => {
heroTitle.style.transform = "translate(0,0)";
});

}
const navbar = document.getElementById("navbar");

window.addEventListener("scroll", function () {

if(window.scrollY > 50){
navbar.classList.add("bg-blue-900/90","backdrop-blur-md","shadow-md");
}
else{
navbar.classList.remove("bg-blue-900/90","backdrop-blur-md","shadow-md");
}

});

document.querySelectorAll("#menu a").forEach(link => {
link.addEventListener("click", () => {
menu.classList.add("hidden");
});
});