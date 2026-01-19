// Booking System JavaScript
const servicesData = [
    {
        id: 1,
        name: "Dreadlock Installation",
        description: "Professional dreadlock creation from natural hair",
        price: 250.00,
        duration: 240,
        icon: "fas fa-seedling",
        category: "installation"
    },
    {
        id: 2,
        name: "Maintenance & Retwist",
        description: "Regular maintenance and retwisting session",
        price: 120.00,
        duration: 120,
        icon: "fas fa-hands",
        category: "maintenance"
    },
    {
        id: 3,
        name: "Repair & Restoration",
        description: "Fix damaged or thinning dreadlocks",
        price: 180.00,
        duration: 180,
        icon: "fas fa-tools",
        category: "repair"
    },
    {
        id: 4,
        name: "Wash & Style",
        description: "Deep cleansing and creative styling",
        price: 90.00,
        duration: 90,
        icon: "fas fa-spa",
        category: "styling"
    },
    {
        id: 5,
        name: "Consultation",
        description: "One-on-one consultation session",
        price: 50.00,
        duration: 60,
        icon: "fas fa-comments",
        category: "consultation"
    },
    {
        id: 6,
        name: "Starter Locs Package",
        description: "Complete package for new dreadlocks",
        price: 350.00,
        duration: 300,
        icon: "fas fa-gem",
        category: "package"
    }
];

const artistsData = [
    {
        id: 1,
        name: "Marcus Johnson",
        specialty: "Dreadlock Installation",
        experience: "12 years",
        avatar: "M",
        color: "#8B4513",
        availableDays: ["monday", "tuesday", "wednesday", "thursday", "friday"]
    },
    {
        id: 2,
        name: "Aisha Williams",
        specialty: "Creative Styling",
        experience: "8 years",
        avatar: "A",
        color: "#D2691E",
        availableDays: ["tuesday", "wednesday", "thursday", "friday", "saturday"]
    },
    {
        id: 3,
        name: "Jamal Brown",
        specialty: "Repair & Maintenance",
        experience: "10 years",
        avatar: "J",
        color: "#A0522D",
        availableDays: ["monday", "wednesday", "friday", "saturday"]
    },
    {
        id: 4,
        name: "Sofia Rodriguez",
        specialty: "All Services",
        experience: "6 years",
        avatar: "S",
        color: "#CD853F",
        availableDays: ["monday", "tuesday", "thursday", "friday", "saturday"]
    }
];

// Time slots available
const timeSlots = [
    "09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", 
    "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM"
];

function loadServices() {
    const servicesGrid = document.getElementById('servicesGrid');
    if (!servicesGrid) return;
    
    servicesGrid.innerHTML = '';
    
    servicesData.forEach(service => {
        const serviceCard = document.createElement('div');
        serviceCard.className = 'service-card';
        serviceCard.dataset.id = service.id;
        
        serviceCard.innerHTML = `
            <div class="service-icon">
                <i class="${service.icon}"></i>
            </div>
            <h4>${service.name}</h4>
            <p>${service.description}</p>
            <div class="service-price">$${service.price.toFixed(2)}</div>
            <div class="service-duration">${service.duration} minutes</div>
        `;
        
        serviceCard.addEventListener('click', () => selectService(service.id));
        servicesGrid.appendChild(serviceCard);
    });
}

function selectService(serviceId) {
    // Remove selected class from all services
    document.querySelectorAll('.service-card').forEach(card => {
        card.classList.remove('selected');
    });
    
    // Add selected class to clicked service
    const selectedCard = document.querySelector(`.service-card[data-id="${serviceId}"]`);
    if (selectedCard) {
        selectedCard.classList.add('selected');
    }
    
    // Update booking state
    const service = servicesData.find(s => s.id === serviceId);
    bookingState.service = service;
    
    // Update summary
    updateBookingSummary();
}

function loadArtists() {
    const artistsGrid = document.getElementById('artistsGrid');
    if (!artistsGrid) return;
    
    artistsGrid.innerHTML = '';
    
    artistsData.forEach(artist => {
        const artistCard = document.createElement('div');
        artistCard.className = 'artist-card';
        artistCard.dataset.id = artist.id;
        
        artistCard.innerHTML = `
            <div class="artist-avatar" style="background-color: ${artist.color}; color: white; display: flex; align-items: center; justify-content: center; font-size: 2rem; font-weight: bold;">
                ${artist.avatar}
            </div>
            <h4>${artist.name}</h4>
            <div class="artist-specialty">${artist.specialty}</div>
            <div class="artist-experience">${artist.experience} experience</div>
        `;
        
        artistCard.addEventListener('click', () => selectArtist(artist.id));
        artistsGrid.appendChild(artistCard);
    });
}

