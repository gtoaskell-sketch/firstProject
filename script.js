// ==========================================
// ПОДСКАЗКА: ВСТАВЬТЕ ВАШ API КЛЮЧ НИЖЕ (вместо sk-...)
// ==========================================
const OPENAI_API_KEY = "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";

// Restaurant Data
const restaurants = [
    {
        id: 1,
        name: "Hongdae Street Bites",
        category: "street",
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1583224964978-225ddb3ea434?auto=format&fit=crop&q=80&w=800",
        desc: "Famous for spicy Tteokbokki and crispy Twigim. A must-visit street food stall near Hongik University."
    },
    {
        id: 2,
        name: "Seoul Prime BBQ",
        category: "bbq",
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=800",
        desc: "Premium Samgyeopsal (Pork Belly) and Hanwoo beef grilled right at your table with endless side dishes."
    },
    {
        id: 3,
        name: "Grandma's Stew Pot",
        category: "stew",
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1580651315530-69c8e0026377?auto=format&fit=crop&q=80&w=800",
        desc: "Authentic, hearty Kimchi Jjigae made with 2-year aged fermented kimchi. Perfect for cold days."
    },
    {
        id: 4,
        name: "Gangnam Night Market",
        category: "street",
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1635368560195-2c813f044bb7?auto=format&fit=crop&q=80&w=800",
        desc: "Experience the vibrant night life with a variety of Korean street food skewers and hotteok."
    },
    {
        id: 5,
        name: "Iron Pan Galbi",
        category: "bbq",
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1498654896293-37aacf113fd9?auto=format&fit=crop&q=80&w=800",
        desc: "Marinated short ribs cooked on an iron pan. Sweet, savory, and incredibly tender meat."
    },
    {
        id: 6,
        name: "Busan Seafood Stew",
        category: "stew",
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1617093727343-374698b1b08d?auto=format&fit=crop&q=80&w=800",
        desc: "Spicy seafood stew loaded with fresh crab, shrimp, and clams, bringing the taste of the ocean."
    }
];

// DOM Elements
const navbar = document.getElementById('navbar');
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');
const filterBtns = document.querySelectorAll('.filter-btn');
const restaurantGrid = document.getElementById('restaurant-grid');
const fadeElements = document.querySelectorAll('.fade-in');

// Mobile Menu Toggle
mobileMenuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    const icon = mobileMenuBtn.querySelector('i');
    if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-xmark');
    } else {
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
    }
});

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const icon = mobileMenuBtn.querySelector('i');
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
    });
});

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Render Restaurants
function renderRestaurants(category = 'all') {
    restaurantGrid.innerHTML = '';
    
    const filteredRestaurants = category === 'all' 
        ? restaurants 
        : restaurants.filter(r => r.category === category);
        
    filteredRestaurants.forEach((rest, index) => {
        const card = document.createElement('div');
        card.className = 'restaurant-card fade-in visible';
        card.style.animationDelay = `${index * 0.1}s`;
        
        let categoryLabel = '';
        switch(rest.category) {
            case 'bbq': categoryLabel = 'K-BBQ'; break;
            case 'street': categoryLabel = 'Street Food'; break;
            case 'stew': categoryLabel = 'Soup & Stew'; break;
            default: categoryLabel = rest.category;
        }

        card.innerHTML = `
            <div class="card-img">
                <img src="${rest.image}" alt="${rest.name}">
                <div class="card-badge"><i class="fa-solid fa-star"></i> ${rest.rating}</div>
            </div>
            <div class="card-content">
                <span class="card-category">${categoryLabel}</span>
                <h3 class="card-title">${rest.name}</h3>
                <p class="card-desc">${rest.desc}</p>
                <div class="card-footer">
                    <a href="#" class="card-btn">View Details <i class="fa-solid fa-arrow-right"></i></a>
                </div>
            </div>
        `;
        
        restaurantGrid.appendChild(card);
    });
}

// Filter Functionality
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        filterBtns.forEach(b => b.classList.remove('active'));
        // Add active class to clicked button
        btn.classList.add('active');
        
        // Render filtered restaurants
        const filterValue = btn.getAttribute('data-filter');
        
        // Add a tiny delay for visual effect
        restaurantGrid.style.opacity = '0';
        setTimeout(() => {
            renderRestaurants(filterValue);
            restaurantGrid.style.opacity = '1';
        }, 300);
    });
});

// Scroll Animation Observer
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target); // Stop observing once visible
        }
    });
}, observerOptions);

