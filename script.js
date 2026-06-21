const localCities = ['Karachi', 'Lahore', 'Islamabad', 'Peshawar', 'Quetta'];
const internationalLocations = ['Saudia Arabia', 'Pakistan', 'Dubai', 'London', 'New York', 'Istanbul', 'Qatar'];
const localAirlines = ['Pakistan International Airlines (PIA)', 'AirBlue', 'AirSial'];
const intlAirlines = ['Saudi Airlines', 'Qatar Airways', 'Emirates', 'Turkish Airlines', 'British Airways', 'Pakistan International Airlines (PIA)', 'AirBlue'];
function showPage(pageId) {
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.add('hidden'));
    document.getElementById(pageId).classList.remove('hidden');
    document.getElementById(pageId).classList.add('active');
}
function updateDropdowns() {
    const isLocal = document.querySelector('input[name="flightType"]:checked').value === 'local';
    const departureSelect = document.getElementById('departure');
    const destinationSelect = document.getElementById('destination');
    const airlineSelect = document.getElementById('airline');
    departureSelect.innerHTML = '';
    destinationSelect.innerHTML = '';
    airlineSelect.innerHTML = '';
    const locations = isLocal ? localCities : internationalLocations;
    const airlines = isLocal ? localAirlines : intlAirlines;
    locations.forEach(loc => {
        departureSelect.innerHTML += `<option value="${loc}">${loc}</option>`;
        destinationSelect.innerHTML += `<option value="${loc}">${loc}</option>`;
    });
    airlines.forEach(air => {
        airlineSelect.innerHTML += `<option value="${air}">${air}</option>`;
    });
    destinationSelect.selectedIndex = 1;
}
function generateSeats() {
    const seatSelect = document.getElementById('seat');
    const sections = ['A', 'B', 'C'];
    sections.forEach(section => {
        for (let i = 1; i <= 30; i++) {
            const seatNumber = `${section}${i}`;
            seatSelect.innerHTML += `<option value="${seatNumber}">${seatNumber}</option>`;
        }
    });
}
window.onload = () => {
    updateDropdowns();
    generateSeats();
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('travelDate').setAttribute('min', today);
};
document.getElementById('bookingForm').addEventListener('submit', function(e) {
    e.preventDefault(); 
    const passName = document.getElementById('passName').value;
    const contactInput = document.getElementById('contactNumber').value;
    const emailInput = document.getElementById('email').value;
    const flightType = document.querySelector('input[name="flightType"]:checked').value;
    const departure = document.getElementById('departure').value;
    const destination = document.getElementById('destination').value;
    const travelDate = document.getElementById('travelDate').value;
    const airline = document.getElementById('airline').value;
    const seat = document.getElementById('seat').value;
    if (departure === destination) {
        alert("Error: Departure and Destination cannot be the same!");
        return;
    }
    document.getElementById('t-name').innerText = passName.toUpperCase();
    document.getElementById('t-from').innerText = departure;
    document.getElementById('t-contact').innerText = contactNumber;
    document.getElementById('t-email').innerText = email;
    document.getElementById('t-to').innerText = destination;
    document.getElementById('t-date').innerText = travelDate;
    document.getElementById('t-type').innerText = flightType.toUpperCase();
    document.getElementById('t-airline').innerText = airline;
    document.getElementById('t-seat').innerText = seat;
    const ticketElement = document.getElementById('eTicket');
    document.getElementById('ticketContainer').style.display = 'block';
    const opt = {
        margin:       0.5,
        filename:     `${passName}_SkyWings_Ticket.pdf`,
        image:        { type: 'jpeg', quality: 0.98 },
        html2canvas:  { scale: 2 },
        jsPDF:        { unit: 'in', format: 'a4', orientation: 'portrait' }
    };
    const newRefNo = generateReferenceNumber();
    document.getElementById('t-ref').innerText = newRefNo;
    document.getElementById('downloadBtn').classList.remove('hidden'); 
    alert("Booking successful! Click the 'Download E-Ticket' button below.");
    html2pdf().set(opt).from(ticketElement).save().then(() => {
        document.getElementById('ticketContainer').style.display = 'none';
        alert(`Flight Booked Successfully! Your E-Ticket PDF is downloading.`);
        this.reset(); 
        updateDropdowns();
    });
});
function generateReferenceNumber() {
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const let1 = letters.charAt(Math.floor(Math.random() * letters.length));
    const let2 = letters.charAt(Math.floor(Math.random() * letters.length));
    const nums = Math.floor(1000 + Math.random() * 9000); 
    const let3 = letters.charAt(Math.floor(Math.random() * letters.length));
    return `${let1}${let2}-${nums}${let3}`;
}
function downloadPDF() {
    const ticketElement = document.getElementById('eTicket');
    const passName = document.getElementById('passName').value || "Passenger";
    document.getElementById('ticketContainer').style.display = 'block';
    const opt = {
        margin:       0.5,
        filename:     `${passName}_SkyWings_Ticket.pdf`,
        image:        { type: 'jpeg', quality: 0.98 },
        html2canvas:  { scale: 2 },
        jsPDF:        { unit: 'in', format: 'a4', orientation: 'portrait' }
    };
    html2pdf().set(opt).from(ticketElement).save().then(() => {
        document.getElementById('ticketContainer').style.display = 'none';
    });
}
const contactInput = document.getElementById('contactNumber');
const emailInput = document.getElementById('email');
contactInput.addEventListener('input', function(e) {
    this.value = this.value.replace(/[^0-9+]/g, '');
    if (this.value.length > 10) {
        this.value = this.value.slice(0, 10);
    }
});
emailInput.addEventListener('input', function(e) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (this.value.match(emailRegex)) {
        this.style.borderColor = "#2ecc71"; 
    } else {
        this.style.borderColor = "#e74c3c"; 
    }
});