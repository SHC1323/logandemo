// Phone number formatting and validation
const phoneInput = document.getElementById('phone');
const submitBtn = document.getElementById('submitBtn');
const inputSection = document.querySelector('.input-section');
const successMessage = document.getElementById('successMessage');
const confirmedNumber = document.getElementById('confirmedNumber');

// Format phone number as user types
phoneInput.addEventListener('input', (e) => {
    let value = e.target.value.replace(/\D/g, '');

    if (value.length > 10) {
        value = value.slice(0, 10);
    }

    let formattedValue = '';
    if (value.length > 0) {
        formattedValue = '(' + value.substring(0, 3);
    }
    if (value.length >= 4) {
        formattedValue += ') ' + value.substring(3, 6);
    }
    if (value.length >= 7) {
        formattedValue += '-' + value.substring(6, 10);
    }

    e.target.value = formattedValue;

    // Remove error state when user starts typing
    phoneInput.classList.remove('error');
    const errorMsg = document.querySelector('.error-message');
    if (errorMsg) {
        errorMsg.remove();
    }
});

// Validate phone number
function isValidPhone(phone) {
    const digits = phone.replace(/\D/g, '');
    return digits.length === 10;
}

// Handle form submission
submitBtn.addEventListener('click', async () => {
    const phoneValue = phoneInput.value;

    // Validate phone number
    if (!isValidPhone(phoneValue)) {
        phoneInput.classList.add('error');

        // Remove existing error message if any
        const existingError = document.querySelector('.error-message');
        if (existingError) {
            existingError.remove();
        }

        // Add error message
        const errorMsg = document.createElement('p');
        errorMsg.className = 'error-message';
        errorMsg.textContent = 'Please enter a valid 10-digit phone number';
        phoneInput.parentElement.parentElement.appendChild(errorMsg);

        return;
    }

    // Show loading state
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;

    // Simulate API call (replace with actual backend call later)
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Show success message
    inputSection.style.display = 'none';
    confirmedNumber.textContent = phoneValue;
    successMessage.classList.add('show');

    // Optional: Add confetti or celebration animation
    celebrateSuccess();
});

// Add enter key support
phoneInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        submitBtn.click();
    }
});

// Celebration animation (optional)
function celebrateSuccess() {
    // Create simple celebration effect
    const container = document.querySelector('.container');

    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const particle = document.createElement('div');
            particle.style.position = 'fixed';
            particle.style.left = Math.random() * window.innerWidth + 'px';
            particle.style.top = '-20px';
            particle.style.width = '10px';
            particle.style.height = '10px';
            particle.style.borderRadius = '50%';
            particle.style.background = `hsl(${Math.random() * 360}, 70%, 60%)`;
            particle.style.pointerEvents = 'none';
            particle.style.zIndex = '1000';
            particle.style.transition = 'all 2s ease-out';

            document.body.appendChild(particle);

            setTimeout(() => {
                particle.style.top = window.innerHeight + 'px';
                particle.style.opacity = '0';
            }, 50);

            setTimeout(() => {
                particle.remove();
            }, 2500);
        }, i * 50);
    }
}

// Auto-focus on phone input when page loads
window.addEventListener('load', () => {
    phoneInput.focus();
});
