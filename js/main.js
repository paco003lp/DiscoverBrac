// Burger menu funkcionalnost
const burger = document.querySelector('.burger');
const navLinks = document.querySelector('.nav-links');
const navLinksLi = document.querySelectorAll('.nav-links li');

burger.addEventListener('click', () => {
    // Toggle navigacije
    navLinks.classList.toggle('nav-active');
    
    // Animacija linkova
    navLinksLi.forEach((link, index) => {
        if (link.style.animation) {
            link.style.animation = '';
        } else {
            link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.3}s`;
        }
    });
    
    // Burger animacija
    burger.classList.toggle('toggle');
});

// Zatvaranje navigacije nakon klika na link
navLinksLi.forEach(link => {
    link.addEventListener('click', () => {
        if (navLinks.classList.contains('nav-active')) {
            navLinks.classList.remove('nav-active');
            burger.classList.remove('toggle');
            navLinksLi.forEach(link => {
                link.style.animation = '';
            });
        }
    });
});

// Smooth scroll za anchor linkove
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Aktivna navigacija
const currentLocation = location.href;
const menuItems = document.querySelectorAll('.nav-links a');
menuItems.forEach(item => {
    if (item.href === currentLocation) {
        item.classList.add('active');
    }
});

// Animacija za aktivnosti kartice
const activityCards = document.querySelectorAll('.activity-card');
const observerOptions = {
    threshold: 0.5
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
        }
    });
}, observerOptions);

activityCards.forEach(card => {
    observer.observe(card);
});

// Navbar scroll efekat - Hide on scroll down, show on scroll up
let lastScrollTop = 0;
window.addEventListener('scroll', () => {
    const nav = document.querySelector('.navbar');
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    if (scrollTop > lastScrollTop) {
        // Scroll down
        nav.classList.add('navbar-hidden');
    } else {
        // Scroll up
        nav.classList.remove('navbar-hidden');
    }
    lastScrollTop = scrollTop;
});

// Lazy loading za slike
document.addEventListener("DOMContentLoaded", function() {
    const lazyImages = [].slice.call(document.querySelectorAll("img.lazy"));

    if ("IntersectionObserver" in window) {
        let lazyImageObserver = new IntersectionObserver(function(entries, observer) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    let lazyImage = entry.target;
                    lazyImage.src = lazyImage.dataset.src;
                    lazyImage.classList.remove("lazy");
                    lazyImageObserver.unobserve(lazyImage);
                }
            });
        });

        lazyImages.forEach(function(lazyImage) {
            lazyImageObserver.observe(lazyImage);
        });
    }
});

// Hero Slideshow
document.addEventListener("DOMContentLoaded", function() {
    const heroImages = document.querySelectorAll('#hero .hero-slideshow img');
    const heroTexts = document.querySelectorAll('#hero .hero-content-wrapper .hero-content');

    const prevButton = document.querySelector('.slide-arrow.prev');
    const nextButton = document.querySelector('.slide-arrow.next');
    let currentImageIndex = 0;

    function showImage(index) {
        // slike
        heroImages.forEach((img, i) => {
            img.classList.toggle('active', i === index);
        });
    
        // tekst
        heroTexts.forEach((text, i) => {
            text.classList.toggle('active', i === index);
        });
    }

    function nextImage() {
        currentImageIndex = (currentImageIndex + 1) % heroImages.length;
        showImage(currentImageIndex);
    }
    
    function prevImage() {
        currentImageIndex = (currentImageIndex - 1 + heroImages.length) % heroImages.length;
        showImage(currentImageIndex);
    }

    if (heroImages.length > 0) {
        showImage(currentImageIndex);
        
        // Automatsko slidanje
        let slideInterval = setInterval(nextImage, 5000);

        // Event listeneri za strelice
        if (prevButton && nextButton) {
            prevButton.addEventListener('click', () => {
                clearInterval(slideInterval);
                prevImage();
                slideInterval = setInterval(nextImage, 5000);
            });

            nextButton.addEventListener('click', () => {
                clearInterval(slideInterval);
                nextImage();
                slideInterval = setInterval(nextImage, 5000);
            });
        }
    }
});

// Video Modal
const videoModal = document.getElementById('videoModal');
const openVideoBtn = document.getElementById('openVideoBtn');
const closeBtn = document.querySelector('.video-modal .close-btn');
const videoIframe = document.getElementById('videoIframe');

openVideoBtn.addEventListener('click', () => {
    videoModal.style.display = 'flex';
    videoIframe.src = 'https://www.youtube.com/embed/uCSi0iALE74'; // Set video source
});

closeBtn.addEventListener('click', () => {
    videoModal.style.display = 'none';
    videoIframe.src = ''; // Stop video playback
});

window.addEventListener('click', (event) => {
    if (event.target == videoModal) {
        videoModal.style.display = 'none';
        videoIframe.src = ''; // Stop video playback
    }
}); 