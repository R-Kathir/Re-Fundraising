document.addEventListener('DOMContentLoaded', () => {

    const header = document.getElementById('header');

    const triggerHeight = 150;


    window.addEventListener('scroll', () => {

        if (window.scrollY > triggerHeight) {
            header.classList.add('fixed');
        } else {
            header.classList.remove('fixed');
        }

    });
});

document.addEventListener("DOMContentLoaded", () => {


    const hamburger = document.getElementById("hamburger");
    const navMenu = document.getElementById("navMenu");
    const closeMenu = document.getElementById("closeMenu");

    function openMenu() {
        navMenu.classList.add("active");
        closeMenu.classList.add("active");
        document.body.style.overflow = "hidden";
        lenis.stop();
    }

    function closeNav() {
        navMenu.classList.remove("active");
        closeMenu.classList.remove("active");
        document.body.style.overflow = "";
        lenis.start();
    }

    hamburger.addEventListener("click", openMenu);
    closeMenu.addEventListener("click", closeNav);

    document.querySelectorAll(".nav-items a").forEach(link => {
        link.addEventListener("click", closeNav);
    });
});
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('newsletterForm');
    const emailInput = document.getElementById('newsletterEmail');
    const messageDiv = document.getElementById('newsletterMessage');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const emailValue = emailInput.value.trim();

        messageDiv.className = 'form-message';

        if (emailValue === '') {
            showError('Please enter an email address.');
        } else if (!emailRegex.test(emailValue)) {
            showError('Oops! That doesn\'t look like a valid email.');
        } else {
            window.location.href = '404page.html'
        }
    });

    function showError(msg) {
        messageDiv.innerHTML = `<span class="material-icons">error_outline</span> ${msg}`;
        messageDiv.classList.add('error');
    }

    function showSuccess(msg) {
        messageDiv.innerHTML = `<span class="material-icons">check_circle</span> ${msg}`;
        messageDiv.classList.add('success');
    }
});

const isMobile = window.innerWidth < 768;

const lenis = new Lenis({
    duration: isMobile ? 2.5 : 1.6,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothTouch: true
});


lenis.on('scroll', ScrollTrigger.update);

gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
});

gsap.ticker.lagSmoothing(0);


const floaters = document.querySelectorAll('.floater');

floaters.forEach((floater) => {
    const speed = floater.getAttribute('data-speed') || 0.5;

    gsap.to(floater, {
        scrollTrigger: {
            trigger: floater,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
        },
        y: -100 * speed,
        ease: "none"
    });
});

gsap.from(".fade-left", {
    x: -100,
    opacity: 0,
    duration: 1
});

gsap.from(".fade-right", {
    x: 100,
    opacity: 0,
    duration: 1,
    delay: 0.5
});
const sections = document.querySelectorAll('.reveal-section');

sections.forEach(section => {

    const images = section.querySelectorAll('.reveal-image');

    gsap.fromTo(images,
        { clipPath: 'inset(0% 0% 100% 0%)' },
        {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.5,
            ease: 'power3.out',
            stagger: 0.2,
            scrollTrigger: {
                trigger: section,
                start: 'top 80%',
            }
        }
    );

    const leftImage = section.querySelectorAll('.reveal-image1');

    gsap.fromTo(leftImage,
        { clipPath: 'inset(0% 100% 0% 0%)' },
        {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.5,
            ease: 'power3.out',
            stagger: 0.2,
            scrollTrigger: {
                trigger: section,
                start: 'top 80%',
            }
        }
    );
});

ScrollTrigger.refresh();
if (AOS) {
    AOS.init({
        startEvent: 'load',
        duration: 800,
        easing: 'ease-out-cubic',
        offset: 120,
        delay: 50,
        once: true,
        mirror: false,
        anchorPlacement: 'top-bottom'
    });
}
window.addEventListener("load", () => {

    gsap.registerPlugin(ScrollTrigger);

    const italicHeaders = gsap.utils.toArray(".sec-italic");
    italicHeaders.forEach((element) => {
        gsap.from(element, {
            scrollTrigger: { trigger: element, start: "top 85%" },
            y: 80,
            opacity: 0,
            filter: "blur(10px)",
            duration: 0.5,
            ease: "power3.out"
        });
    });

    const sectionHeaders = document.querySelectorAll('.sec-head');

    sectionHeaders.forEach((header) => {

        const splitText = new SplitType(header, { types: 'lines, words' });

        gsap.set(splitText.lines, { overflow: "hidden" });

        gsap.from(splitText.words, {
            scrollTrigger: {
                trigger: header,
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            },
            y: -100,
            opacity: 0,
            rotation: "random(-80, 80)",
            duration: 0.4,
            ease: "back",
            stagger: 0
        });
    });
});