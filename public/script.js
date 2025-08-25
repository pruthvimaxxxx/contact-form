document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contactForm');
    const notification = document.getElementById('notification');
    const submitBtn = document.getElementById('submitBtn');

    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        submitBtn.innerHTML = 'Sending... <i class="fas fa-spinner fa-spin"></i>';
        submitBtn.disabled = true;

        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            address: document.getElementById('address').value,
            message: document.getElementById('message').value
        };

        try {
            const response = await fetch('http://localhost:5000/submit-form', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            const result = await response.json();

            if (result.success) {
                notification.textContent = result.message;
                notification.classList.remove('error');
                notification.classList.add('show');
                this.reset();
            } else {
                throw new Error(result.message);
            }

        } catch (error) {
            notification.textContent = error.message;
            notification.classList.add('error');
            notification.classList.add('show');
        } finally {
            submitBtn.innerHTML = 'Send Message <i class="fas fa-paper-plane"></i>';
            submitBtn.disabled = false;
            setTimeout(() => notification.classList.remove('show'), 4000);
        }
    });
});
