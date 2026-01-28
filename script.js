// Location data with countries, states, and cities
const locationData = {
    "United States": {
        "California": ["Los Angeles", "San Francisco", "San Diego", "Sacramento"],
        "Texas": ["Houston", "Dallas", "Austin", "San Antonio"],
        "New York": ["New York City", "Buffalo", "Rochester", "Albany"],
        "Florida": ["Miami", "Orlando", "Tampa", "Jacksonville"]
    },
    "India": {
        "Maharashtra": ["Mumbai", "Pune", "Nagpur", "Nashik"],
        "Karnataka": ["Bangalore", "Mysore", "Mangalore", "Hubli"],
        "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai", "Salem"],
        "Delhi": ["New Delhi", "Delhi Cantonment", "Dwarka", "Rohini"]
    },
    "United Kingdom": {
        "England": ["London", "Manchester", "Birmingham", "Liverpool"],
        "Scotland": ["Edinburgh", "Glasgow", "Aberdeen", "Dundee"],
        "Wales": ["Cardiff", "Swansea", "Newport", "Wrexham"],
        "Northern Ireland": ["Belfast", "Derry", "Lisburn", "Newry"]
    },
    "Canada": {
        "Ontario": ["Toronto", "Ottawa", "Mississauga", "Hamilton"],
        "Quebec": ["Montreal", "Quebec City", "Laval", "Gatineau"],
        "British Columbia": ["Vancouver", "Victoria", "Surrey", "Burnaby"],
        "Alberta": ["Calgary", "Edmonton", "Red Deer", "Lethbridge"]
    },
    "Australia": {
        "New South Wales": ["Sydney", "Newcastle", "Wollongong", "Canberra"],
        "Victoria": ["Melbourne", "Geelong", "Ballarat", "Bendigo"],
        "Queensland": ["Brisbane", "Gold Coast", "Cairns", "Townsville"],
        "Western Australia": ["Perth", "Fremantle", "Bunbury", "Albany"]
    }
};

// Disposable email domains to block
const disposableEmailDomains = [
    'tempmail.com', 'throwaway.email', '10minutemail.com', 'guerrillamail.com',
    'mailinator.com', 'trashmail.com', 'fakeinbox.com', 'temp-mail.org',
    'yopmail.com', 'getnada.com', 'maildrop.cc', 'sharklasers.com'
];

// Country phone code mapping
const countryPhoneCodes = {
    "United States": "+1",
    "India": "+91",
    "United Kingdom": "+44",
    "Canada": "+1",
    "Australia": "+61"
};

// Form elements
const form = document.getElementById('registrationForm');
const submitBtn = document.getElementById('submitBtn');
const globalError = document.getElementById('globalError');
const globalErrorText = document.getElementById('globalErrorText');
const successMessage = document.getElementById('successMessage');

// Input elements
const firstName = document.getElementById('firstName');
const lastName = document.getElementById('lastName');
const email = document.getElementById('email');
const phone = document.getElementById('phone');
const age = document.getElementById('age');
const genderInputs = document.querySelectorAll('input[name="gender"]');
const address = document.getElementById('address');
const country = document.getElementById('country');
const state = document.getElementById('state');
const city = document.getElementById('city');
const password = document.getElementById('password');
const confirmPassword = document.getElementById('confirmPassword');
const terms = document.getElementById('terms');

// Password toggle
const togglePassword = document.getElementById('togglePassword');
const toggleConfirmPassword = document.getElementById('toggleConfirmPassword');

// Password strength elements
const strengthFill = document.getElementById('strengthFill');
const strengthText = document.getElementById('strengthText');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    populateCountries();
    attachEventListeners();
});

// Populate countries dropdown
function populateCountries() {
    const countries = Object.keys(locationData);
    countries.forEach(countryName => {
        const option = document.createElement('option');
        option.value = countryName;
        option.textContent = countryName;
        country.appendChild(option);
    });
}

// Attach event listeners
function attachEventListeners() {
    // Real-time validation
    firstName.addEventListener('input', () => validateField(firstName, validateFirstName));
    lastName.addEventListener('input', () => validateField(lastName, validateLastName));
    email.addEventListener('input', () => validateField(email, validateEmail));
    phone.addEventListener('input', () => validateField(phone, validatePhone));
    age.addEventListener('input', () => validateField(age, validateAge));
    genderInputs.forEach(input => input.addEventListener('change', validateGender));
    password.addEventListener('input', () => {
        validateField(password, validatePassword);
        checkPasswordStrength();
        if (confirmPassword.value) {
            validateField(confirmPassword, validateConfirmPassword);
        }
    });
    confirmPassword.addEventListener('input', () => validateField(confirmPassword, validateConfirmPassword));
    terms.addEventListener('change', validateTerms);

    // Location cascading
    country.addEventListener('change', handleCountryChange);
    state.addEventListener('change', handleStateChange);

    // Password toggle
    togglePassword.addEventListener('click', () => togglePasswordVisibility(password, togglePassword));
    toggleConfirmPassword.addEventListener('click', () => togglePasswordVisibility(confirmPassword, toggleConfirmPassword));

    // Form submission
    form.addEventListener('submit', handleSubmit);

    // Validate on blur
    [firstName, lastName, email, phone, age, password, confirmPassword].forEach(input => {
        input.addEventListener('blur', () => validateAllFields());
    });

    // Check form validity on any change
    form.addEventListener('input', checkFormValidity);
    form.addEventListener('change', checkFormValidity);
}

