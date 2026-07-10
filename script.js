// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Mobile menu toggle (if needed)
const navMenu = document.querySelector('.nav-menu');
const navbar = document.querySelector('.navbar');
const hamburger = document.getElementById('hamburger');

// Hamburger menu toggle
if (hamburger) {
    hamburger.addEventListener('click', function() {
        const navMenuEl = document.getElementById('nav-menu');
        navMenuEl.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Close menu when link is clicked
    document.querySelectorAll('#nav-menu a').forEach(link => {
        link.addEventListener('click', function() {
            document.getElementById('nav-menu').classList.remove('active');
            hamburger.classList.remove('active');
        });
    });
}

// Close mobile menu when clicking outside
document.addEventListener('click', function(event) {
    const navMenuEl = document.getElementById('nav-menu');
    if (navMenuEl && hamburger && !navMenuEl.contains(event.target) && !hamburger.contains(event.target)) {
        navMenuEl.classList.remove('active');
        hamburger.classList.remove('active');
    }
});

// Add active class to current navigation item
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (scrollY >= sectionTop - 100) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Book Service Button Click
document.querySelectorAll('.btn-primary, .btn-secondary').forEach(button => {
    button.addEventListener('click', function(e) {
        if (this.textContent.includes('BOOK')) {
            openBookingModal();
        }
    });
});

// Booking Modal
function openBookingModal() {
    const modalHTML = `
        <div id="bookingModal" class="modal">
            <div class="modal-content">
                <span class="close" onclick="closeBookingModal()">&times;</span>
                <h2>Book Service</h2>
                <form id="bookingForm">
                    <input type="text" placeholder="Your Name" required>
                    <input type="email" placeholder="Email Address" required>
                    <input type="tel" placeholder="Phone Number" required>
                    <select required>
                        <option value="">Select Service Type</option>
                        <option value="tv">TV Repair</option>
                        <option value="fridge">Fridge Repair</option>
                        <option value="washing">Washing Machine Repair</option>
                        <option value="ac">AC Service</option>
                        <option value="microwave">Microwave Repair</option>
                    </select>
                    <input type="date" required>
                    <textarea placeholder="Additional Details" rows="4"></textarea>
                    <button type="submit" class="btn btn-primary">Submit Booking</button>
                </form>
            </div>
        </div>
    `;

    // Check if modal already exists
    if (!document.getElementById('bookingModal')) {
        document.body.insertAdjacentHTML('beforeend', modalHTML);
        addModalStyles();
    } else {
        document.getElementById('bookingModal').style.display = 'block';
    }

    // Handle form submission
    const form = document.getElementById('bookingForm');
    if (form && !form.hasAttribute('data-listener')) {
        form.setAttribute('data-listener', 'true');
        form.addEventListener('submit', handleBookingSubmit);
    }
}

function closeBookingModal() {
    const modal = document.getElementById('bookingModal');
    if (modal) {
        modal.style.display = 'none';
    }
}

function handleBookingSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const bookingData = {
        name: e.target.querySelector('input[type="text"]').value,
        email: e.target.querySelector('input[type="email"]').value,
        phone: e.target.querySelector('input[type="tel"]').value,
        service: e.target.querySelector('select').value,
        date: e.target.querySelector('input[type="date"]').value,
        details: e.target.querySelector('textarea').value
    };

    // Show success message
    alert('Thank you for your booking! We will contact you soon at ' + bookingData.phone);
    
    // Reset form
    e.target.reset();
    closeBookingModal();
    
    // In a real application, you would send this data to a server
    console.log('Booking Data:', bookingData);
}

function addModalStyles() {
    const style = document.createElement('style');
    style.innerHTML = `
        .modal {
            display: block;
            position: fixed;
            z-index: 2000;
            left: 0;
            top: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(0, 0, 0, 0.5);
            animation: fadeIn 0.3s ease-in;
        }

        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }

        .modal-content {
            background-color: white;
            margin: 5% auto;
            padding: 30px;
            border-radius: 10px;
            width: 90%;
            max-width: 500px;
            box-shadow: 0 5px 30px rgba(0, 0, 0, 0.3);
            animation: slideDown 0.3s ease-out;
        }

        @keyframes slideDown {
            from {
                transform: translateY(-50px);
                opacity: 0;
            }
            to {
                transform: translateY(0);
                opacity: 1;
            }
        }

        .modal-content h2 {
            margin-top: 0;
            color: #0F1828;
            margin-bottom: 20px;
        }

        .close {
            color: #aaa;
            float: right;
            font-size: 28px;
            font-weight: bold;
            cursor: pointer;
        }

        .close:hover,
        .close:focus {
            color: #E74C3C;
        }

        #bookingForm input,
        #bookingForm select,
        #bookingForm textarea {
            width: 100%;
            padding: 12px;
            margin: 10px 0;
            border: 1px solid #ddd;
            border-radius: 5px;
            font-family: inherit;
            font-size: 14px;
        }

        #bookingForm input:focus,
        #bookingForm select:focus,
        #bookingForm textarea:focus {
            outline: none;
            border-color: #E74C3C;
            box-shadow: 0 0 5px rgba(231, 76, 60, 0.3);
        }

        #bookingForm button {
            width: 100%;
            margin-top: 10px;
        }
    `;
    document.head.appendChild(style);
}

// Click outside modal to close
window.addEventListener('click', function(event) {
    const modal = document.getElementById('bookingModal');
    if (modal && event.target === modal) {
        closeBookingModal();
    }
});

// Navbar scroll effect
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
});

// Service card animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.service-card, .testimonial-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(card);
});

// Add active state to nav links on click
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function() {
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        this.classList.add('active');
    });
});

// Add styling for active nav link
const style = document.createElement('style');
style.innerHTML = `
    .nav-link.active {
        color: #E74C3C;
        border-bottom: 2px solid #E74C3C;
        padding-bottom: 2px;
    }
`;
document.head.appendChild(style);

// Make phone number clickable on mobile
if (/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {
    document.querySelectorAll('.call-btn span').forEach(el => {
        const phone = el.textContent.trim();
        if (phone.includes('+91')) {
            el.style.cursor = 'pointer';
            el.addEventListener('click', function() {
                window.location.href = 'tel:' + phone.replace(/\s+/g, '');
            });
        }
    });
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    console.log('Sri Service Care Website Loaded');
});
