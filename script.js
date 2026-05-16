// =======================
// DATA
// =======================

let currentPaymentAmount = 150000;

const coaches = [
    {
        id: 'coach1',
        name: 'Ardi Rivali',
        experience: '8 years',
        specialty: 'Beginner & Technique',
        rating: 4.9,
        price: 250000,
        image: 'pelatih1.jpeg'
    },
    {
        id: 'coach2',
        name: 'Peter susanto',
        experience: '12 years',
        specialty: 'Advanced & Competition',
        rating: 5.0,
        price: 350000,
        image: 'pelatih2.jpeg'
    },
    {
        id: 'coach3',
        name: 'Christ Bint',
        experience: '10 years',
        specialty: 'Intermediate & Fitness',
        rating: 4.8,
        price: 300000,
        image: 'pelatih3.jpeg'
    }
];

const scheduleData = [
    {
        time: '08:00 AM',
        coach: 'Ricky Hartono',
        level: 'Beginner',
        slots: '8/10',
        price: 150000
    },
    {
        time: '10:00 AM',
        coach: 'Sari Wijaya',
        level: 'Intermediate',
        slots: '5/10',
        price: 175000
    },
    {
        time: '06:00 PM',
        coach: 'Budi Santoso',
        level: 'Advanced',
        slots: '3/10',
        price: 200000
    }
];

// =======================
// DOM
// =======================

const navbar = document.getElementById('navbar');
const navMenu = document.getElementById('nav-menu');
const hamburger = document.getElementById('hamburger');
const bookingForm = document.getElementById('bookingForm');

let currentSlots = 8;
let maxSlots = 10;

// =======================
// INIT
// =======================

document.addEventListener('DOMContentLoaded', () => {

    renderSchedule();
    renderCoaches();

    setTimeout(() => {

        const loading = document.getElementById('loading-screen');

        if (loading) {
            loading.style.opacity = '0';

            setTimeout(() => {
                loading.style.display = 'none';
            }, 500);
        }

    }, 1500);

    bookingForm.addEventListener('submit', handleBooking);

});

// =======================
// NAVBAR
// =======================

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// =======================
// RENDER SCHEDULE
// =======================

function renderSchedule() {

    const scheduleGrid = document.getElementById('scheduleGrid');

    scheduleGrid.innerHTML = scheduleData.map(item => `

        <div class="schedule-card">

            <h4>${item.time}</h4>

            <p>
                <strong>Coach:</strong>
                ${item.coach}
            </p>

            <p>
                <strong>Level:</strong>
                ${item.level}
            </p>

            <p>
                <strong>Slots:</strong>
                ${item.slots}
            </p>

            <p class="price">
                Rp ${item.price.toLocaleString()}
            </p>

            <button 
                class="btn-primary"
                onclick="bookClass('${item.time}', ${item.price})"
            >
                Book Now
            </button>

        </div>

    `).join('');
}

// =======================
// RENDER COACHES
// =======================

function renderCoaches() {

    const coachesGrid = document.getElementById('coachesGrid');

    coachesGrid.innerHTML = coaches.map(coach => `

        <div class="coach-card">

            <div class="coach-avatar">
                <img src="${coach.image}" alt="${coach.name}">
            </div>

            <div class="coach-info">

                <h3 class="coach-name">
                    ${coach.name}
                </h3>

                <div class="coach-specialty">
                    ${coach.specialty}
                </div>

                <div class="coach-rating">
                    ⭐ ${coach.rating}
                </div>

                <div class="coach-price">
                    Rp ${coach.price.toLocaleString()}
                </div>

                <div style="
                    margin-top:1rem;
                    display:flex;
                    gap:1rem;
                ">

                    <button 
                        class="btn-primary"
                        style="flex:1;"
                        onclick="bookCoach('${coach.name}', ${coach.price})"
                    >
                        Book Coach
                    </button>

                    <button 
                        class="btn-secondary"
                        style="flex:1;"
                        onclick="showCoachProfile('${coach.id}')"
                    >
                        Profile
                    </button>

                </div>

            </div>

        </div>

    `).join('');
}

