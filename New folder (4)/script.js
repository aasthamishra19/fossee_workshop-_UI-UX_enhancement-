// Workshop data - in a real application, this would come from a backend API
const workshops = [
    {
        id: 1,
        title: "Introduction to Python Programming",
        description: "Learn the fundamentals of Python programming language. Perfect for beginners who want to start their coding journey.",
        date: "2025-02-15",
        time: "10:00 AM - 2:00 PM",
        duration: "4 hours",
        capacity: 25,
        enrolled: 18,
        instructor: "Dr. Sarah Johnson",
        level: "beginner",
        category: "programming",
        icon: "fab fa-python",
        status: "open"
    },
    {
        id: 2,
        title: "Web Development with React",
        description: "Build modern, responsive web applications using React.js. Learn component-based architecture and state management.",
        date: "2025-02-20",
        time: "2:00 PM - 6:00 PM",
        duration: "4 hours",
        capacity: 20,
        enrolled: 15,
        instructor: "Prof. Michael Chen",
        level: "intermediate",
        category: "web-development",
        icon: "fab fa-react",
        status: "open"
    },
    {
        id: 3,
        title: "Data Science Fundamentals",
        description: "Explore data analysis, visualization, and machine learning basics using Python libraries like Pandas and Matplotlib.",
        date: "2025-02-25",
        time: "9:00 AM - 5:00 PM",
        duration: "8 hours",
        capacity: 30,
        enrolled: 30,
        instructor: "Dr. Emily Rodriguez",
        level: "intermediate",
        category: "data-science",
        icon: "fas fa-chart-bar",
        status: "full"
    },
    {
        id: 4,
        title: "Open Source Contribution Workshop",
        description: "Learn how to contribute to open source projects. Understand Git workflows, issue tracking, and community guidelines.",
        date: "2025-03-01",
        time: "1:00 PM - 4:00 PM",
        duration: "3 hours",
        capacity: 35,
        enrolled: 22,
        instructor: "Alex Thompson",
        level: "beginner",
        category: "open-source",
        icon: "fab fa-github",
        status: "open"
    },
    {
        id: 5,
        title: "Machine Learning Basics",
        description: "Introduction to machine learning algorithms and their applications. Hands-on experience with scikit-learn.",
        date: "2025-03-05",
        time: "10:00 AM - 4:00 PM",
        duration: "6 hours",
        capacity: 25,
        enrolled: 20,
        instructor: "Dr. James Wilson",
        level: "advanced",
        category: "machine-learning",
        icon: "fas fa-brain",
        status: "open"
    },
    {
        id: 6,
        title: "DevOps and CI/CD",
        description: "Learn modern DevOps practices, Docker containers, and continuous integration/deployment pipelines.",
        date: "2025-03-10",
        time: "2:00 PM - 6:00 PM",
        duration: "4 hours",
        capacity: 20,
        enrolled: 12,
        instructor: "Maria Garcia",
        level: "intermediate",
        category: "devops",
        icon: "fas fa-infinity",
        status: "open"
    }
];

// DOM elements
const workshopsContainer = document.getElementById('workshops-container');
const bookingModal = document.getElementById('bookingModal');
const bookingForm = document.getElementById('bookingForm');
const contactForm = document.getElementById('contactForm');
const successToast = document.getElementById('successToast');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    loadWorkshops();
    setupEventListeners();
    setupSmoothScrolling();
    setupAnimations();
}

function loadWorkshops() {
    workshopsContainer.innerHTML = '';
    
    workshops.forEach((workshop, index) => {
        const workshopCard = createWorkshopCard(workshop, index);
        workshopsContainer.appendChild(workshopCard);
    });
}

