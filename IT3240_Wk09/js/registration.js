/**
 * Form validation configuration and setup
 * This script handles form validation for the registration form
 * including password matching and comprehensive error messaging
 */

/**
 * Configures form validation event handlers and prevents default form submission
 * Sets up click event listener for submit button to trigger validation
 */
const configureFormValidation = function() {
    // Prevent default form submission behavior - keep user on same page
    document.getElementsByTagName("form").item(0).onsubmit = function(event) {
        event.preventDefault();
        return false;
    }
    
    // Get submit button element and attach click event listener
    const submitButton = document.getElementById("reg-submit-button");
    submitButton.addEventListener("click", function(event) {
        // Prevent form submission
        event.preventDefault();
        
        // Clear any previous error styling and messages
        clearAllErrors();
        
        // Get form element for validation
        const form = document.getElementById("reg-form");
        
        // Get result message div to display validation results
        const resultMessageDiv = document.getElementById("reg-result-message");
        
        // Validate all form fields and collect errors
        const validationResults = validateAllFields();
        
        // Check password matching separately
        const passwordValid = checkPassword();
        
        // Determine if entire form is valid
        const formIsValid = validationResults.isValid && passwordValid;
        
        if (formIsValid) {
            // Form is completely valid - show success message
            resultMessageDiv.innerHTML = "Registration form is valid and ready for submission!";
            resultMessageDiv.className = "success-message";
            resultMessageDiv.style.display = "block";
            
            // Clear any error styling from fields
            clearAllFieldErrors();
        } else {
            // Form has errors - show error message and focus first invalid field
            resultMessageDiv.innerHTML = "Please correct the errors above and try again.";
            resultMessageDiv.className = "error-message-main";
            resultMessageDiv.style.display = "block";
            
            // Focus on the first erroneous field for better user experience
            if (validationResults.firstInvalidField) {
                validationResults.firstInvalidField.focus();
                // Add visual highlighting to first invalid field
                validationResults.firstInvalidField.classList.add('field-error');
            }
        }
    });
}

/**
 * Validates all form fields according to their specified formatting requirements
 * Returns object containing validation status and first invalid field reference
 * @returns {Object} Object with isValid boolean and firstInvalidField element
 */
const validateAllFields = function() {
    // Array to store field validation results
    const fields = [
        {
            element: document.getElementById("reg-username-input"),
            errorDiv: document.getElementById("username-error"),
            validate: validateUsername
        },
        {
            element: document.getElementById("reg-first-name-input"),
            errorDiv: document.getElementById("first-name-error"),
            validate: validateRequiredText
        },
        {
            element: document.getElementById("reg-last-name-input"),
            errorDiv: document.getElementById("last-name-error"),
            validate: validateRequiredText
        },
        {
            element: document.getElementById("reg-email-input"),
            errorDiv: document.getElementById("email-error"),
            validate: validateEmail
        },
        {
            element: document.getElementById("reg-phone-input"),
            errorDiv: document.getElementById("phone-error"),
            validate: validatePhone
        },
        {
            element: document.getElementById("reg-password-input"),
            errorDiv: document.getElementById("password-error"),
            validate: validatePasswordField
        }
    ];
    
    let allFieldsValid = true;
    let firstInvalidField = null;
    
    // Validate each field and display appropriate error messages
    fields.forEach(field => {
        const isValid = field.validate(field.element, field.errorDiv);
        if (!isValid) {
            allFieldsValid = false;
            // Store reference to first invalid field for cursor focusing
            if (!firstInvalidField) {
                firstInvalidField = field.element;
            }
            // Add error styling to invalid field
            field.element.classList.add('field-error');
            field.element.classList.remove('field-valid');
        } else {
            // Add valid styling to field
            field.element.classList.remove('field-error');
            field.element.classList.add('field-valid');
        }
    });
    
    return {
        isValid: allFieldsValid,
        firstInvalidField: firstInvalidField
    };
}

/**
 * Validates username field - required, minimum 3 characters, alphanumeric only
 * @param {HTMLElement} element - Input element to validate
 * @param {HTMLElement} errorDiv - Div to display error messages
 * @returns {boolean} True if valid, false if invalid
 */
const validateUsername = function(element, errorDiv) {
    const value = element.value.trim();
    
    // Check if field is empty (required validation)
    if (!value) {
        showError(errorDiv, "Username is required.");
        return false;
    }
    
    // Check minimum length requirement
    if (value.length < 3) {
        showError(errorDiv, "Username must be at least 3 characters long.");
        return false;
    }
    
    // Check alphanumeric pattern
    const alphanumericPattern = /^[A-Za-z0-9]+$/;
    if (!alphanumericPattern.test(value)) {
        showError(errorDiv, "Username must contain only letters and numbers.");
        return false;
    }
    
    hideError(errorDiv);
    return true;
}

/**
 * Validates required text fields (first name, last name)
 * @param {HTMLElement} element - Input element to validate
 * @param {HTMLElement} errorDiv - Div to display error messages
 * @returns {boolean} True if valid, false if invalid
 */