// =======================
// COACH PROFILE
// =======================

function showCoachProfile(coachId) {

    const coach = coaches.find(c => c.id === coachId);

    const modal = document.getElementById('bookingModal');
    const content = document.getElementById('bookingModalContent');

    content.innerHTML = `

        <div style="text-align:center;">

            <img 
                src="${coach.image}"
                style="
                    width:150px;
                    height:150px;
                    border-radius:50%;
                    object-fit:cover;
                    margin-bottom:1rem;
                "
            >

            <h2>${coach.name}</h2>

            <p style="
                color:var(--primary-green);
                font-weight:600;
                margin-bottom:1rem;
            ">
                ${coach.specialty}
            </p>

            <div style="
                background:var(--gray-100);
                padding:1.5rem;
                border-radius:20px;
                text-align:left;
            ">

                <p>
                    <strong>Experience:</strong>
                    ${coach.experience}
                </p>

                <p style="margin-top:1rem;">
                    <strong>Rating:</strong>
                    ⭐ ${coach.rating}
                </p>

                <p style="margin-top:1rem;">
                    <strong>Price:</strong>
                    Rp ${coach.price.toLocaleString()}
                </p>

            </div>

        </div>

    `;

    modal.style.display = 'flex';
}

// =======================
// BOOKING
// =======================

function handleBooking(e) {

    e.preventDefault();

    currentPaymentAmount = 150000;

    showBookingModal({
        coach: 'Tennis Coach',
        level: 'Class Booking',
        location: 'GOR Senayan',
        time: '10:00 AM'
    });

}

function bookClass(time, price) {

    currentPaymentAmount = price;

    showBookingModal({
        coach: 'Class Session',
        level: 'Training',
        location: 'GOR Senayan',
        time: time
    });

}

function bookCoach(name, price) {

    currentPaymentAmount = price;

    showBookingModal({
        coach: name,
        level: 'Private Coach',
        location: 'Private Court',
        time: 'Flexible'
    });

}

// =======================
// MODAL
// =======================

function showBookingModal(data) {

    const modal = document.getElementById('bookingModal');
    const content = document.getElementById('bookingModalContent');

    content.innerHTML = `

        <h2>Booking Confirmation</h2>

        <div style="
            background:var(--gray-100);
            padding:2rem;
            border-radius:20px;
            margin-top:1rem;
        ">

            <p>
                <strong>Coach:</strong>
                ${data.coach}
            </p>

            <p>
                <strong>Level:</strong>
                ${data.level}
            </p>

            <p>
                <strong>Location:</strong>
                ${data.location}
            </p>

            <p>
                <strong>Time:</strong>
                ${data.time}
            </p>

            <hr style="margin:1.5rem 0;">

            <h1 style="
                color:var(--primary-green);
            ">
                Rp ${currentPaymentAmount.toLocaleString()}
            </h1>

        </div>

        <h3 style="margin-top:2rem;">
            Payment Method
        </h3>

        <div style="
            display:flex;
            gap:1rem;
            flex-wrap:wrap;
            margin-top:1rem;
        ">

            <button 
                class="btn-primary"
                onclick="processPayment('QRIS')"
            >
                QRIS
            </button>

            <button 
                class="btn-primary"
                onclick="processPayment('GoPay')"
            >
                GoPay
            </button>

            <button 
                class="btn-primary"
                onclick="processPayment('OVO')"
            >
                OVO
            </button>

            <button 
                class="btn-secondary"
                onclick="processPayment('Bank Transfer')"
            >
                Transfer
            </button>

        </div>

    `;

    modal.style.display = 'flex';
}

// =======================
// PAYMENT
// =======================

