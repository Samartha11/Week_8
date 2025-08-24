// Main JavaScript functionality for Mero Hostel website

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initializeSearch();
    initializeImageGallery();
    initializeRegistrationForm();
    initializeNavigation();
    initializeNewsletterForm();
    initializeHostelCards();
});

// Search functionality
function initializeSearch() {
    const searchInput = document.querySelector('.search-bar input');
    const searchButton = document.querySelector('.search-bar button');
    
    if (searchButton) {
        searchButton.addEventListener('click', function(e) {
            e.preventDefault();
            performSearch();
        });
    }
    
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                performSearch();
            }
        });
    }
}

function performSearch() {
    const searchInput = document.querySelector('.search-bar input');
    const searchTerm = searchInput.value.trim();
    
    if (searchTerm) {
        // Simulate search functionality - in a real app, this would make an API call
        console.log('Searching for:', searchTerm);
        
        // For demo purposes, redirect to hostels page
        if (window.location.pathname !== '/hostels.html') {
            window.location.href = 'hostels.html';
        } else {
            // Update the search results section if on hostels page
            updateSearchResults(searchTerm);
        }
    }
}

function updateSearchResults(searchTerm) {
    const resultsTitle = document.querySelector('.search-results h2');
    if (resultsTitle) {
        resultsTitle.textContent = `Hostel Near ${searchTerm}`;
    }
    
    const resultsSubtitle = document.querySelector('.search-subtitle');
    if (resultsSubtitle) {
        resultsSubtitle.textContent = `Discover the best suited hostel near ${searchTerm} for you`;
    }
}

// Image gallery functionality
function initializeImageGallery() {
    const galleryImages = document.querySelectorAll('.gallery-grid img');
    
    galleryImages.forEach(img => {
        img.addEventListener('click', function() {
            openImageModal(this.src, this.alt);
        });
    });
}