// Validation functions
function validateFirstName() {
    const value = firstName.value.trim();
    if (!value) {
        return { valid: false, message: 'First name is required' };
    }
    if (value.length < 2) {
        return { valid: false, message: 'First name must be at least 2 characters' };
    }
    if (!/^[a-zA-Z\s'-]+$/.test(value)) {
        return { valid: false, message: 'First name can only contain letters' };
    }
    return { valid: true, message: '' };
}

function validateLastName() {
    const value = lastName.value.trim();
    if (!value) {
        return { valid: false, message: 'Last name is required' };
    }
    if (value.length < 2) {
        return { valid: false, message: 'Last name must be at least 2 characters' };
    }
    if (!/^[a-zA-Z\s'-]+$/.test(value)) {
        return { valid: false, message: 'Last name can only contain letters' };
    }
    return { valid: true, message: '' };
}

function validateEmail() {
    const value = email.value.trim();
    if (!value) {
        return { valid: false, message: 'Email is required' };
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) {
        return { valid: false, message: 'Please enter a valid email address' };
    }
    
    const domain = value.split('@')[1];
    if (disposableEmailDomains.includes(domain)) {
        return { valid: false, message: 'Disposable email addresses are not allowed' };
    }
    
    return { valid: true, message: '' };
}

function validatePhone() {
    const value = phone.value.trim();
    if (!value) {
        return { valid: false, message: 'Phone number is required' };
    }
    
    // Remove all non-digit characters for validation
    const digitsOnly = value.replace(/\D/g, '');
    
    if (digitsOnly.length < 10) {
        return { valid: false, message: 'Phone number must be at least 10 digits' };
    }
    
    // If country is selected, validate country code
    if (country.value) {
        const expectedCode = countryPhoneCodes[country.value];
        if (expectedCode && !value.startsWith(expectedCode)) {
            return { valid: false, message: `Phone number must start with ${expectedCode} for ${country.value}` };
        }
    }
    
    return { valid: true, message: '' };
}

function validateAge() {
    const value = age.value;
    if (!value) {
        return { valid: true, message: '' }; // Age is optional
    }
    
    const ageNum = parseInt(value);
    if (isNaN(ageNum) || ageNum < 1 || ageNum > 120) {
        return { valid: false, message: 'Please enter a valid age (1-120)' };
    }
    
    return { valid: true, message: '' };
}

function validateGender() {
    const selected = document.querySelector('input[name="gender"]:checked');
    const errorElement = document.getElementById('genderError');
    
    if (!selected) {
        errorElement.textContent = 'Please select a gender';
        return false;
    }
    
    errorElement.textContent = '';
    return true;
}

function validatePassword() {
    const value = password.value;
    if (!value) {
        return { valid: true, message: '' }; // Password is optional
    }
    
    if (value.length < 8) {
        return { valid: false, message: 'Password must be at least 8 characters' };
    }
    
    return { valid: true, message: '' };
}

function validateConfirmPassword() {
    const value = confirmPassword.value;
    if (!value && !password.value) {
        return { valid: true, message: '' };
    }
    
    if (value !== password.value) {
        return { valid: false, message: 'Passwords do not match' };
    }
    
    return { valid: true, message: '' };
}

function validateTerms() {
    const errorElement = document.getElementById('termsError');
    
    if (!terms.checked) {
        errorElement.textContent = 'You must accept the terms and conditions';
        return false;
    }
    
    errorElement.textContent = '';
    return true;
}

// Generic field validation
function validateField(field, validationFn) {
    const result = validationFn();
    const errorElement = document.getElementById(`${field.id}Error`);
    
    if (!result.valid) {
        field.classList.add('error');
        errorElement.textContent = result.message;
    } else {
        field.classList.remove('error');
        errorElement.textContent = '';
    }
    
    return result.valid;
}

// Validate all fields
function validateAllFields() {
    const validations = [
        validateField(firstName, validateFirstName),
        validateField(lastName, validateLastName),
        validateField(email, validateEmail),
        validateField(phone, validatePhone),
        validateField(age, validateAge),
        validateGender(),
        validateField(password, validatePassword),
        validateField(confirmPassword, validateConfirmPassword),
        validateTerms()
    ];
    
    return validations.every(v => v === true);
}

// Check password strength
function checkPasswordStrength() {
    const value = password.value;
    
    if (!value) {
        strengthFill.className = 'strength-fill';
        strengthText.className = 'strength-text';
        strengthText.textContent = 'Enter password';
        return;
    }
    
    let strength = 0;
    
    // Length
    if (value.length >= 8) strength++;
    if (value.length >= 12) strength++;
    
    // Complexity
    if (/[a-z]/.test(value)) strength++;
    if (/[A-Z]/.test(value)) strength++;
    if (/[0-9]/.test(value)) strength++;
    if (/[^a-zA-Z0-9]/.test(value)) strength++;
    
    if (strength <= 2) {
        strengthFill.className = 'strength-fill weak';
        strengthText.className = 'strength-text weak';
        strengthText.textContent = 'Weak';
    } else if (strength <= 4) {
        strengthFill.className = 'strength-fill medium';
        strengthText.className = 'strength-text medium';
        strengthText.textContent = 'Medium';
    } else {
        strengthFill.className = 'strength-fill strong';
        strengthText.className = 'strength-text strong';
        strengthText.textContent = 'Strong';
    }
}

// Location handling
function handleCountryChange() {
    const selectedCountry = country.value;
    
    // Reset state and city
    state.innerHTML = '<option value="">Select State</option>';
    city.innerHTML = '<option value="">Select City</option>';
    city.disabled = true;
    
    if (selectedCountry && locationData[selectedCountry]) {
        state.disabled = false;
        const states = Object.keys(locationData[selectedCountry]);
        states.forEach(stateName => {
            const option = document.createElement('option');
            option.value = stateName;
            option.textContent = stateName;
            state.appendChild(option);
        });
    } else {
        state.disabled = true;
    }
    
    // Revalidate phone if needed
    if (phone.value) {
        validateField(phone, validatePhone);
    }
}

function handleStateChange() {
    const selectedCountry = country.value;
    const selectedState = state.value;
    
    // Reset city
    city.innerHTML = '<option value="">Select City</option>';
    
    if (selectedCountry && selectedState && locationData[selectedCountry][selectedState]) {
        city.disabled = false;
        const cities = locationData[selectedCountry][selectedState];
        cities.forEach(cityName => {
            const option = document.createElement('option');
            option.value = cityName;
            option.textContent = cityName;
            city.appendChild(option);
        });
    } else {
        city.disabled = true;
    }
}

// Password visibility toggle
function togglePasswordVisibility(input, button) {
    const type = input.type === 'password' ? 'text' : 'password';
    input.type = type;
    
    // Update icon opacity
    button.style.opacity = type === 'text' ? '1' : '0.6';
}

// Check form validity
function checkFormValidity() {
    const requiredFieldsValid = 
        firstName.value.trim() !== '' &&
        lastName.value.trim() !== '' &&
        email.value.trim() !== '' &&
        phone.value.trim() !== '' &&
        document.querySelector('input[name="gender"]:checked') !== null &&
        terms.checked;
    
    // Check if there are any visible errors
    const hasErrors = document.querySelectorAll('.error-message').length > 0 &&
        Array.from(document.querySelectorAll('.error-message')).some(el => el.textContent !== '');
    
    submitBtn.disabled = !requiredFieldsValid || hasErrors;
}

// Show global error
function showGlobalError(message) {
    globalErrorText.textContent = message;
    globalError.classList.remove('hidden');
    globalError.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    
    setTimeout(() => {
        globalError.classList.add('hidden');
    }, 5000);
}

// Show success message
function showSuccess() {
    successMessage.classList.remove('hidden');
    successMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    
    // Hide after 5 seconds
    setTimeout(() => {
        successMessage.classList.add('hidden');
    }, 5000);
}

// Handle form submission
function handleSubmit(e) {
    e.preventDefault();
    
    // Hide previous messages
    globalError.classList.add('hidden');
    successMessage.classList.add('hidden');
    
    // Validate all fields
    const isValid = validateAllFields();
    
    if (!isValid) {
        showGlobalError('Please fix all errors before submitting the form');
        
        // Scroll to first error
        const firstError = document.querySelector('.error');
        if (firstError) {
            firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        return;
    }
    
    // Show loading state
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;
    
    // Collect form data
    const formData = {
        firstName: firstName.value.trim(),
        lastName: lastName.value.trim(),
        email: email.value.trim(),
        phone: phone.value.trim(),
        age: age.value || null,
        gender: document.querySelector('input[name="gender"]:checked').value,
        address: address.value.trim() || null,
        country: country.value || null,
        state: state.value || null,
        city: city.value || null,
        password: password.value || null,
        timestamp: new Date().toISOString()
    };
    
    // Simulate API call
    setTimeout(() => {
        console.log('Form submitted successfully:', formData);
        
        // Store in localStorage for automation testing
        localStorage.setItem('lastRegistration', JSON.stringify(formData));
        
        // Remove loading state
        submitBtn.classList.remove('loading');
        
        // Show success message
        showSuccess();
        
        // Reset form
        form.reset();
        state.disabled = true;
        city.disabled = true;
        strengthFill.className = 'strength-fill';
        strengthText.className = 'strength-text';
        strengthText.textContent = 'Enter password';
        
        // Clear all error states
        document.querySelectorAll('.error').forEach(el => el.classList.remove('error'));
        document.querySelectorAll('.error-message').forEach(el => el.textContent = '');
        
        // Disable submit button again
        submitBtn.disabled = true;
    }, 1500);
}

// Export for testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        validateFirstName,
        validateLastName,
        validateEmail,
        validatePhone,
        validateAge,
        validatePassword,
        validateConfirmPassword
    };
}
