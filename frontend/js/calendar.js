// Calendar JavaScript
let calendar;

function initializeCalendar() {
    const calendarEl = document.getElementById('calendar');
    if (!calendarEl) return;
    
    calendar = new FullCalendar.Calendar(calendarEl, {
        initialView: 'dayGridMonth',
        headerToolbar: {
            left: 'prev,next today',
            center: 'title',
            right: 'dayGridMonth,timeGridWeek,timeGridDay'
        },
        selectable: true,
        selectMirror: true,
        weekends: true,
        businessHours: {
            daysOfWeek: [1, 2, 3, 4, 5, 6], // Monday - Saturday
            startTime: '09:00',
            endTime: '18:00'
        },
        events: getMockEvents(),
        dateClick: function(info) {
            handleDateClick(info.dateStr);
        },
        eventClick: function(info) {
            alert(`Event: ${info.event.title}\nTime: ${info.event.start.toLocaleTimeString()}`);
        },
        eventDisplay: 'block',
        height: 'auto',
        eventColor: '#8B4513',
        eventTextColor: '#ffffff'
    });
    
    calendar.render();
}

function handleDateClick(dateStr) {
    // Format date for display
    const date = new Date(dateStr);
    const formattedDate = date.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    
    // Update booking state
    bookingState.date = formattedDate;
    
    // Load available time slots for selected date
    loadTimeSlots(dateStr);
    
    // Update summary
    updateBookingSummary();
    
    // Highlight selected date
    document.querySelectorAll('.fc-day').forEach(day => {
        day.classList.remove('fc-day-selected');
    });
    
    const selectedDay = document.querySelector(`.fc-day[data-date="${dateStr}"]`);
    if (selectedDay) {
        selectedDay.classList.add('fc-day-selected');
    }
}

function getMockEvents() {
    // Mock events - in real app, these come from backend
    const today = new Date();
    const nextWeek = new Date(today);
    nextWeek.setDate(today.getDate() + 7);
    
    return [
        {
            title: 'Booked - Marcus',
            start: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1, 10, 0),
            end: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1, 12, 0),
            color: '#A0522D'
        },
        {
            title: 'Booked - Aisha',
            start: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 2, 14, 0),
            end: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 2, 16, 0),
            color: '#D2691E'
        },
        {
            title: 'Booked - Jamal',
            start: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 3, 11, 0),
            end: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 3, 13, 0),
            color: '#8B4513'
        }
    ];
}

// Export for use in main.js
window.initializeCalendar = initializeCalendar;