function openImageModal(src, alt) {
    // Create modal overlay
    const modal = document.createElement('div');
    modal.className = 'image-modal';
    modal.innerHTML = `
        <div class="modal-overlay">
            <div class="modal-content">
                <button class="modal-close">&times;</button>
                <img src="${src}" alt="${alt}">
                <p>${alt}</p>
            </div>
        </div>
    `;
    
    // Add modal styles
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1000;
    `;
    
    const modalContent = modal.querySelector('.modal-content');
    modalContent.style.cssText = `
        position: relative;
        max-width: 90%;
        max-height: 90%;
        text-align: center;
    `;
    
    const modalImage = modal.querySelector('img');
    modalImage.style.cssText = `
        max-width: 100%;
        max-height: 80vh;
        object-fit: contain;
    `;
    
    const closeButton = modal.querySelector('.modal-close');
    closeButton.style.cssText = `
        position: absolute;
        top: -40px;
        right: 0;
        background: none;
        border: none;
        color: white;
        font-size: 32px;
        cursor: pointer;
        z-index: 1001;
    `;
    
    const modalText = modal.querySelector('p');
    modalText.style.cssText = `
        color: white;
        margin-top: 15px;
        font-size: 18px;
    `;
    
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
    
    // Close modal functionality
    closeButton.addEventListener('click', closeModal);
    modal.addEventListener('click', function(e) {
        if (e.target === modal || e.target === modal.querySelector('.modal-overlay')) {
            closeModal();
        }
    });
    
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeModal();
        }
    });
    
    function closeModal() {
        document.body.removeChild(modal);
        document.body.style.overflow = 'auto';
    }
}

// Registration form functionality
function initializeRegistrationForm() {
    const registrationForm = document.getElementById('registrationForm');
    const photoInput = document.getElementById('digitalPhoto');
    const photoPlaceholder = document.getElementById('photoPlaceholder');
    
    if (registrationForm) {
        registrationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleFormSubmission();
        });
    }
    
    if (photoInput) {
        photoInput.addEventListener('change', function(e) {
            handlePhotoUpload(e.target.files[0]);
        });
    }
    
    // Cancel button functionality
    const cancelButton = document.querySelector('.btn-cancel');
    if (cancelButton) {
        cancelButton.addEventListener('click', function() {
            if (confirm('Are you sure you want to cancel? All entered data will be lost.')) {
                window.history.back();
            }
        });
    }
}

function handlePhotoUpload(file) {
    if (file && file.type.startsWith('image/')) {
        const reader = new FileReader();
        const photoPlaceholder = document.getElementById('photoPlaceholder');
        
        reader.onload = function(e) {
            photoPlaceholder.innerHTML = `
                <img src="${e.target.result}" alt="Uploaded photo" style="width: 100%; height: 100%; object-fit: cover; border-radius: 8px;">
            `;
        };
        
        reader.readAsDataURL(file);
    } else {
        alert('Please select a valid image file.');
    }
}

function handleFormSubmission() {
    // Get form data
    const formData = new FormData(document.getElementById('registrationForm'));
    const data = {};
    
    for (let [key, value] of formData.entries()) {
        data[key] = value;
    }
    
    // Basic validation
    const requiredFields = ['firstName', 'lastName', 'permanentAddress', 'temporaryAddress', 'country', 'city', 'zipCode', 'phoneNumber'];
    const missingFields = requiredFields.filter(field => !data[field] || data[field].trim() === '');
    
    if (missingFields.length > 0) {
        alert('Please fill in all required fields: ' + missingFields.join(', '));
        return;
    }
    
    // Validate phone number
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    if (!phoneRegex.test(data.phoneNumber.replace(/\s/g, ''))) {
        alert('Please enter a valid phone number.');
        return;
    }
    
    // Show success message
    alert('Registration submitted successfully! We will contact you soon.');
    console.log('Form data:', data);
    
    // In a real application, you would send this data to a server
    // For demo purposes, we'll just reset the form
    document.getElementById('registrationForm').reset();
    document.getElementById('photoPlaceholder').innerHTML = `
        <span class="upload-icon">📷</span>
        <p>Upload your photo</p>
    `;
}

// Navigation functionality
function initializeNavigation() {
    // Smooth scrolling for anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
    
    // Mobile menu toggle (if needed in the future)
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            const nav = document.querySelector('.nav');
            nav.classList.toggle('mobile-open');
        });
    }
}

// Newsletter form functionality
function initializeNewsletterForm() {
    const newsletterForm = document.querySelector('.newsletter-form');
    
    if (newsletterForm) {
        const submitButton = newsletterForm.querySelector('button');
        const emailInput = newsletterForm.querySelector('input[type="email"]');
        
        if (submitButton) {
            submitButton.addEventListener('click', function(e) {
                e.preventDefault();
                handleNewsletterSubmission(emailInput.value);
            });
        }
        
        if (emailInput) {
            emailInput.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    handleNewsletterSubmission(this.value);
                }
            });
        }
    }
}

function handleNewsletterSubmission(email) {
    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!email || email.trim() === '') {
        alert('Please enter your email address.');
        return;
    }
    
    if (!emailRegex.test(email)) {
        alert('Please enter a valid email address.');
        return;
    }
    
    // Show success message
    alert('Thank you for subscribing to our newsletter!');
    
    // Clear the input
    const emailInput = document.querySelector('.newsletter-form input[type="email"]');
    if (emailInput) {
        emailInput.value = '';
    }
    
    console.log('Newsletter subscription:', email);
}

// Hostel cards interaction
function initializeHostelCards() {
    const hostelCards = document.querySelectorAll('.hostel-card');
    
    hostelCards.forEach(card => {
        // Add click event to navigate to hostel detail
        card.addEventListener('click', function() {
            // Check if this is not a featured card (they don't have links)
            if (!this.classList.contains('featured')) {
                // In a real application, you would pass the hostel ID
                window.location.href = 'hostel-detail.html';
            }
        });
        
        // Add keyboard navigation
        card.setAttribute('tabindex', '0');
        card.addEventListener('keypress', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                this.click();
            }
        });
    });
    
    // Wishlist functionality (heart button)
    const wishlistButtons = document.querySelectorAll('.btn-secondary');
    wishlistButtons.forEach(button => {
        if (button.textContent.includes('♡')) {
            button.addEventListener('click', function(e) {
                e.stopPropagation(); // Prevent card click
                e.preventDefault();
                
                // Toggle wishlist state
                if (this.textContent.includes('♡')) {
                    this.textContent = '♥';
                    this.style.color = '#ff4757';
                    showToast('Added to wishlist!');
                } else {
                    this.textContent = '♡';
                    this.style.color = '#666';
                    showToast('Removed from wishlist!');
                }
            });
        }
    });
}

// Utility functions
function showToast(message) {
    // Create toast notification
    const toast = document.createElement('div');
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background-color: #333;
        color: white;
        padding: 12px 20px;
        border-radius: 4px;
        z-index: 1000;
        animation: slideInUp 0.3s ease-out;
    `;
    
    // Add animation styles
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInUp {
            from { transform: translateY(100%); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(toast);
    
    // Remove toast after 3 seconds
    setTimeout(() => {
        if (document.body.contains(toast)) {
            document.body.removeChild(toast);
        }
    }, 3000);
}

// Room type selection functionality for hostel detail page
document.addEventListener('change', function(e) {
    if (e.target.classList.contains('room-type')) {
        const selectedRoom = e.target.value;
        if (selectedRoom !== 'Select the Room Type') {
            console.log('Selected room type:', selectedRoom);
            // In a real application, you would update the price based on room type
            updatePriceForRoomType(selectedRoom);
        }
    }
});

function updatePriceForRoomType(roomType) {
    const priceElement = document.querySelector('.price');
    if (priceElement) {
        let newPrice = 'Rs 12,499'; // Default price
        
        switch (roomType) {
            case 'Single Room':
                newPrice = 'Rs 15,999';
                break;
            case 'Double Room':
                newPrice = 'Rs 12,499';
                break;
            case 'Dormitory':
                newPrice = 'Rs 8,999';
                break;
        }
        
        priceElement.textContent = newPrice;
    }
}

// Promotional buttons functionality
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('promo-btn')) {
        const promoText = e.target.parentElement.querySelector('h3').textContent;
        
        if (promoText.includes('Kirtipur')) {
            // Redirect to search results for Kirtipur
            window.location.href = 'hostels.html?location=kirtipur';
        } else if (promoText.includes('Students')) {
            // Filter for student hostels
            window.location.href = 'hostels.html?category=students';
        } else {
            // General explore
            window.location.href = 'hostels.html';
        }
    }
});

// Scroll animations (optional enhancement)
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements that should animate on scroll
    const animateElements = document.querySelectorAll('.hostel-card, .section-title, .facility');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Initialize scroll animations if the browser supports IntersectionObserver
if ('IntersectionObserver' in window) {
    initializeScrollAnimations();
}
