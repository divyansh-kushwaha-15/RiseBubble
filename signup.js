document.addEventListener('DOMContentLoaded', () => {
    const signupForm = document.getElementById('signupForm');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirm-password');
    const termsCheckbox = document.getElementById('terms');

    // Error message elements
    const nameError = document.getElementById('name-error');
    const emailError = document.getElementById('email-error');
    const passwordError = document.getElementById('password-error');
    const confirmPasswordError = document.getElementById('confirm-password-error');
    const termsError = document.getElementById('terms-error');

    // Password requirement list items
    const reqLength = document.getElementById('req-length');
    const reqUpper = document.getElementById('req-upper');
    const reqLower = document.getElementById('req-lower');
    const reqNumber = document.getElementById('req-number');
    const reqSpecial = document.getElementById('req-special');

    // Message box elements
    const messageBox = document.getElementById('message-box');
    const messageContent = messageBox.querySelector('.message-content');
    const messageCloseBtn = messageBox.querySelector('.message-close-btn');

    // Helper function to show custom message box
    function showMessage(message, type = 'success') {
        messageContent.textContent = message;
        messageBox.className = `message-box show ${type}`; // Add type class for styling
        // Automatically hide after 5 seconds
        setTimeout(() => {
            hideMessage();
        }, 5000);
    }

    function hideMessage() {
        messageBox.classList.remove('show');
        // Clear message content after transition for accessibility
        setTimeout(() => {
            messageContent.textContent = '';
            messageBox.className = 'message-box'; // Reset class
        }, 400); // Match CSS transition duration
    }

    messageCloseBtn.addEventListener('click', hideMessage);

    // --- Validation Functions ---

    function setError(element, errorElement, message) {
        errorElement.textContent = message;
        element.classList.add('invalid');
        element.setAttribute('aria-invalid', 'true');
    }

    function clearError(element, errorElement) {
        errorElement.textContent = '';
        element.classList.remove('invalid');
        element.setAttribute('aria-invalid', 'false');
    }

    // Validate Full Name
    function validateName() {
        if (nameInput.value.trim() === '') {
            setError(nameInput, nameError, 'Full Name is required.');
            return false;
        } else {
            clearError(nameInput, nameError);
            return true;
        }
    }

    // Validate Email Address
    function validateEmail() {
        const email = emailInput.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email === '') {
            setError(emailInput, emailError, 'Email Address is required.');
            return false;
        } else if (!emailRegex.test(email)) {
            setError(emailInput, emailError, 'Please enter a valid email address.');
            return false;
        } else {
            clearError(emailInput, emailError);
            return true;
        }
    }

    // Validate Password Strength
    function validatePassword() {
        const password = passwordInput.value;
        let isValid = true;

        // Minimum 8 characters
        const lengthValid = password.length >= 8;
        lengthValid ? reqLength.classList.add('valid') : reqLength.classList.remove('valid');
        reqLength.querySelector('i').className = lengthValid ? 'fas fa-circle-check' : 'fas fa-circle-xmark';
        if (!lengthValid) isValid = false;

        // At least one uppercase letter
        const upperValid = /[A-Z]/.test(password);
        upperValid ? reqUpper.classList.add('valid') : reqUpper.classList.remove('valid');
        reqUpper.querySelector('i').className = upperValid ? 'fas fa-circle-check' : 'fas fa-circle-xmark';
        if (!upperValid) isValid = false;

        // At least one lowercase letter
        const lowerValid = /[a-z]/.test(password);
        lowerValid ? reqLower.classList.add('valid') : reqLower.classList.remove('valid');
        reqLower.querySelector('i').className = lowerValid ? 'fas fa-circle-check' : 'fas fa-circle-xmark';
        if (!lowerValid) isValid = false;

        // At least one number
        const numberValid = /[0-9]/.test(password);
        numberValid ? reqNumber.classList.add('valid') : reqNumber.classList.remove('valid');
        reqNumber.querySelector('i').className = numberValid ? 'fas fa-circle-check' : 'fas fa-circle-xmark';
        if (!numberValid) isValid = false;

        // At least one special character
        const specialValid = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password);
        specialValid ? reqSpecial.classList.add('valid') : reqSpecial.classList.remove('valid');
        reqSpecial.querySelector('i').className = specialValid ? 'fas fa-circle-check' : 'fas fa-circle-xmark';
        if (!specialValid) isValid = false;

        if (password === '') {
            setError(passwordInput, passwordError, 'Password is required.');
            return false;
        } else if (!isValid) {
            setError(passwordInput, passwordError, 'Password does not meet all requirements.');
            return false;
        } else {
            clearError(passwordInput, passwordError);
            return true;
        }
    }

    // Validate Confirm Password
    function validateConfirmPassword() {
        if (confirmPasswordInput.value.trim() === '') {
            setError(confirmPasswordInput, confirmPasswordError, 'Confirm Password is required.');
            return false;
        } else if (passwordInput.value !== confirmPasswordInput.value) {
            setError(confirmPasswordInput, confirmPasswordError, 'Passwords do not match.');
            return false;
        } else {
            clearError(confirmPasswordInput, confirmPasswordError);
            return true;
        }
    }

    // Validate Terms and Conditions
    function validateTerms() {
        if (!termsCheckbox.checked) {
            setError(termsCheckbox, termsError, 'You must agree to the Terms and Privacy Policy.');
            return false;
        } else {
            clearError(termsCheckbox, termsError);
            return true;
        }
    }

    // --- Event Listeners for Real-time Validation ---
    nameInput.addEventListener('input', validateName);
    emailInput.addEventListener('input', validateEmail);
    passwordInput.addEventListener('input', validatePassword);
    confirmPasswordInput.addEventListener('input', validateConfirmPassword);
    termsCheckbox.addEventListener('change', validateTerms); // Use 'change' for checkboxes

    // --- Password Visibility Toggle ---
    document.querySelectorAll('.toggle-password').forEach(toggle => {
        toggle.addEventListener('click', () => {
            const targetId = toggle.dataset.target;
            const targetInput = document.getElementById(targetId);
            const icon = toggle.querySelector('i');

            if (targetInput.type === 'password') {
                targetInput.type = 'text';
                icon.classList.remove('fa-eye');
                icon.classList.add('fa-eye-slash');
            } else {
                targetInput.type = 'password';
                icon.classList.remove('fa-eye-slash');
                icon.classList.add('fa-eye');
            }
        });
    });

    // --- Form Submission Handler ---
    signupForm.addEventListener('submit', (event) => {
        event.preventDefault(); // Prevent default form submission

        // Run all validations on submit
        const isNameValid = validateName();
        const isEmailValid = validateEmail();
        const isPasswordValid = validatePassword();
        const isConfirmPasswordValid = validateConfirmPassword();
        const isTermsValid = validateTerms();

        // Check if all fields are valid
        if (isNameValid && isEmailValid && isPasswordValid && isConfirmPasswordValid && isTermsValid) {
            // Simulate successful signup
            console.log('Form Submitted Successfully!');
            console.log('User Data:', {
                name: nameInput.value,
                email: emailInput.value,
                password: passwordInput.value // In a real app, never send raw password like this
            });

            showMessage('Account created successfully! Redirecting...', 'success');

            // Reset the form after successful submission
            signupForm.reset();
            // Clear all errors and validation states
            clearError(nameInput, nameError);
            clearError(emailInput, emailError);
            clearError(passwordInput, passwordError);
            clearError(confirmPasswordInput, confirmPasswordError);
            clearError(termsCheckbox, termsError);
            // Reset password requirements display
            [reqLength, reqUpper, reqLower, reqNumber, reqSpecial].forEach(req => {
                req.classList.remove('valid');
                req.querySelector('i').className = 'fas fa-circle-xmark';
            });

            // In a real application, you would send this data to a server
            // e.g., using fetch() API
            // fetch('/api/signup', {
            //     method: 'POST',
            //     headers: {
            //         'Content-Type': 'application/json'
            //     },
            //     body: JSON.stringify({
            //         name: nameInput.value,
            //         email: emailInput.value,
            //         password: passwordInput.value
            //     })
            // }).then(response => response.json())
            //   .then(data => {
            //       if (data.success) {
            //           showMessage('Account created successfully!', 'success');
            //           signupForm.reset();
            //           // Clear any visual error states
            //       } else {
            //           showMessage(data.message || 'Signup failed. Please try again.', 'error');
            //       }
            //   })
            //   .catch(error => {
            //       console.error('Error during signup:', error);
            //       showMessage('An error occurred. Please try again later.', 'error');
            //   });

        } else {
            // If validation fails, scroll to the first invalid field
            const firstInvalidField = document.querySelector('.invalid');
            if (firstInvalidField) {
                firstInvalidField.focus();
                firstInvalidField.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
            showMessage('Please correct the errors in the form.', 'error');
        }
    });
});