function createWorkshopCard(workshop, index) {
    const card = document.createElement('div');
    card.className = 'col-lg-4 col-md-6 col-12';
    
    const availability = workshop.capacity - workshop.enrolled;
    const statusClass = workshop.status === 'full' ? 'badge-danger' : 
                       availability <= 5 ? 'badge-warning' : 'badge-success';
    const statusText = workshop.status === 'full' ? 'Full' : 
                      availability <= 5 ? 'Limited' : 'Available';
    
    card.innerHTML = `
        <div class="card workshop-card fade-in" style="animation-delay: ${index * 0.1}s">
            <div class="card-img-top">
                <i class="${workshop.icon}"></i>
            </div>
            <div class="card-body">
                <div class="d-flex justify-content-between align-items-start mb-2">
                    <h5 class="card-title">${workshop.title}</h5>
                    <span class="badge ${statusClass}">${statusText}</span>
                </div>
                
                <div class="workshop-meta">
                    <span><i class="fas fa-calendar"></i> ${formatDate(workshop.date)}</span>
                    <span><i class="fas fa-clock"></i> ${workshop.time}</span>
                </div>
                
                <div class="workshop-meta">
                    <span><i class="fas fa-user"></i> ${workshop.instructor}</span>
                    <span><i class="fas fa-signal"></i> ${workshop.level}</span>
                </div>
                
                <div class="workshop-meta">
                    <span><i class="fas fa-users"></i> ${workshop.enrolled}/${workshop.capacity}</span>
                    <span><i class="fas fa-hourglass-half"></i> ${workshop.duration}</span>
                </div>
                
                <p class="workshop-description">${workshop.description}</p>
                
                <div class="workshop-actions">
                    ${workshop.status === 'open' ? 
                        `<button class="btn btn-primary btn-sm" onclick="openBookingModal(${workshop.id})">
                            <i class="fas fa-calendar-plus me-2"></i>Book Now
                        </button>` : 
                        `<button class="btn btn-secondary btn-sm" disabled>
                            <i class="fas fa-calendar-times me-2"></i>Full
                        </button>`
                    }
                    <button class="btn btn-outline-primary btn-sm" onclick="showWorkshopDetails(${workshop.id})">
                        <i class="fas fa-info-circle me-2"></i>Details
                    </button>
                </div>
            </div>
        </div>
    `;
    
    return card;
}

