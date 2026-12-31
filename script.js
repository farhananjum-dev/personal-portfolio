/* ============================================================
   FARHAN PORTFOLIO - MAIN JAVASCRIPT ENGINE
   ============================================================ */

// ------------------------------------------------------------
// 1. MOBILE HAMBURGER MENU CLICK & AUTO-CLOSE
// ------------------------------------------------------------
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("nav-menu");
const navLinksItems = document.querySelectorAll("nav ul li a");

if (hamburger && navMenu) {
    hamburger.addEventListener("click", () => {
        navMenu.classList.toggle("active");

        const icon = hamburger.querySelector("i");
        if (navMenu.classList.contains("active")) {
            icon.classList.remove("fa-bars");
            icon.classList.add("fa-xmark");
        } else {
            icon.classList.remove("fa-xmark");
            icon.classList.add("fa-bars");
        }
    });

    navLinksItems.forEach((link) => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("active");
            const icon = hamburger.querySelector("i");
            if (icon) {
                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");
            }
        });
    });
}

// ------------------------------------------------------------
// 2. DYNAMIC TYPING EFFECT WITH AUTO-EXPANDING TRACE BAR
// ------------------------------------------------------------
const typingText = document.querySelector(".role");
const roleTraceLine = document.getElementById("roleTraceLine");

const roles = [
    "PROBLEM SOLVING ENTHUSIAST",
    "MERN STACK ARCHITECT",
    "SIGMA 12 SCHOLAR",
    "BSc IT STUDENT",
    "ASPIRING FULL STACK DEVELOPER"
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    if (!typingText) return;
    const currentRole = roles[roleIndex];

    if (isDeleting) {
        typingText.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingText.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
    }

    // Dynamic width sync: role text ke exact size ke sath trace bar expand hoga
    if (roleTraceLine) {
        const textWidth = typingText.offsetWidth;
        roleTraceLine.style.width = textWidth > 0 ? `${textWidth}px` : "20px";
    }

    if (!isDeleting && charIndex === currentRole.length) {
        isDeleting = true;
        setTimeout(typeEffect, 2000);
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(typeEffect, 500);
    } else {
        setTimeout(typeEffect, isDeleting ? 40 : 80);
    }
}

document.addEventListener("DOMContentLoaded", typeEffect);

// ------------------------------------------------------------
// 3. ACTIVE NAVBAR LINK HIGHLIGHTER & SLIDING INDICATOR
// ------------------------------------------------------------
const sectionsList = document.querySelectorAll("section");
const navbarLinks = document.querySelectorAll("nav ul li a");
const navIndicator = document.getElementById("navIndicator");

function moveIndicator(targetLink) {
    if (!navIndicator || !targetLink) return;

    if (window.innerWidth > 768) {
        const linkRect = targetLink.getBoundingClientRect();
        const navRect = targetLink.closest("nav").getBoundingClientRect();

        const offsetLeft = linkRect.left - navRect.left;
        const width = linkRect.width;

        navIndicator.style.width = `${width}px`;
        navIndicator.style.left = `${offsetLeft}px`;
        navIndicator.classList.add("visible");
    } else {
        navIndicator.classList.remove("visible");
    }
}

