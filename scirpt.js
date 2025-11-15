// Common Data for all pages
const researchData = [
    {
        id: 1,
        title: "AI-Powered Healthcare Diagnostics",
        description: "Developing machine learning models for early disease detection and diagnosis.",
        image: "https://via.placeholder.com/400x250/00447c/ffffff?text=AI+Healthcare",
        tags: ["ai", "healthcare"],
        category: "ai"
    },
    {
        id: 2,
        title: "Solar Energy Optimization",
        description: "Research on improving solar panel efficiency and energy storage systems.",
        image: "https://via.placeholder.com/400x250/f2a900/000000?text=Solar+Energy",
        tags: ["energy", "renewable"],
        category: "energy"
    },
    {
        id: 3,
        title: "Advanced Composite Materials",
        description: "Developing lightweight, high-strength materials for aerospace applications.",
        image: "https://via.placeholder.com/400x250/8b0000/ffffff?text=Composite+Materials",
        tags: ["materials", "aerospace"],
        category: "materials"
    },
    {
        id: 4,
        title: "Water Purification Technologies",
        description: "Innovative approaches to clean water access in rural communities.",
        image: "https://via.placeholder.com/400x250/006400/ffffff?text=Water+Purification",
        tags: ["environment", "sustainability"],
        category: "environment"
    },
    {
        id: 5,
        title: "Natural Language Processing",
        description: "Developing AI systems that understand and generate human language.",
        image: "https://via.placeholder.com/400x250/4b0082/ffffff?text=NLP+Research",
        tags: ["ai", "nlp"],
        category: "ai"
    },
    {
        id: 6,
        title: "Biofuel Production",
        description: "Sustainable biofuel production from agricultural waste materials.",
        image: "https://via.placeholder.com/400x250/228b22/ffffff?text=Biofuel+Research",
        tags: ["energy", "biotech", "environment"],
        category: "biotech"
    }
];

const newsData = [
    {
        id: 1,
        title: "MUET Ranked Among Top Engineering Universities",
        excerpt: "Mehran University has been ranked among the top 5 engineering universities in Pakistan according to the latest HEC rankings.",
        image: "https://via.placeholder.com/400x250/00447c/ffffff?text=University+Ranking",
        date: "2025-01-15",
        category: "achievement"
    },
    {
        id: 2,
        title: "New Research Grant Awarded for AI Project",
        excerpt: "The university has received a $2 million grant for artificial intelligence research in healthcare applications.",
        image: "https://via.placeholder.com/400x250/f2a900/000000?text=Research+Grant",
        date: "2025-01-10",
        category: "research"
    },
    {
        id: 3,
        title: "Annual Engineering Exhibition 2025",
        excerpt: "Students showcase innovative projects at the annual engineering exhibition with industry partners.",
        image: "https://via.placeholder.com/400x250/8b0000/ffffff?text=Engineering+Expo",
        date: "2025-01-05",
        category: "event"
    },
    {
        id: 4,
        title: "Collaboration with International University",
        excerpt: "MUET signs MoU with leading European university for student exchange programs.",
        image: "https://via.placeholder.com/400x250/006400/ffffff?text=International+Collab",
        date: "2024-12-20",
        category: "partnership"
    },
    {
        id: 5,
        title: "New Computer Science Building Inaugurated",
        excerpt: "State-of-the-art facility equipped with latest technology and research labs opened for students.",
        image: "https://via.placeholder.com/400x250/4b0082/ffffff?text=New+Building",
        date: "2024-12-15",
        category: "infrastructure"
    },
    {
        id: 6,
        title: "Faculty Member Receives National Award",
        excerpt: "Dr. Ahmed Khan honored with National Science Award for contributions to renewable energy research.",
        image: "https://via.placeholder.com/400x250/228b22/ffffff?text=National+Award",
        date: "2024-12-10",
        category: "achievement"
    },
    {
        id: 7,
        title: "Student Team Wins National Robotics Competition",
        excerpt: "MUET robotics team secured first position in the National Robotics Championship 2024.",
        image: "https://via.placeholder.com/400x250/8b4513/ffffff?text=Robotics+Win",
        date: "2024-11-28",
        category: "achievement"
    },
    {
        id: 8,
        title: "International Conference on Sustainable Energy",
        excerpt: "Three-day conference brings together experts from around the world to discuss renewable energy solutions.",
        image: "https://via.placeholder.com/400x250/2e8b57/ffffff?text=Energy+Conference",
        date: "2024-11-15",
        category: "event"
    }
];