const validateRequiredText = function(element, errorDiv) {
    const value = element.value.trim();
    
    if (!value) {
        const fieldName = element.placeholder.split('(')[0].trim();
        showError(errorDiv, `${fieldName} is required.`);
        return false;
    }
    
    hideError(errorDiv);
    return true;
}

/**
 * Validates email field format
 * @param {HTMLElement} element - Input element to validate
 * @param {HTMLElement} errorDiv - Div to display error messages
 * @returns {boolean} True if valid, false if invalid
 */
const validateEmail = function(element, errorDiv) {
    const value = element.value.trim();
    
    // Check if email is provided (required field)
    if (!value) {
        showError(errorDiv, "Email address is required.");
        return false;
    }
    
    // Use built-in email validation
    if (!element.checkValidity()) {
        showError(errorDiv, "Please enter a valid email address.");
        return false;
    }
    
    hideError(errorDiv);
    return true;
}

/**
 * Validates phone field format (optional field)
 * @param {HTMLElement} element - Input element to validate
 * @param {HTMLElement} errorDiv - Div to display error messages
 * @returns {boolean} True if valid, false if invalid
 */
const validatePhone = function(element, errorDiv) {
    const value = element.value.trim();
    
    // Phone is optional - if empty, it's valid
    if (!value) {
        hideError(errorDiv);
        return true;
    }
    
    // If provided, must match required format
    const phonePattern = /^\([0-9]{3}\) [0-9]{3}-[0-9]{4}$/;
    if (!phonePattern.test(value)) {
        showError(errorDiv, "Phone must be in format (xxx) xxx-xxxx or left empty.");
        return false;
    }
    
    hideError(errorDiv);
    return true;
}

/**
 * Validates password field length requirement
 * @param {HTMLElement} element - Input element to validate
 * @param {HTMLElement} errorDiv - Div to display error messages
 * @returns {boolean} True if valid, false if invalid
 */
const validatePasswordField = function(element, errorDiv) {
    const value = element.value;
    
    if (!value) {
        showError(errorDiv, "Password is required.");
        return false;
    }
    
    if (value.length < 8) {
        showError(errorDiv, "Password must be at least 8 characters long.");
        return false;
    }
    
    hideError(errorDiv);
    return true;
}

/**
 * Validates password fields and checks if they match
 * Displays appropriate error correction messages for password validation
 * @returns {boolean} True if passwords are valid and match, false otherwise
 */
const checkPassword = function() {
    // Get password input elements
    const passwordField = document.getElementById("reg-password-input");
    const verifyPasswordField = document.getElementById("reg-password-verify-input");
    const verifyErrorDiv = document.getElementById("password-verify-error");
    
    // Clear any previous custom validity messages
    passwordField.setCustomValidity("");
    verifyPasswordField.setCustomValidity("");
    
    // Get current password values
    const password = passwordField.value;
    const verifyPassword = verifyPasswordField.value;
    
    // Validate verify password field requirements
    if (!verifyPassword) {
        showError(verifyErrorDiv, "Password verification is required.");
        verifyPasswordField.setCustomValidity("Password verification is required.");
        return false;
    }
    
    if (verifyPassword.length < 8) {
        showError(verifyErrorDiv, "Password verification must be at least 8 characters long.");
        verifyPasswordField.setCustomValidity("Password verification must be at least 8 characters long.");
        return false;
    }
    
    // Check if passwords match using strict equality
    if (password !== verifyPassword) {
        showError(verifyErrorDiv, "Passwords do not match. Please enter the same password in both fields.");
        verifyPasswordField.setCustomValidity("Passwords do not match. Please enter the same password in both fields.");
        return false;
    }
    
    // Passwords are valid and match
    hideError(verifyErrorDiv);
    verifyPasswordField.setCustomValidity("");
    return true;
}

/**
 * Displays error message in specified div element
 * @param {HTMLElement} errorDiv - Div element to show error in
 * @param {string} message - Error message to display
 */
const showError = function(errorDiv, message) {
    errorDiv.textContent = message;
    errorDiv.style.display = "block";
}

/**
 * Hides error message in specified div element
 * @param {HTMLElement} errorDiv - Div element to hide error in
 */
const hideError = function(errorDiv) {
    errorDiv.style.display = "none";
    errorDiv.textContent = "";
}

/**
 * Clears all error messages and styling from form
 */
const clearAllErrors = function() {
    // Clear all error message divs
    const errorDivs = document.querySelectorAll('.error-message');
    errorDivs.forEach(div => hideError(div));
    
    // Clear field error styling
    clearAllFieldErrors();
}

/**
 * Removes error and valid styling from all form fields
 */
const clearAllFieldErrors = function() {
    const formFields = document.querySelectorAll('input[type="text"], input[type="email"], input[type="password"]');
    formFields.forEach(field => {
        field.classList.remove('field-error', 'field-valid');
    });
}

/**
 * Event handler called when page has finished loading
 * Initializes form validation configuration
 */
window.onload = () => {
    // Configure form validation when page loads
    configureFormValidation();
}