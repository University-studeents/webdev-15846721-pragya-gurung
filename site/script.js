// ===== 1. MOBILE MENU (☰ button) =====
const menuBtn = document.querySelector('.menu-btn');
const nav = document.getElementById('main-nav');

if (menuBtn && nav) {
  menuBtn.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    // Tells screen readers whether the menu is open or closed
    menuBtn.setAttribute('aria-expanded', isOpen);
  });
}

// ===== 2. GENTLE FADE-IN WHEN SECTIONS SCROLL INTO VIEW =====
const revealItems = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('visible'));
}

// ===== 3. BOOKING FORM =====
const form = document.getElementById('booking-form');

if (form) {
  const session = document.getElementById('session');

  // If the user came from a "Book physiotherapy" link, pre-select that service
  const service = new URLSearchParams(window.location.search).get('service');
  if (service) {
    const group = session.querySelector('optgroup[data-service="' + service + '"]');
    if (group && group.querySelector('option')) {
      group.querySelector('option').selected = true;
    }
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    // Check each required field and show a clear, specific error message
    const checks = [
      { field: session, message: 'Please choose a session.' },
      { field: document.getElementById('name'), message: 'Please enter your name.' },
      { field: document.getElementById('phone'), message: 'Please enter a phone number, for example 07700 900123.' }
    ];

    let firstProblem = null;

    checks.forEach(({ field, message }) => {
      const errorText = document.getElementById(field.id + '-error');
      let ok = field.value.trim() !== '';
      if (field.id === 'phone' && ok) {
        ok = /^[0-9 +()-]{10,}$/.test(field.value.trim());
      }
      if (!ok) {
        field.setAttribute('aria-invalid', 'true');
        errorText.textContent = message;
        if (!firstProblem) firstProblem = field;
      } else {
        field.removeAttribute('aria-invalid');
        errorText.textContent = '';
      }
    });

    // Move the cursor to the first problem so the user knows what to fix
    if (firstProblem) {
      firstProblem.focus();
      return;
    }

    // Show the confirmation with the booking details
    const chosen = session.options[session.selectedIndex].text;
    const name = document.getElementById('name').value.trim();
    const box = document.getElementById('confirmation');

    const heading = document.createElement('h2');
    heading.textContent = "You're booked!";

    const details = document.createElement('p');
    details.textContent = 'Thank you, ' + name + '. Your place on ' + chosen + ' is confirmed.';

    const arrive = document.createElement('p');
    arrive.textContent = 'Please arrive 10 minutes early at 12 Green Lane, London.';

    const check = document.createElement('p');
    check.textContent = 'Want to double-check? Call us on 020 7946 0123.';

    const again = document.createElement('a');
    again.href = 'booking.html';
    again.className = 'btn btn-secondary';
    again.textContent = 'Make another booking';

    box.replaceChildren(heading, details, arrive, check, again);
    form.hidden = true;
    box.hidden = false;
    box.focus(); // Screen readers announce the confirmation straight away
  });
}