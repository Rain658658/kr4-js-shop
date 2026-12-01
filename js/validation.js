export const initValidation = () => {
    const form = document.getElementById('order-form');
    if (!form) return; 

    const showError = (input, message) => {
        const errorSpan = document.getElementById(`error-${input.id}`);
        if (errorSpan) errorSpan.textContent = message;
        input.classList.add('input-error');
    };

    const clearError = (input) => {
        const errorSpan = document.getElementById(`error-${input.id}`);
        if (errorSpan) errorSpan.textContent = '';
        input.classList.remove('input-error');
    };

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        let isValid = true;

        const name = document.getElementById('order-name-page');
        if (name && name.value.trim().length < 2) {
            showError(name, 'Имя должно содержать минимум 2 символа');
            isValid = false;
        } else if (name) clearError(name);

        const email = document.getElementById('order-email-page');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email && !emailRegex.test(email.value)) {
            showError(email, 'Введите корректный E-mail (например, test@mail.ru)');
            isValid = false;
        } else if (email) clearError(email);

        const phone = document.getElementById('order-phone-page');
        const phoneRegex = /^\+?[0-9\s\-\(\)]{10,18}$/;
        if (phone && !phoneRegex.test(phone.value)) {
            showError(phone, 'Введите корректный номер телефона');
            isValid = false;
        } else if (phone) clearError(phone);

        const agreement = document.getElementById('order-agree-page');
        if (agreement && !agreement.checked) {
            agreement.classList.add('input-error'); 
            isValid = false;
        } else if (agreement) {
            agreement.classList.remove('input-error');
        }

        if (isValid) {
            const successMessage = document.getElementById('success-message');
            if (successMessage) successMessage.showModal();
            form.reset(); 
            form.querySelectorAll('.input-error').forEach(el => el.classList.remove('input-error'));
        }
    });

    const inputs = form.querySelectorAll('input');
    inputs.forEach(input => {
        input.addEventListener('input', () => clearError(input));
    });
};