function formatDate(dateString) {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

function openBookingModal(workshopId) {
    const workshop = workshops.find(w => w.id === workshopId);
    if (!workshop) return;
    
    // Populate modal with workshop details
    document.getElementById('modal-workshop-title').textContent = workshop.title;
    document.getElementById('modal-workshop-date').textContent = formatDate(workshop.date);
    document.getElementById('modal-workshop-time').textContent = workshop.time;
    
    // Show modal
    const modal = new bootstrap.Modal(bookingModal);
    modal.show();
}

function showWorkshopDetails(workshopId) {
    const workshop = workshops.find(w => w.id === workshopId);
    if (!workshop) return;
    
    // Create and show a detailed modal
    const detailModal = document.createElement('div');
    detailModal.className = 'modal fade';
    detailModal.innerHTML = `
        <div class="modal-dialog modal-lg">
            <div class="modal-content">
                <div class="modal-header bg-primary text-white">
                    <h5 class="modal-title">
                        <i class="${workshop.icon} me-2"></i>${workshop.title}
                    </h5>
                    <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                </div>
                <div class="modal-body">
                    <div class="row">
                        <div class="col-md-6">
                            <h6 class="text-primary">Workshop Details</h6>
                            <ul class="list-unstyled">
                                <li><strong>Date:</strong> ${formatDate(workshop.date)}</li>
                                <li><strong>Time:</strong> ${workshop.time}</li>
                                <li><strong>Duration:</strong> ${workshop.duration}</li>
                                <li><strong>Instructor:</strong> ${workshop.instructor}</li>
                                <li><strong>Level:</strong> ${workshop.level}</li>
                                <li><strong>Capacity:</strong> ${workshop.enrolled}/${workshop.capacity}</li>
                            </ul>
                        </div>
                        <div class="col-md-6">
                            <h6 class="text-primary">Description</h6>
                            <p>${workshop.description}</p>
                            
                            <h6 class="text-primary">What You'll Learn</h6>
                            <ul>
                                <li>Fundamental concepts and principles</li>
                                <li>Hands-on practical exercises</li>
                                <li>Real-world applications</li>
                                <li>Best practices and tips</li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                    ${workshop.status === 'open' ? 
                        `<button class="btn btn-primary" onclick="openBookingModal(${workshop.id})">
                            <i class="fas fa-calendar-plus me-2"></i>Book This Workshop
                        </button>` : 
                        `<button class="btn btn-secondary" disabled>Workshop Full</button>`
                    }
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(detailModal);
    const modal = new bootstrap.Modal(detailModal);
    modal.show();
    
    // Clean up modal after it's hidden
    detailModal.addEventListener('hidden.bs.modal', function() {
        document.body.removeChild(detailModal);
    });
}

function setupEventListeners() {
    // Booking form submission
    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        handleBookingSubmission();
    });
    
    // Contact form submission
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        handleContactSubmission();
    });
    
    // Search and filter functionality
    setupSearchAndFilter();
}

function handleBookingSubmission() {
    const formData = new FormData(bookingForm);
    const bookingData = {
        firstName: document.getElementById('firstName').value,
        lastName: document.getElementById('lastName').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        institution: document.getElementById('institution').value,
        experience: document.getElementById('experience').value,
        motivation: document.getElementById('motivation').value,
        timestamp: new Date().toISOString()
    };
    
    // In a real application, this would be sent to a backend API
    console.log('Booking submitted:', bookingData);
    
    // Show success message
    showSuccessToast('Workshop booked successfully! Check your email for confirmation.');
    
    // Reset form and close modal
    bookingForm.reset();
    const modal = bootstrap.Modal.getInstance(bookingModal);
    modal.hide();
    
    // Simulate API call delay
    setTimeout(() => {
        // Update workshop enrollment count
        // This would typically be handled by the backend
        console.log('Workshop enrollment updated');
    }, 1000);
}

function handleContactSubmission() {
    const contactData = {
        name: document.getElementById('contactName').value,
        email: document.getElementById('contactEmail').value,
        subject: document.getElementById('contactSubject').value,
        message: document.getElementById('contactMessage').value,
        timestamp: new Date().toISOString()
    };
    
    // In a real application, this would be sent to a backend API
    console.log('Contact form submitted:', contactData);
    
    // Show success message
    showSuccessToast('Message sent successfully! We\'ll get back to you soon.');
    
    // Reset form
    contactForm.reset();
}

function showSuccessToast(message) {
    const toast = new bootstrap.Toast(successToast);
    successToast.querySelector('.toast-body').textContent = message;
    toast.show();
}

function setupSearchAndFilter() {
    // Add search input to the workshops section
    const searchContainer = document.createElement('div');
    searchContainer.className = 'row mb-4';
    searchContainer.innerHTML = `
        <div class="col-md-6">
            <div class="input-group">
                <span class="input-group-text"><i class="fas fa-search"></i></span>
                <input type="text" class="form-control" id="searchInput" placeholder="Search workshops...">
            </div>
        </div>
        <div class="col-md-6">
            <select class="form-select" id="filterSelect">
                <option value="">All Categories</option>
                <option value="programming">Programming</option>
                <option value="web-development">Web Development</option>
                <option value="data-science">Data Science</option>
                <option value="open-source">Open Source</option>
                <option value="machine-learning">Machine Learning</option>
                <option value="devops">DevOps</option>
            </select>
        </div>
    `;
    
    // Insert search container before workshops
    const workshopsSection = document.getElementById('workshops');
    workshopsSection.insertBefore(searchContainer, workshopsSection.firstChild);
    
    // Add event listeners
    document.getElementById('searchInput').addEventListener('input', filterWorkshops);
    document.getElementById('filterSelect').addEventListener('change', filterWorkshops);
}

function filterWorkshops() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const filterCategory = document.getElementById('filterSelect').value;
    
    const filteredWorkshops = workshops.filter(workshop => {
        const matchesSearch = workshop.title.toLowerCase().includes(searchTerm) ||
                             workshop.description.toLowerCase().includes(searchTerm) ||
                             workshop.instructor.toLowerCase().includes(searchTerm);
        
        const matchesCategory = !filterCategory || workshop.category === filterCategory;
        
        return matchesSearch && matchesCategory;
    });
    
    // Re-render workshops with filtered results
    workshopsContainer.innerHTML = '';
    filteredWorkshops.forEach((workshop, index) => {
        const workshopCard = createWorkshopCard(workshop, index);
        workshopsContainer.appendChild(workshopCard);
    });
}

function setupSmoothScrolling() {
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

function setupAnimations() {
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);
    
    // Observe all cards and sections
    document.querySelectorAll('.card, section').forEach(el => {
        observer.observe(el);
    });
}

// Utility functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Debounced search for better performance
const debouncedSearch = debounce(filterWorkshops, 300);

// Update search input event listener to use debounced search
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', debouncedSearch);
    }
});

// Export functions for global access (useful for debugging)
window.workshopApp = {
    workshops,
    openBookingModal,
    showWorkshopDetails,
    filterWorkshops
};
