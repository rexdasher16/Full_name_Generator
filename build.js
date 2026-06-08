// Get DOM elements
const firstNameInput = document.getElementById('firstName');
const middleNameInput = document.getElementById('middleName');
const lastNameInput = document.getElementById('lastName');
const generateBtn = document.getElementById('generateBtn');
const clearBtn = document.getElementById('clearBtn');
const copyBtn = document.getElementById('copyBtn');
const fullNameDisplay = document.getElementById('fullNameDisplay');

// Function to generate full name
function generateFullName() {
    const firstName = firstNameInput.value.trim();
    const lastName = lastNameInput.value.trim();
    const middleName = middleNameInput.value.trim();
    
    // Validation: First name and Last name are required
    if (firstName === '') {
        fullNameDisplay.innerHTML = '<span class="placeholder">⚠️ First name is required!</span>';
        copyBtn.disabled = true;
        return false;
    }
    
    if (lastName === '') {
        fullNameDisplay.innerHTML = '<span class="placeholder">⚠️ Last name is required!</span>';
        copyBtn.disabled = true;
        return false;
    }
    
    // Build full name (middle name is optional)
    let fullName = firstName;
    if (middleName !== '') {
        fullName += ' ' + middleName;
    }
    fullName += ' ' + lastName;
    
    // Display the result with a nice animation effect
    fullNameDisplay.innerHTML = `<span style="color: #764ba2;">✨ ${fullName}</span>`;
    copyBtn.disabled = false;
    
    // Optional: Add a success style temporarily
    fullNameDisplay.style.transform = 'scale(1.02)';
    setTimeout(() => {
        fullNameDisplay.style.transform = 'scale(1)';
    }, 200);
    
    return true;
}

// Function to clear all inputs and reset display
function clearAll() {
    firstNameInput.value = '';
    middleNameInput.value = '';
    lastNameInput.value = '';
    fullNameDisplay.innerHTML = '<span class="placeholder">Click generate to see your full name</span>';
    copyBtn.disabled = true;
    
    // Focus back on first name input
    firstNameInput.focus();
    
    // Optional: Add a clear animation
    fullNameDisplay.style.opacity = '0.5';
    setTimeout(() => {
        fullNameDisplay.style.opacity = '1';
    }, 200);
}

// Function to copy full name to clipboard
async function copyToClipboard() {
    const fullNameText = fullNameDisplay.innerText.replace('✨', '').trim();
    
    // Check if there's actual content (not the placeholder or error message)
    if (fullNameText && !fullNameText.includes('required') && fullNameText !== 'Click generate to see your full name') {
        try {
            await navigator.clipboard.writeText(fullNameText);
            
            // Show temporary success feedback
            const originalText = copyBtn.innerHTML;
            copyBtn.innerHTML = '✅ Copied!';
            copyBtn.style.background = '#27ae60';
            
            setTimeout(() => {
                copyBtn.innerHTML = originalText;
                copyBtn.style.background = '#2ecc71';
            }, 2000);
        } catch (err) {
            alert('Failed to copy text. Please try again.');
        }
    } else {
        alert('Generate a full name first before copying!');
    }
}

// Function to handle keyboard events (Enter key)
function handleKeyPress(event) {
    if (event.key === 'Enter') {
        event.preventDefault();
        generateFullName();
    }
}

// Add event listeners
generateBtn.addEventListener('click', generateFullName);
clearBtn.addEventListener('click', clearAll);
copyBtn.addEventListener('click', copyToClipboard);

// Add keyboard listeners to all input fields
firstNameInput.addEventListener('keypress', handleKeyPress);
middleNameInput.addEventListener('keypress', handleKeyPress);
lastNameInput.addEventListener('keypress', handleKeyPress);

// Optional: Add real-time validation styling
function validateInputs() {
    if (firstNameInput.value.trim() !== '' && lastNameInput.value.trim() !== '') {
        generateBtn.style.opacity = '1';
    }
}

firstNameInput.addEventListener('input', validateInputs);
lastNameInput.addEventListener('input', validateInputs);

// Auto-focus on first name when page loads
window.addEventListener('load', () => {
    firstNameInput.focus();
    console.log('Full Name Generator ready! - NH-Tech SIWES Project');
});