function selectArtist(artistId) {
    // Remove selected class from all artists
    document.querySelectorAll('.artist-card').forEach(card => {
        card.classList.remove('selected');
    });
    
    // Add selected class to clicked artist
    const selectedCard = document.querySelector(`.artist-card[data-id="${artistId}"]`);
    if (selectedCard) {
        selectedCard.classList.add('selected');
    }
    
    // Update booking state
    const artist = artistsData.find(a => a.id === artistId);
    bookingState.artist = artist;
    
    // Update summary
    updateBookingSummary();
}

function loadTimeSlots(date) {
    const timeSlotsContainer = document.getElementById('timeSlots');
    if (!timeSlotsContainer) return;
    
    timeSlotsContainer.innerHTML = '';
    
    // Mock booked times (in real app, this comes from backend)
    const bookedTimes = ["10:00 AM", "02:00 PM"];
    
    timeSlots.forEach(time => {
        const timeSlot = document.createElement('div');
        timeSlot.className = 'time-slot';
        timeSlot.textContent = time;
        timeSlot.dataset.time = time;
        
        if (bookedTimes.includes(time)) {
            timeSlot.classList.add('disabled');
            timeSlot.title = 'Already booked';
        } else {
            timeSlot.addEventListener('click', () => selectTime(time));
        }
        
        timeSlotsContainer.appendChild(timeSlot);
    });
}

function selectTime(time) {
    // Remove selected class from all time slots
    document.querySelectorAll('.time-slot').forEach(slot => {
        slot.classList.remove('selected');
    });
    
    // Add selected class to clicked time slot
    const selectedSlot = document.querySelector(`.time-slot[data-time="${time}"]`);
    if (selectedSlot && !selectedSlot.classList.contains('disabled')) {
        selectedSlot.classList.add('selected');
    }
    
    // Update booking state
    bookingState.time = time;
    
    // Update summary
    updateBookingSummary();
}

// Step Navigation Functions
function nextStep(stepNumber) {
    // Validate current step before proceeding
    if (stepNumber === 2 && !bookingState.service) {
        alert('Please select a service before proceeding.');
        return;
    }
    
    if (stepNumber === 3 && !bookingState.artist) {
        alert('Please select an artist before proceeding.');
        return;
    }
    
    if (stepNumber === 4 && (!bookingState.date || !bookingState.time)) {
        alert('Please select a date and time before proceeding.');
        return;
    }
    
    // Hide all steps
    document.querySelectorAll('.booking-step').forEach(step => {
        step.classList.remove('active');
    });
    
    // Show target step
    const targetStep = document.getElementById(`step${stepNumber}`);
    if (targetStep) {
        targetStep.classList.add('active');
        
        // Scroll to top of booking section
        document.getElementById('booking').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

function prevStep(stepNumber) {
    // Hide all steps
    document.querySelectorAll('.booking-step').forEach(step => {
        step.classList.remove('active');
    });
    
    // Show previous step
    const targetStep = document.getElementById(`step${stepNumber}`);
    if (targetStep) {
        targetStep.classList.add('active');
    }
}

// Handle form submission
document.getElementById('bookingForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(this);
    bookingState.customerDetails = Object.fromEntries(formData);
    
    // Validate form
    if (!validateForm()) {
        return;
    }
    
    // In a real app, you would send this data to your backend
    console.log('Booking data:', bookingState);
    
    // Generate confirmation number
    const confirmationNumber = `LD-${new Date().getFullYear()}-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`;
    
    // Update confirmation page
    document.getElementById('confirmationNumber').textContent = confirmationNumber;
    document.getElementById('confirmationDateTime').textContent = 
        `${bookingState.date} at ${bookingState.time}`;
    
    // Move to confirmation step
    nextStep(5);
    
    // Here you would typically:
    // 1. Send data to backend API
    // 2. Handle response
    // 3. Send confirmation email
    // 4. Update calendar availability
});

function validateForm() {
    const name = document.getElementById('fullName').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    
    if (!name || !email || !phone) {
        alert('Please fill in all required fields.');
        return false;
    }
    
    if (!validateEmail(email)) {
        alert('Please enter a valid email address.');
        return false;
    }
    
    if (!validatePhone(phone)) {
        alert('Please enter a valid phone number.');
        return false;
    }
    
    return true;
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePhone(phone) {
    const re = /^[\+]?[1-9][\d]{0,15}$/;
    return re.test(phone.replace(/[-\s()]/g, ''));
}

function newBooking() {
    // Reset booking state
    bookingState = {
        service: null,
        artist: null,
        date: null,
        time: null,
        customerDetails: {}
    };
    
    // Reset UI
    document.querySelectorAll('.service-card, .artist-card, .time-slot').forEach(el => {
        el.classList.remove('selected');
    });
    
    document.getElementById('bookingForm').reset();
    updateBookingSummary();
    
    // Go back to step 1
    nextStep(1);
}

// Export functions for use in other files
window.selectService = selectService;
window.selectArtist = selectArtist;
window.selectTime = selectTime;
window.nextStep = nextStep;
window.prevStep = prevStep;
window.newBooking = newBooking;