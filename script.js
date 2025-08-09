// Modal Popup Logic
const modal = document.getElementById('product-modal');
const modalDetails = document.getElementById('modal-details');
const closeBtn = document.querySelector('.close-btn');
const detailsBtns = document.querySelectorAll('.details-btn');

const productInfo = [
    {
        name: 'Smartphone X1',
        desc: 'A high-performance smartphone with a stunning display and long battery life.',
        price: '$699',
        img: 'https://via.placeholder.com/200x150',
    },
    {
        name: 'Wireless Headphones',
        desc: 'Enjoy crystal clear sound and all-day comfort with these wireless headphones.',
        price: '$199',
        img: 'https://via.placeholder.com/200x150',
    },
    {
        name: 'Smartwatch Pro',
        desc: 'Track your health, fitness, and stay connected on the go.',
        price: '$249',
        img: 'https://via.placeholder.com/200x150',
    },
    {
        name: 'Bluetooth Speaker',
        desc: 'Portable speaker with rich sound and long battery life.',
        price: '$89',
        img: 'https://via.placeholder.com/200x150',
    },
];

detailsBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        const idx = parseInt(btn.getAttribute('data-product')) - 1;
        const prod = productInfo[idx];
        modalDetails.innerHTML = `
            <img src="${prod.img}" alt="${prod.name}" style="width:100%;border-radius:8px;margin-bottom:1rem;" />
            <h3>${prod.name}</h3>
            <p>${prod.desc}</p>
            <span class="price">${prod.price}</span>
        `;
        modal.style.display = 'flex';
        modal.setAttribute('aria-hidden', 'false');
        closeBtn.focus();
    });
});
closeBtn.addEventListener('click', closeModal);
closeBtn.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' || e.key === ' ') closeModal();
});
modal.addEventListener('click', function(e) {
    if (e.target === modal) closeModal();
});
function closeModal() {
    modal.style.display = 'none';
    modal.setAttribute('aria-hidden', 'true');
}

// Contact Form Validation
const form = document.getElementById('contact-form');
const successMsg = document.getElementById('form-success');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');

function showError(input, message) {
    let error = input.parentElement.querySelector('.input-error');
    if (!error) {
        error = document.createElement('div');
        error.className = 'input-error';
        error.style.color = '#f44336';
        error.style.fontSize = '0.95rem';
        error.style.marginTop = '0.3rem';
        input.parentElement.appendChild(error);
    }
    error.textContent = message;
    input.setAttribute('aria-invalid', 'true');
}

function clearError(input) {
    let error = input.parentElement.querySelector('.input-error');
    if (error) error.remove();
    input.removeAttribute('aria-invalid');
}

function validateName() {
    const value = nameInput.value.trim();
    if (!value) {
        showError(nameInput, 'Name is required.');
        return false;
    }
    if (!/^[A-Za-z]+$/.test(value)) {
        showError(nameInput, 'Name must contain only alphabets.');
        return false;
    }
    if (value.length < 3) {
        showError(nameInput, 'Name must be at least 3 letters.');
        return false;
    }
    clearError(nameInput);
    return true;
}

function validateEmail() {
    const value = emailInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!value) {
        showError(emailInput, 'Email is required.');
        return false;
    }
    if (!emailRegex.test(value)) {
        showError(emailInput, 'Please enter a valid email address.');
        return false;
    }
    clearError(emailInput);
    return true;
}

function validateMessage() {
    const value = messageInput.value.trim();
    if (!value) {
        showError(messageInput, 'Message is required.');
        return false;
    }
    if (value.length < 10) {
        showError(messageInput, 'Message must be at least 10 characters.');
        return false;
    }
    clearError(messageInput);
    return true;
}

nameInput.addEventListener('input', validateName);
emailInput.addEventListener('input', validateEmail);
messageInput.addEventListener('input', validateMessage);

form.addEventListener('submit', function(e) {
    e.preventDefault();
    const validName = validateName();
    const validEmail = validateEmail();
    const validMessage = validateMessage();
    if (!validName || !validEmail || !validMessage) {
        successMsg.style.display = 'block';
        successMsg.style.color = '#f44336';
        successMsg.textContent = 'Please fix the errors above.';
        return;
    }
    successMsg.style.display = 'block';
    successMsg.style.color = '#2196f3';
    successMsg.textContent = 'Thank you for contacting us! We will get back to you soon.';
    form.reset();
    clearError(nameInput);
    clearError(emailInput);
    clearError(messageInput);
    setTimeout(() => {
        successMsg.style.display = 'none';
    }, 4000);
});

// Scroll to Top Button
const scrollBtn = document.getElementById('scrollTopBtn');
window.addEventListener('scroll', function() {
    if (window.scrollY > 300) {
        scrollBtn.style.display = 'block';
    } else {
        scrollBtn.style.display = 'none';
    }
});
scrollBtn.addEventListener('click', function() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});