window.addEventListener("scroll", () => {
    let currentSectionId = "";

    sectionsList.forEach((section) => {
        const sectionTop = section.offsetTop;
        if (window.scrollY >= sectionTop - 180) {
            currentSectionId = section.getAttribute("id");
        }
    });

    navbarLinks.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${currentSectionId}`) {
            link.classList.add("active");
            moveIndicator(link);
        }
    });
});

navbarLinks.forEach((link) => {
    link.addEventListener("click", () => {
        navbarLinks.forEach((item) => item.classList.remove("active"));
        link.classList.add("active");
        moveIndicator(link);
    });
});

window.addEventListener("resize", () => {
    const activeLink = document.querySelector("nav ul li a.active");
    if (activeLink) moveIndicator(activeLink);
});

document.addEventListener("DOMContentLoaded", () => {
    const activeLink = document.querySelector("nav ul li a.active") || navbarLinks[0];
    if (activeLink) {
        setTimeout(() => moveIndicator(activeLink), 150);
    }
});

// ------------------------------------------------------------
// 4. TOP SCROLL PROGRESS BAR INDICATOR
// ------------------------------------------------------------
const progressBar = document.getElementById("scrollProgressBar");

window.addEventListener("scroll", () => {
    if (progressBar) {
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (window.scrollY / totalHeight) * 100;
        progressBar.style.width = `${scrollPercent}%`;
    }
});

// ------------------------------------------------------------
// 5. SCROLL TO TOP FLOATING BUTTON
// ------------------------------------------------------------
const scrollTopBtn = document.createElement("button");
scrollTopBtn.classList.add("scroll-top-btn");
scrollTopBtn.setAttribute("title", "Scroll to top");
scrollTopBtn.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';
document.body.appendChild(scrollTopBtn);

window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        scrollTopBtn.classList.add("show");
    } else {
        scrollTopBtn.classList.remove("show");
    }
});

scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// ------------------------------------------------------------
// 6. DARK / LIGHT MODE THEME SWITCHER
// ------------------------------------------------------------
const themeToggleBtn = document.getElementById("theme-toggle");

if (themeToggleBtn) {
    const themeIcon = themeToggleBtn.querySelector("i");
    const savedTheme = localStorage.getItem("selected-theme");

    if (savedTheme === "light") {
        document.body.classList.add("light-theme");
        themeIcon.classList.remove("fa-moon");
        themeIcon.classList.add("fa-sun");
    }

    themeToggleBtn.addEventListener("click", () => {
        document.body.classList.toggle("light-theme");

        if (document.body.classList.contains("light-theme")) {
            themeIcon.classList.remove("fa-moon");
            themeIcon.classList.add("fa-sun");
            localStorage.setItem("selected-theme", "light");
        } else {
            themeIcon.classList.remove("fa-sun");
            themeIcon.classList.add("fa-moon");
            localStorage.setItem("selected-theme", "dark");
        }
    });
}

// ------------------------------------------------------------
// 7. KEY HIGHLIGHTS STATS & PROGRESS RINGS ANIMATION
// ------------------------------------------------------------
const statNumbers = document.querySelectorAll(".stat-number");
const progressRings = document.querySelectorAll(".progress-ring-circle");
const statsSection = document.querySelector(".stats-section");
let statsAnimated = false;

function animateStatsAndRings() {
    statNumbers.forEach((num) => {
        const target = +num.getAttribute("data-target");
        const speed = target / 40;

        const updateCount = () => {
            const current = +num.innerText.replace("+", "").replace("%", "");

            if (current < target) {
                const nextVal = Math.ceil(current + speed);

                if (target === 100 && num.nextElementSibling.innerText.includes("%")) {
                    num.innerText = nextVal + "%";
                } else {
                    num.innerText = nextVal + "+";
                }

                setTimeout(updateCount, 30);
            } else {
                if (target === 100 && num.nextElementSibling.innerText.includes("%")) {
                    num.innerText = target + "%";
                } else {
                    num.innerText = target + "+";
                }
            }
        };

        updateCount();
    });

    progressRings.forEach((circle) => {
        const radius = circle.r.baseVal.value;
        const circumference = 2 * Math.PI * radius;
        const percent = +circle.getAttribute("data-percent");
        const offset = circumference - (percent / 100) * circumference;

        circle.style.strokeDashoffset = offset;
    });
}

if (statsSection) {
    const statsObserver = new IntersectionObserver(
        (entries) => {
            if (entries[0].isIntersecting && !statsAnimated) {
                animateStatsAndRings();
                statsAnimated = true;
            }
        },
        { threshold: 0.4 }
    );

    statsObserver.observe(statsSection);
}

// ------------------------------------------------------------
// 8. CERTIFICATE LIGHTBOX MODAL & CLIPBOARD ENGINE
// ------------------------------------------------------------
const certificateData = [
    {
        title: "C Programming Certification",
        issuer: "KnowledgeGate",
        image: "assets/c-cert.png",
        id: "KG-CP-2025-077",
        verifyUrl: "https://www.knowledgegate.in/"
    },
    {
        title: "Complete Java Programming",
        issuer: "KnowledgeGate",
        image: "assets/java-cert.png",
        id: "KG-JAVA-2025-095",
        verifyUrl: "https://www.knowledgegate.in/"
    },
    {
        title: "Career Development Workshop",
        issuer: "Medha Career Center (GCG)",
        image: "assets/medha-cert.png",
        id: "MEDHA-GCG-2025",
        verifyUrl: "https://medha.org.in/"
    },
    {
        title: "Full Stack Web Development (Delta)",
        issuer: "Apna College",
        image: "assets/apna-college-cert.png",
        id: "6b363553743a41e9d0078bec",
        verifyUrl: "assets/Apna College Certificate.pdf"
    }
];

let currentCertIndex = 0;

function openDynamicModal(index) {
    currentCertIndex = index;
    updateModalContent();

    const modal = document.getElementById("certModal");
    if (modal) {
        modal.style.display = "flex";
        document.body.style.overflow = "hidden";
    }
}

function updateModalContent() {
    const cert = certificateData[currentCertIndex];
    const modalImg = document.getElementById("modalImg");
    const modalCaption = document.getElementById("modalCaption");
    const modalSub = document.getElementById("modalSub");
    const downloadBtn = document.getElementById("modalDownloadBtn");
    const verifyBtn = document.getElementById("modalVerifyBtn");

    if (modalImg && modalCaption) {
        modalImg.src = cert.image;
        modalCaption.textContent = cert.title;
        modalSub.innerHTML = `<i class="fa-solid fa-building-columns"></i> ${cert.issuer} • ID: ${cert.id}`;

        if (downloadBtn) {
            downloadBtn.href = cert.image;
            downloadBtn.setAttribute("download", `${cert.title.replace(/\s+/g, "_")}.png`);
        }

        if (verifyBtn) {
            verifyBtn.href = cert.verifyUrl;
        }
    }
}

function navigateModal(direction) {
    currentCertIndex += direction;

    if (currentCertIndex < 0) {
        currentCertIndex = certificateData.length - 1;
    } else if (currentCertIndex >= certificateData.length) {
        currentCertIndex = 0;
    }

    updateModalContent();
}

function closeModal() {
    const modal = document.getElementById("certModal");
    if (modal) {
        modal.style.display = "none";
        document.body.style.overflow = "auto";
    }
}

function closeModalOnOutsideClick(event) {
    const modal = document.getElementById("certModal");
    if (event.target === modal) {
        closeModal();
    }
}

document.addEventListener("keydown", (event) => {
    const modal = document.getElementById("certModal");
    if (modal && modal.style.display === "flex") {
        if (event.key === "Escape") {
            closeModal();
        } else if (event.key === "ArrowLeft") {
            navigateModal(-1);
        } else if (event.key === "ArrowRight") {
            navigateModal(1);
        }
    }
});

function copyCredId(idText, buttonElement) {
    navigator.clipboard.writeText(idText).then(() => {
        const icon = buttonElement.querySelector("i");
        if (icon) {
            icon.classList.remove("fa-copy");
            icon.classList.add("fa-check");
            buttonElement.style.color = "#4ade80";

            setTimeout(() => {
                icon.classList.remove("fa-check");
                icon.classList.add("fa-copy");
                buttonElement.style.color = "";
            }, 1800);
        }
    });
}

// ------------------------------------------------------------
// 9. PROJECTS CATEGORY FILTERING & SUBTLE 3D TILT EFFECT
// ------------------------------------------------------------
const filterBtns = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
        filterBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        const filterValue = btn.getAttribute("data-filter");

        projectCards.forEach((card) => {
            const categories = card.getAttribute("data-category").split(" ");
            card.style.transform = "perspective(1200px) rotateX(0deg) rotateY(0deg) translateY(0)";

            if (filterValue === "all" || categories.includes(filterValue)) {
                card.classList.remove("hide");
                card.classList.add("show");
            } else {
                card.classList.remove("show");
                card.classList.add("hide");
            }
        });
    });
});

const tiltCards = document.querySelectorAll(".tilt-card");

tiltCards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
        if (card.classList.contains("hide")) return;

        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        // Subtle rotation (1.8 degree max) - naturally smooth aur non-distracting
        const rotateX = -((y - centerY) / centerY) * 1.8;
        const rotateY = ((x - centerX) / centerX) * 1.8;

        card.style.transition = "transform 0.12s ease-out";
        card.style.transform = `perspective(1200px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-3px)`;
    });

    card.addEventListener("mouseleave", () => {
        card.style.transition = "transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1)";
        card.style.transform = "perspective(1200px) rotateX(0deg) rotateY(0deg) translateY(0)";
    });
});

// ------------------------------------------------------------
// 10. CONTACT FORM SUBMISSION (WEB3FORMS)
// ------------------------------------------------------------
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
const submitBtn = document.getElementById("submitBtn");

if (contactForm) {
    contactForm.addEventListener("submit", function(e) {
        e.preventDefault();

        // 1. Loading state
        const originalBtnHtml = submitBtn ? submitBtn.innerHTML : "";
        if (submitBtn) {
            submitBtn.innerHTML = '<span>Sending...</span> <i class="fa-solid fa-spinner fa-spin"></i>';
            submitBtn.disabled = true;
        }
        if (formStatus) {
            formStatus.style.color = "#38bdf8";
            formStatus.innerText = "Sending your message...";
        }

        // 2. Form Data send to Web3Forms API
        const formData = new FormData(contactForm);

        fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: formData
        })
        .then(async (response) => {
            let res = await response.json();
            if (response.status === 200) {
                if (formStatus) {
                    formStatus.style.color = "#4ade80";
                    formStatus.innerText = "✓ Thank you! Your message has been sent to Farhan's Gmail.";
                }
                contactForm.reset();
            } else {
                if (formStatus) {
                    formStatus.style.color = "#ef4444";
                    formStatus.innerText = res.message || "Something went wrong!";
                }
            }
        })
        .catch((error) => {
            console.error("Fetch error:", error);
            if (formStatus) {
                formStatus.style.color = "#ef4444";
                formStatus.innerText = "Network error. Please make sure you are using Live Server!";
            }
        })
        .finally(() => {
            if (submitBtn) {
                submitBtn.innerHTML = originalBtnHtml;
                submitBtn.disabled = false;
            }
            setTimeout(() => {
                if (formStatus) formStatus.innerText = "";
            }, 6000);
        });
    });
}

// ------------------------------------------------------------
// 11. MACOS TERMINAL DYNAMIC COMMAND TYPING
// ------------------------------------------------------------
const terminalInput = document.getElementById("terminalDynamicInput");

const terminalCommands = [
    "npm run dev --sigma12",
    "gcc dsa_core.c -o dsa_out && ./dsa_out",
    "git commit -m 'feat: full stack scalable mern'",
    "ping gaya-college-network -c 4",
    "echo 'Welcome to Farhan\\'s Dev Space!'"
];

let tCmdIndex = 0;
let tCharIndex = 0;
let tIsDeleting = false;

function typeTerminalCommand() {
    if (!terminalInput) return;

    const currentCmd = terminalCommands[tCmdIndex];

    if (tIsDeleting) {
        terminalInput.textContent = currentCmd.substring(0, tCharIndex - 1);
        tCharIndex--;
    } else {
        terminalInput.textContent = currentCmd.substring(0, tCharIndex + 1);
        tCharIndex++;
    }

    if (!tIsDeleting && tCharIndex === currentCmd.length) {
        tIsDeleting = true;
        setTimeout(typeTerminalCommand, 2500);
    } else if (tIsDeleting && tCharIndex === 0) {
        tIsDeleting = false;
        tCmdIndex = (tCmdIndex + 1) % terminalCommands.length;
        setTimeout(typeTerminalCommand, 500);
    } else {
        setTimeout(typeTerminalCommand, tIsDeleting ? 40 : 85);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    setTimeout(typeTerminalCommand, 800);
});