
/* =========================
   MOBILE NAVIGATION
========================= */

const menuBtn = document.querySelector(".menu-btn");
const navMenu = document.querySelector("nav ul");

if(menuBtn){
    menuBtn.addEventListener("click", () => {
        navMenu.classList.toggle("show");
    });
}

/* =========================
   SMOOTH SCROLLING
========================= */

const navLinks = document.querySelectorAll('nav ul li a');

navLinks.forEach(link => {
    link.addEventListener('click', function(e){

        const targetId = this.getAttribute("href");

        if(targetId.startsWith("#")){

            e.preventDefault();

            const targetSection = document.querySelector(targetId);

            if(targetSection){
                targetSection.scrollIntoView({
                    behavior: "smooth"
                });
            }
        }
    });
});

/* =========================
   CONTACT FORM ALERT
========================= */

const contactForm = document.querySelector("form");

if(contactForm){

    contactForm.addEventListener("submit", function(e){

        e.preventDefault();

        alert("Thank you for contacting VisionEdge Graphics!");

        contactForm.reset();
    });
}

/* =========================
   ACTIVE NAVIGATION LINK
========================= */

const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.clientHeight;

        if(pageYOffset >= sectionTop){
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if(link.getAttribute("href") === `#${current}`){
            link.classList.add("active");
        }
    });
});

/* =========================
   SCROLL TO TOP BUTTON
========================= */

const scrollBtn = document.createElement("button");

scrollBtn.innerHTML = "↑";
scrollBtn.classList.add("scroll-top-btn");

document.body.appendChild(scrollBtn);

window.addEventListener("scroll", () => {

    if(window.scrollY > 300){
        scrollBtn.style.display = "block";
    }else{
        scrollBtn.style.display = "none";
    }
});

scrollBtn.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

/* =========================
   BUTTON STYLES
========================= */

scrollBtn.style.position = "fixed";
scrollBtn.style.bottom = "20px";
scrollBtn.style.right = "20px";
scrollBtn.style.padding = "12px 18px";
scrollBtn.style.border = "none";
scrollBtn.style.background = "#00bcd4";
scrollBtn.style.color = "#fff";
scrollBtn.style.fontSize = "20px";
scrollBtn.style.borderRadius = "50%";
scrollBtn.style.cursor = "pointer";
scrollBtn.style.display = "none";
scrollBtn.style.boxShadow = "0 4px 10px rgba(0,0,0,0.2)";
scrollBtn.style.zIndex = "1000";