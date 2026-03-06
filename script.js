// Interactive Map Data
const regionData = {
    paris: {
        title: "Paris - Haute Couture",
        desc: "The world's fashion capital. Home to major luxury houses like Dior and Chanel. Paris is synonymous with refined details and the revolutionary concept of haute couture."
    },
    brittany: {
        title: "Brittany - Breton Heritage",
        desc: "Famous for the 'coiffe bigouden'—towering lace headdresses—and the classic navy-and-white striped 'Marinière' shirt originally worn by sailors."
    },
    alsace: {
        title: "Alsace - Embroidered Tradition",
        desc: "Known for its distinctive 'Schlupfkapp' headdress with a massive black bow. Traditional outfits often feature rich red skirts and intricate floral embroidery."
    },
    provence: {
        title: "Provence - Rustic Elegance",
        desc: "Reflecting the sun-drenched landscape, Provencal fashion uses light fabrics like muslin and silk, often decorated with lavender motifs and colorful shawls."
    }
};

// Map Interaction
const pins = document.querySelectorAll('.region-pin');
const infoCard = document.getElementById('region-info');

pins.forEach(pin => {
    pin.addEventListener('click', () => {
        const region = pin.getAttribute('data-region');
        updateRegionInfo(region);
    });
    
    pin.addEventListener('mouseover', () => {
        const region = pin.getAttribute('data-region');
        updateRegionInfo(region);
    });
});

function updateRegionInfo(regionKey) {
    const data = regionData[regionKey];
    infoCard.innerHTML = `
        <h3 style="color: #c5a059; margin-bottom: 10px;">${data.title}</h3>
        <p>${data.desc}</p>
    `;
    infoCard.style.animation = 'fadeIn 0.5s';
}

// Reveal on Scroll Animation
const revealElements = document.querySelectorAll('.section, .timeline-item, .designer-card');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

revealElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.8s ease-out';
    revealObserver.observe(el);
});

// Smooth Scroll for Navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});