const eventsData = {
    upcoming: [
        {
            id: 1,
            title: "Open House 2025",
            date: "2025-02-15",
            time: "10:00 AM - 4:00 PM",
            location: "Main Campus",
            description: "Prospective students and parents are invited to explore our campus and academic programs."
        },
        {
            id: 2,
            title: "International Conference on AI",
            date: "2025-03-20",
            time: "9:00 AM - 5:00 PM",
            location: "Conference Hall",
            description: "Leading researchers and industry experts discuss the future of artificial intelligence."
        },
        {
            id: 3,
            title: "Career Fair 2025",
            date: "2025-04-10",
            time: "10:00 AM - 3:00 PM",
            location: "Student Center",
            description: "Connect with top employers and explore career opportunities in engineering and technology."
        }
    ],
    past: [
        {
            id: 4,
            title: "Annual Convocation 2024",
            date: "2024-12-05",
            time: "2:00 PM - 5:00 PM",
            location: "Convocation Ground",
            description: "Graduation ceremony for the class of 2024 with distinguished guest speaker."
        },
        {
            id: 5,
            title: "Engineering Workshop",
            date: "2024-11-20",
            time: "9:00 AM - 4:00 PM",
            location: "Engineering Building",
            description: "Hands-on workshop on modern engineering techniques and tools."
        },
        {
            id: 6,
            title: "Research Symposium",
            date: "2024-10-15",
            time: "10:00 AM - 3:00 PM",
            location: "Research Center",
            description: "Showcase of student and faculty research projects across all engineering disciplines."
        }
    ]
};

// Common Utility Functions
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

function setActiveNav() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('nav a');
    
    navLinks.forEach(link => {
        const linkHref = link.getAttribute('href');
        if (linkHref === currentPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// Mobile Menu Toggle
function initializeMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const closeMenuBtn = document.getElementById('closeMenuBtn');
    const mainNav = document.getElementById('mainNav');
    const overlay = document.getElementById('overlay');

    function toggleMenu() {
        mainNav.classList.toggle('active');
        overlay.classList.toggle('active');
    }

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', toggleMenu);
    }
    if (closeMenuBtn) {
        closeMenuBtn.addEventListener('click', toggleMenu);
    }
    if (overlay) {
        overlay.addEventListener('click', toggleMenu);
    }
}

// Form Validation
function initializeFormValidation() {
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            let isValid = true;
            
            // Name validation
            const name = document.getElementById('name');
            const nameError = document.getElementById('nameError');
            if (name.value.trim() === '') {
                name.classList.add('error-input');
                nameError.style.display = 'block';
                isValid = false;
            } else {
                name.classList.remove('error-input');
                nameError.style.display = 'none';
            }
            
            // Email validation
            const email = document.getElementById('email');
            const emailError = document.getElementById('emailError');
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email.value.trim())) {
                email.classList.add('error-input');
                emailError.style.display = 'block';
                isValid = false;
            } else {
                email.classList.remove('error-input');
                emailError.style.display = 'none';
            }
            
            // Subject validation
            const subject = document.getElementById('subject');
            const subjectError = document.getElementById('subjectError');
            if (subject.value.trim() === '') {
                subject.classList.add('error-input');
                subjectError.style.display = 'block';
                isValid = false;
            } else {
                subject.classList.remove('error-input');
                subjectError.style.display = 'none';
            }
            
            // Message validation
            const message = document.getElementById('message');
            const messageError = document.getElementById('messageError');
            if (message.value.trim() === '') {
                message.classList.add('error-input');
                messageError.style.display = 'block';
                isValid = false;
            } else {
                message.classList.remove('error-input');
                messageError.style.display = 'none';
            }
            
            if (isValid) {
                alert('Thank you for your message! We will get back to you soon.');
                contactForm.reset();
            }
        });
    }
}

// Research Page Functionality
function initializeResearchPage() {
    const researchGrid = document.getElementById('researchGrid');
    const filterTabs = document.getElementById('filterTabs');
    
    if (researchGrid && filterTabs) {
        // Render all research items initially
        renderResearchItems(researchData);
        
        // Add event listeners to filter tabs
        const tabs = filterTabs.querySelectorAll('.filter-tab');
        tabs.forEach(tab => {
            tab.addEventListener('click', function() {
                // Update active tab
                tabs.forEach(t => t.classList.remove('active'));
                this.classList.add('active');
                
                // Filter research items
                const filter = this.getAttribute('data-filter');
                const filteredData = filter === 'all' 
                    ? researchData 
                    : researchData.filter(item => item.category === filter);
                
                renderResearchItems(filteredData);
            });
        });
    }
}

function renderResearchItems(items) {
    const researchGrid = document.getElementById('researchGrid');
    if (!researchGrid) return;
    
    researchGrid.innerHTML = '';
    
    if (items.length === 0) {
        researchGrid.innerHTML = '<p class="no-results">No research projects found for this category.</p>';
        return;
    }
    
    items.forEach(item => {
        const researchCard = document.createElement('div');
        researchCard.className = 'research-card';
        researchCard.innerHTML = `
            <img src="${item.image}" alt="${item.title}">
            <div class="research-content">
                <h3>${item.title}</h3>
                <p>${item.description}</p>
                <div class="research-tags">
                    ${item.tags.map(tag => `<span class="research-tag">${tag}</span>`).join('')}
                </div>
                <a href="#" class="btn">Learn More</a>
            </div>
        `;
        researchGrid.appendChild(researchCard);
    });
}

