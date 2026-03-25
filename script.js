// ===== SMOOTH TYPING EFFECT =====
const roles = [
    "Data Engineer",
    "ETL & Automation Specialist",
    "AI-Driven HR Analytics Expert"
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typingElement = document.getElementById("typing");

function typeEffect() {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typingElement.textContent = currentRole.substring(0, charIndex);

    let speed = isDeleting ? 40 : 80;

    // pause at full word
    if (!isDeleting && charIndex === currentRole.length) {
        speed = 1200;
        isDeleting = true;
    }

    // move to next word
    if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        speed = 300;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();


// ===== COPY EMAIL =====
document.getElementById("copyBtn").addEventListener("click", () => {
    const email = document.getElementById("email").innerText;
    navigator.clipboard.writeText(email);

    const btn = document.getElementById("copyBtn");
    btn.textContent = "Copied!";
    setTimeout(() => btn.textContent = "Copy", 2000);
});


// ===== PROJECT FILTER =====
const buttons = document.querySelectorAll("#filters button");
const projects = document.querySelectorAll(".project");

buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        const filter = btn.getAttribute("data-filter");

        projects.forEach(project => {
            if (filter === "all" || project.classList.contains(filter)) {
                project.style.display = "block";
            } else {
                project.style.display = "none";
            }
        });
    });
});


// ===== SCROLL PROGRESS BAR =====
window.addEventListener("scroll", () => {
    const scrollTop = document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progress = (scrollTop / height) * 100;

    document.getElementById("progress-bar").style.width = progress + "%";
});


// ===== ACTIVE NAV HIGHLIGHT (FIXED) =====
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 120;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.parentElement.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.parentElement.classList.add("active");
        }
    });
});


// ===== MODAL =====
function openModal() {
    document.getElementById("imageModal").style.display = "block";
}

function closeModal() {
    document.getElementById("imageModal").style.display = "none";
}

// close when clicking outside image
window.onclick = function(event) {
    const modal = document.getElementById("imageModal");
    if (event.target === modal) {
        modal.style.display = "none";
    }
};