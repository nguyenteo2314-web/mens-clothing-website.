// Smooth scrolling for navigation links
document.querySelectorAll('nav ul li a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);
        window.scrollTo({
            top: targetSection.offsetTop - 80, // Adjust for fixed header
            behavior: 'smooth'
        });
    });
});

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animationDelay = '0s';
            entry.target.style.animationPlayState = 'running';
        }
    });
}, observerOptions);

// Observe category sections
document.querySelectorAll('.category').forEach(section => {
    observer.observe(section);
});

// Add hover effect to items
document.querySelectorAll('.item').forEach(item => {
    item.addEventListener('mouseenter', () => {
        item.style.transform = 'translateY(-10px) rotate(2deg)';
    });

    item.addEventListener('mouseleave', () => {
        item.style.transform = 'translateY(0) rotate(0deg)';
    });
});

// Mobile menu toggle (if needed)
const navToggle = document.createElement('button');
navToggle.textContent = '☰';
navToggle.style.display = 'none';
navToggle.style.background = 'none';
navToggle.style.border = 'none';
navToggle.style.color = '#fff';
navToggle.style.fontSize = '1.5rem';
navToggle.style.cursor = 'pointer';

document.querySelector('nav').appendChild(navToggle);

navToggle.addEventListener('click', () => {
    document.querySelector('nav ul').classList.toggle('show');
});

function checkScreenSize() {
    if (window.innerWidth <= 768) {
        navToggle.style.display = 'block';
        document.querySelector('nav ul').style.display = 'none';
    } else {
        navToggle.style.display = 'none';
        document.querySelector('nav ul').style.display = 'flex';
    }
}

window.addEventListener('resize', checkScreenSize);
checkScreenSize();

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    hero.style.backgroundPositionY = -(scrolled * 0.5) + 'px';
});

// Animate items on load
window.addEventListener('load', () => {
    document.querySelectorAll('.item').forEach((item, index) => {
        item.style.animation = `fadeInUp 0.6s ease-out ${index * 0.1}s both`;
    });
});
