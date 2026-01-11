// Date handling
const journeyDateInput = document.getElementById('journeyDate');
const quickDateBtns = document.querySelectorAll('.quick-date-btn');
const fromStationInput = document.getElementById('fromStation');
const toStationInput = document.getElementById('toStation');
const swapBtn = document.getElementById('swapBtn');
const searchForm = document.getElementById('searchForm');

// Set initial date (today + 1 day as shown in screenshot)
let currentDate = new Date();
currentDate.setDate(currentDate.getDate() + 1);
updateDateDisplay(currentDate);

// Quick date buttons
quickDateBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const offset = parseInt(btn.dataset.offset);
        const newDate = new Date();
        newDate.setDate(newDate.getDate() + offset);
        currentDate = newDate;
        updateDateDisplay(currentDate);
    });
});

// Date picker
journeyDateInput.addEventListener('click', () => {
    const input = document.createElement('input');
    input.type = 'date';
    input.style.position = 'absolute';
    input.style.opacity = '0';
    input.style.pointerEvents = 'none';
    
    // Set min date to today
    const today = new Date();
    input.min = today.toISOString().split('T')[0];
    
    // Set current value
    input.value = currentDate.toISOString().split('T')[0];
    
    document.body.appendChild(input);
    
    input.addEventListener('change', (e) => {
        currentDate = new Date(e.target.value);
        updateDateDisplay(currentDate);
        document.body.removeChild(input);
    });
    
    input.showPicker();
});

function updateDateDisplay(date) {
    const options = { day: '2-digit', month: 'short', year: 'numeric' };
    const formattedDate = date.toLocaleDateString('en-GB', options).replace(/ /g, ' ');
    journeyDateInput.value = formattedDate;
}

// Swap stations
swapBtn.addEventListener('click', () => {
    const temp = fromStationInput.value;
    fromStationInput.value = toStationInput.value;
    toStationInput.value = temp;
});

// Form submission
searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const from = fromStationInput.value;
    const to = toStationInput.value;
    const date = journeyDateInput.value;
    const freeCancellation = document.getElementById('freeCancellation').checked;
    
    // Store search parameters
    const searchParams = {
        from,
        to,
        date,
        freeCancellation
    };
    
    localStorage.setItem('trainSearch', JSON.stringify(searchParams));
    
    // Redirect to results page
    window.location.href = 'results.html';
});

// Station autocomplete simulation (basic)
const stations = [
    'Chennai - All Stations - MAS',
    'Coimbatore Jn - CBE',
    'Mumbai Central - BCT',
    'Delhi - NDLS',
    'Bangalore - SBC',
    'Kolkata - HWH',
    'Hyderabad - HYB',
    'Pune - PUNE',
    'Ahmedabad - ADI',
    'Jaipur - JP'
];

function setupAutocomplete(inputElement) {
    inputElement.addEventListener('focus', () => {
        // Could implement dropdown with station suggestions
        inputElement.select();
    });
}

setupAutocomplete(fromStationInput);
setupAutocomplete(toStationInput);
