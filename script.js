// script.js

// Function to load text from local storage
function loadText() {
    const storedText = localStorage.getItem('editableText');
    if (storedText) {
        document.getElementById('editableArea').value = storedText;
    }
}

// Function to save text to local storage
function saveText() {
    const text = document.getElementById('editableArea').value;
    localStorage.setItem('editableText', text);
}

// Event listener for saving text
document.getElementById('saveButton').addEventListener('click', saveText);

// Load text on page load
window.onload = loadText;