function processPayment(method) {

    const modal = document.getElementById('bookingModal');
    const content = document.getElementById('bookingModalContent');

    let paymentHTML = '';

    /* =========================
       QRIS
    ========================= */

    if (method === 'QRIS') {

        paymentHTML = `

            <h3 style="margin-bottom:1rem;">
                QRIS Payment
            </h3>

            <div style="text-align:center;">

                <img
                    src="https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=TennisProPayment"
                    alt="QRIS"
                    class="qr-image"
                    style="
                        margin:auto;
                        border-radius:20px;
                        background:white;
                        padding:1rem;
                    "
                >

                <p style="margin-top:1rem;">
                    Scan QRIS untuk pembayaran
                </p>

            </div>
        `;
    }

    /* =========================
       OVO
    ========================= */

    else if (method === 'OVO') {

        paymentHTML = `

            <h3 style="margin-bottom:1rem;">
                OVO Payment
            </h3>

            <div style="
                background:var(--gray-100);
                padding:2rem;
                border-radius:20px;
                text-align:center;
            ">

                <h2 style="color:var(--primary-green);">
                    0812-3456-7890
                </h2>

                <p style="margin-top:1rem;">
                    A/N TennisPro
                </p>

            </div>
        `;
    }

    /* =========================
       GOPAY
    ========================= */

    else if (method === 'GoPay') {

        paymentHTML = `

            <h3 style="margin-bottom:1rem;">
                GoPay Payment
            </h3>

            <div style="
                background:var(--gray-100);
                padding:2rem;
                border-radius:20px;
                text-align:center;
            ">

                <h2 style="color:var(--primary-green);">
                    0812-9999-8888
                </h2>

                <p style="margin-top:1rem;">
                    A/N TennisPro
                </p>

            </div>
        `;
    }

    /* =========================
       BANK
    ========================= */

    else if (method === 'Bank Transfer') {

        paymentHTML = `

            <h3 style="margin-bottom:1rem;">
                Bank Transfer
            </h3>

            <div style="
                background:var(--gray-100);
                padding:2rem;
                border-radius:20px;
            ">

                <p>
                    <strong>Bank:</strong> BCA
                </p>

                <p style="margin-top:1rem;">
                    <strong>No Rekening:</strong>
                    1234567890
                </p>

                <p style="margin-top:1rem;">
                    <strong>Atas Nama:</strong>
                    TennisPro
                </p>

            </div>
        `;
    }

    /* =========================
       SHOW MODAL
    ========================= */

    content.innerHTML = `

        ${paymentHTML}

        <button
            class="btn-primary"
            style="
                width:100%;
                margin-top:2rem;
            "
            onclick="
                showNotification(
                    'Payment successful!',
                    'success'
                );

                closeModal('bookingModal');
            "
        >
            Confirm Payment
        </button>
    `;

    modal.style.display = 'flex';
}

// =======================
// FINISH PAYMENT
// =======================

function finishPayment() {

    showNotification(
        'Payment Successful!',
        'success'
    );

    setTimeout(() => {

        closeModal('bookingModal');

    }, 1500);

}

// =======================
// MEMBERSHIP
// =======================

function buyMembership(plan, price) {

    currentPaymentAmount = price;

    showBookingModal({
        coach: plan + ' Membership',
        level: 'Membership',
        location: 'TennisPro',
        time: '30 Days'
    });

}

// =======================
// NOTIFICATION
// =======================

function showNotification(message, type) {

    const notification = document.createElement('div');

    notification.innerHTML = message;

    notification.style.cssText = `
        position:fixed;
        top:100px;
        right:20px;
        background:#4CAF50;
        color:white;
        padding:1rem 2rem;
        border-radius:15px;
        z-index:9999;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.remove();
    }, 3000);

}

// =======================
// MODAL CLOSE
// =======================

function closeModal(modalId) {

    document.getElementById(modalId).style.display = 'none';

}

// =======================
// DARK MODE
// =======================

function toggleDarkMode() {

    document.body.dataset.theme =
        document.body.dataset.theme === 'dark'
        ? 'light'
        : 'dark';

}

function addMySchedule(){

    const selectedDay =
        document.getElementById('bookingDay').value;

    mySchedules.unshift({

        title: currentBookingData.level,

        coach: currentBookingData.coach,

        location: currentBookingData.location,

        time: currentBookingData.time,

        date: selectedDay,

        status: 'Upcoming'

    });

    renderMySchedule();

}