// Naver Map Initialization
function initNaverMap() {
    const mapElement = document.getElementById('naverMap');
    if (!mapElement) return;

    try {
        if (typeof naver === 'undefined' || !naver.maps) {
            console.warn('Naver Maps API not loaded. Make sure you set the Client ID in index.html.');
            return;
        }
        
        // Hide warning if API is loaded
        const warningEl = document.getElementById('naver-warning');
        if (warningEl) warningEl.style.display = 'none';

        const mapOptions = {
            center: new naver.maps.LatLng(37.5568, 126.9245), // Seoul Center (Hongdae)
            zoom: 12
        };

        const map = new naver.maps.Map('naverMap', mapOptions);

        // Add some popular food district markers
        const districts = [
            { name: "Hongdae", lat: 37.5568, lng: 126.9245 },
            { name: "Myeongdong", lat: 37.5636, lng: 126.9834 },
            { name: "Gangnam", lat: 37.4979, lng: 127.0276 },
            { name: "Itaewon", lat: 37.5340, lng: 126.9940 }
        ];

        districts.forEach(d => {
            new naver.maps.Marker({
                position: new naver.maps.LatLng(d.lat, d.lng),
                map: map,
                title: d.name
            });
        });
    } catch (e) {
        console.error("Error initializing Naver Map:", e);
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // Initial render
    renderRestaurants();
    
    // Smooth transition for grid
    restaurantGrid.style.transition = 'opacity 0.3s ease';
    
    // Start observing elements for scroll animation
    setTimeout(() => {
        fadeElements.forEach(el => observer.observe(el));
    }, 100);

    // Initialize Naver Map
    initNaverMap();
});

// Translator Logic
const uploadArea = document.getElementById('upload-area');
const menuUpload = document.getElementById('menu-upload');
const previewArea = document.getElementById('preview-area');
const imagePreview = document.getElementById('image-preview');
const translateBtn = document.getElementById('translate-btn');
const translationResult = document.getElementById('translation-result');

if (uploadArea) {
    uploadArea.addEventListener('click', () => {
        menuUpload.click();
    });

    menuUpload.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                imagePreview.src = e.target.result;
                uploadArea.classList.add('hidden');
                previewArea.classList.remove('hidden');
                translationResult.classList.add('hidden');
            };
            reader.readAsDataURL(file);
        }
    });

    translateBtn.addEventListener('click', async () => {
        const apiKey = OPENAI_API_KEY.trim();
        
        if (!apiKey || apiKey === "sk-...") {
            alert('Пожалуйста, вставьте ваш OpenAI API ключ в файл script.js (в самом начале файла).');
            return;
        }

        translateBtn.disabled = true;
        translateBtn.innerHTML = 'Translating... <i class="fa-solid fa-circle-notch fa-spin"></i>';
        translationResult.classList.add('hidden');
        
        try {
            const response = await fetch('https://api.openai.com/v1/chat/completions', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${apiKey}`
                },
                body: JSON.stringify({
                    model: "gpt-4o",
                    messages: [
                        {
                            role: "system",
                            content: "You are an expert Korean menu translator. Extract the Korean menu dishes from the image. For each dish, provide its Korean name ('kr'), English translation ('en'), a breakdown of key ingredients ('ingredients' as an array of strings), and dietary info ('dietary' as an array of strings, e.g., 'Vegetarian', 'Halal Friendly', 'Contains Pork', 'Contains Peanuts'). Respond with JSON containing a single key 'items' which is an array of these objects."
                        },
                        {
                            role: "user",
                            content: [
                                { type: "text", text: "Please translate this menu." },
                                {
                                    type: "image_url",
                                    image_url: {
                                        url: imagePreview.src
                                    }
                                }
                            ]
                        }
                    ],
                    response_format: { type: "json_object" }
                })
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error?.message || 'Translation failed');
            }

            const data = await response.json();
            const resultObj = JSON.parse(data.choices[0].message.content);
            const items = resultObj.items || [];
            
            if (items.length === 0) {
                throw new Error("No menu items could be found or extracted from the image.");
            }

            let resultHtml = `<h4><i class="fa-solid fa-check-circle"></i> Translation Results</h4>`;
            items.forEach(item => {
                const ingredientsHtml = item.ingredients && item.ingredients.length > 0 
                    ? `<div class="result-ingredients"><i class="fa-solid fa-utensils"></i> ${item.ingredients.join(', ')}</div>` 
                    : '';
                
                const dietaryHtml = item.dietary && item.dietary.length > 0
                    ? `<div class="result-dietary">` + item.dietary.map(d => `<span class="dietary-badge ${d.toLowerCase().includes('pork') || d.toLowerCase().includes('peanut') || d.toLowerCase().includes('shellfish') ? 'danger' : 'safe'}">${d}</span>`).join('') + `</div>`
                    : '';

                resultHtml += `
                    <div class="result-item detailed">
                        <div class="result-header">
                            <span class="result-kr">${item.kr || ''}</span>
                            <span class="result-en">${item.en || ''}</span>
                        </div>
                        ${ingredientsHtml}
                        ${dietaryHtml}
                    </div>
                `;
            });
            
            translationResult.innerHTML = resultHtml;
            translationResult.classList.remove('hidden');

        } catch (error) {
            translationResult.innerHTML = `
                <h4 style="color: #ef4444;"><i class="fa-solid fa-circle-exclamation"></i> Error</h4>
                <p style="color: var(--text-secondary); margin-top: 0.5rem;">${error.message}</p>
            `;
            translationResult.classList.remove('hidden');
        } finally {
            translateBtn.disabled = false;
            translateBtn.innerHTML = 'Translate Menu <i class="fa-solid fa-language"></i>';
        }
    });
}