// News & Events Page Functionality
let currentPage = 1;
const itemsPerPage = 4;

function initializeNewsPage() {
    const newsGrid = document.getElementById('newsGrid');
    const newsPagination = document.getElementById('newsPagination');
    
    if (newsGrid && newsPagination) {
        renderNewsItems();
        renderPagination();
    }
}

function initializeEventsPage() {
    const eventsTabs = document.getElementById('eventsTabs');
    const eventsList = document.getElementById('eventsList');
    
    if (eventsTabs && eventsList) {
        // Render upcoming events by default
        renderEvents('upcoming');
        
        // Add event listeners to event tabs
        const tabs = eventsTabs.querySelectorAll('.events-tab');
        tabs.forEach(tab => {
            tab.addEventListener('click', function() {
                // Update active tab
                tabs.forEach(t => t.classList.remove('active'));
                this.classList.add('active');
                
                // Render events for selected tab
                const tabType = this.getAttribute('data-tab');
                renderEvents(tabType);
            });
        });
    }
}

function renderNewsItems() {
    const newsGrid = document.getElementById('newsGrid');
    if (!newsGrid) return;
    
    newsGrid.innerHTML = '';
    
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedNews = newsData.slice(startIndex, endIndex);
    
    if (paginatedNews.length === 0) {
        newsGrid.innerHTML = '<p class="no-results">No news articles found.</p>';
        return;
    }
    
    paginatedNews.forEach(item => {
        const newsCard = document.createElement('div');
        newsCard.className = 'news-card';
        newsCard.innerHTML = `
            <img src="${item.image}" alt="${item.title}">
            <div class="news-content">
                <div class="news-date">${formatDate(item.date)}</div>
                <h3>${item.title}</h3>
                <p>${item.excerpt}</p>
                <a href="#" class="btn">Read More</a>
            </div>
        `;
        newsGrid.appendChild(newsCard);
    });
}

function renderPagination() {
    const newsPagination = document.getElementById('newsPagination');
    if (!newsPagination) return;
    
    const totalPages = Math.ceil(newsData.length / itemsPerPage);
    newsPagination.innerHTML = '';
    
    // Previous button
    if (currentPage > 1) {
        const prevBtn = document.createElement('div');
        prevBtn.className = 'page-btn';
        prevBtn.innerHTML = '<i class="fas fa-chevron-left"></i>';
        prevBtn.addEventListener('click', function() {
            currentPage--;
            renderNewsItems();
            renderPagination();
        });
        newsPagination.appendChild(prevBtn);
    }
    
    // Page numbers
    for (let i = 1; i <= totalPages; i++) {
        const pageBtn = document.createElement('div');
        pageBtn.className = `page-btn ${i === currentPage ? 'active' : ''}`;
        pageBtn.textContent = i;
        pageBtn.addEventListener('click', function() {
            currentPage = i;
            renderNewsItems();
            renderPagination();
        });
        newsPagination.appendChild(pageBtn);
    }
    
    // Next button
    if (currentPage < totalPages) {
        const nextBtn = document.createElement('div');
        nextBtn.className = 'page-btn';
        nextBtn.innerHTML = '<i class="fas fa-chevron-right"></i>';
        nextBtn.addEventListener('click', function() {
            currentPage++;
            renderNewsItems();
            renderPagination();
        });
        newsPagination.appendChild(nextBtn);
    }
}

function renderEvents(type) {
    const eventsList = document.getElementById('eventsList');
    if (!eventsList) return;
    
    eventsList.innerHTML = '';
    const events = eventsData[type];
    
    if (events.length === 0) {
        eventsList.innerHTML = '<p class="no-results">No events found.</p>';
        return;
    }
    
    events.forEach(event => {
        const eventDate = new Date(event.date);
        const eventItem = document.createElement('div');
        eventItem.className = 'event-item';
        eventItem.innerHTML = `
            <div class="event-date">
                <div class="day">${eventDate.getDate()}</div>
                <div class="month">${eventDate.toLocaleString('default', { month: 'short' })}</div>
            </div>
            <div class="event-details">
                <h3>${event.title}</h3>
                <p>${event.description}</p>
                <div class="event-meta">
                    <span><i class="fas fa-clock"></i> ${event.time}</span>
                    <span><i class="fas fa-map-marker-alt"></i> ${event.location}</span>
                </div>
            </div>
        `;
        eventsList.appendChild(eventItem);
    });
}

// Main Initialization
document.addEventListener('DOMContentLoaded', function() {
    // Common functionality for all pages
    setActiveNav();
    initializeMobileMenu();
    initializeFormValidation();
    
    // Page-specific functionality
    if (document.getElementById('researchGrid')) {
        initializeResearchPage();
    }
    
    if (document.getElementById('newsGrid')) {
        initializeNewsPage();
    }
    
    if (document.getElementById('eventsList')) {
        initializeEventsPage();
    }
});