// Load search parameters
const searchParams = JSON.parse(localStorage.getItem('trainSearch') || '{}');

// Update page with search data
if (searchParams.from && searchParams.to) {
    document.getElementById('sourceText').textContent = searchParams.from;
    document.getElementById('destText').textContent = searchParams.to;
    document.getElementById('dateText').textContent = searchParams.date;
    
    // Extract station codes (last 3 letters in uppercase)
    const fromCode = searchParams.from.match(/[A-Z]{3,}/g)?.pop() || 'MAS';
    const toCode = searchParams.to.match(/[A-Z]{3,}/g)?.pop() || 'CBE';
    
    document.getElementById('routeText').textContent = `${fromCode} → ${toCode}`;
    document.getElementById('journeyInfo').textContent = `${searchParams.date.split(',')[0]} · 29 trains`;
}

// Swap stations functionality
document.getElementById('modifySwapBtn')?.addEventListener('click', () => {
    const sourceEl = document.getElementById('sourceText');
    const destEl = document.getElementById('destText');
    
    const temp = sourceEl.textContent;
    sourceEl.textContent = destEl.textContent;
    destEl.textContent = temp;
    
    // Update route text
    const fromCode = sourceEl.textContent.match(/[A-Z]{3,}/g)?.pop() || 'MAS';
    const toCode = destEl.textContent.match(/[A-Z]{3,}/g)?.pop() || 'CBE';
    document.getElementById('routeText').textContent = `${fromCode} → ${toCode}`;
});

// Generate date selector
function generateDateSelector() {
    const datesScroll = document.getElementById('datesScroll');
    const currentDate = new Date(searchParams.date || new Date());
    
    // Generate 15 days (7 before, 1 current, 7 after)
    for (let i = -7; i <= 7; i++) {
        const date = new Date(currentDate);
        date.setDate(date.getDate() + i);
        
        const dateItem = document.createElement('div');
        dateItem.className = 'date-item';
        if (i === 0) dateItem.classList.add('active');
        
        const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        const monthNames = ['DEC', 'JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV'];
        
        dateItem.innerHTML = `
            <span class="date-day">${date.getDate()}</span>
            <span class="date-date">${dayNames[date.getDay()]}</span>
            <span class="date-month">${monthNames[date.getMonth()]}</span>
        `;
        
        dateItem.addEventListener('click', () => {
            document.querySelectorAll('.date-item').forEach(item => item.classList.remove('active'));
            dateItem.classList.add('active');
        });
        
        datesScroll.appendChild(dateItem);
    }
}

generateDateSelector();

// Date navigation
document.querySelector('.prev-dates')?.addEventListener('click', () => {
    const scroll = document.getElementById('datesScroll');
    scroll.scrollBy({ left: -200, behavior: 'smooth' });
});

document.querySelector('.next-dates')?.addEventListener('click', () => {
    const scroll = document.getElementById('datesScroll');
    scroll.scrollBy({ left: 200, behavior: 'smooth' });
});

// Quick date buttons
document.querySelectorAll('.qdate-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const offset = parseInt(btn.dataset.offset);
        const dateItems = document.querySelectorAll('.date-item');
        const currentIndex = Array.from(dateItems).findIndex(item => item.classList.contains('active'));
        
        if (currentIndex !== -1 && dateItems[currentIndex + offset]) {
            dateItems[currentIndex].classList.remove('active');
            dateItems[currentIndex + offset].classList.add('active');
            dateItems[currentIndex + offset].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
        }
    });
});

// Filter toggle functionality
function toggleFilter(header) {
    const section = header.closest('.filter-section');
    section.classList.toggle('expanded');
}

// Initialize some filters as expanded
document.addEventListener('DOMContentLoaded', () => {
    const filterSections = document.querySelectorAll('.filter-section.expandable');
    // Expand first 3 filters
    for (let i = 0; i < Math.min(3, filterSections.length); i++) {
        filterSections[i].classList.add('expanded');
    }
});

// Sort buttons
document.querySelectorAll('.sort-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.sort-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        // In a real app, this would sort the trains
        console.log('Sorting by:', btn.textContent);
    });
});

// Filter buttons
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        btn.classList.toggle('active');
        
        // In a real app, this would filter the trains
        console.log('Filter toggled:', btn.textContent);
    });
});

// Train card interactions
document.querySelectorAll('.class-option').forEach(option => {
    option.addEventListener('click', () => {
        // In a real app, this would proceed to booking
        alert('Proceeding to booking...');
    });
});

// View route buttons
document.querySelectorAll('.view-route-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        alert('Route details would be shown here');
    });
});

// Hide recommended section
document.querySelector('.hide-btn')?.addEventListener('click', () => {
    const section = document.querySelector('.recommended-section');
    section.style.display = 'none';
});

// Modify search button
document.querySelector('.modify-search-btn')?.addEventListener('click', () => {
    // In a real app, this would open a modal or redirect to search
    window.location.href = 'index.html';
});

// Make global for HTML onclick
window.toggleFilter = toggleFilter;
