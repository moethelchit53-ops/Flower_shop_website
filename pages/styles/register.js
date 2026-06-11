// Handle the form submission
document.getElementById('registrationForm').addEventListener('submit', function(event) {
    event.preventDefault();

    // Retrieve user data from form fields
    const firstName = document.getElementById('first-name').value;
    const lastName = document.getElementById('last-name').value;
    const email = document.getElementById('email').value;

    // Store user data in localStorage
    localStorage.setItem(
        'userAccount',
        JSON.stringify({ firstName, lastName, email })
    );

    // Update account info display
    updateAccountInfo();

    // window.location.href = "login.html";
});

// Function to update account information display
function updateAccountInfo() {
    const userAccount = JSON.parse(localStorage.getItem('userAccount'));
    const accountInfoDiv = document.getElementById('accountInfo');
    const logoutButton = document.getElementById('logoutButton');

    if (userAccount) {
        accountInfoDiv.innerText = `Gmail Account: ${userAccount.email}`;
        logoutButton.style.display = 'block';
    } else {
        accountInfoDiv.innerText = `Gmail Account: Not Logged In`;
        logoutButton.style.display = 'none';
    }
}

// Function to handle logout
document.getElementById('logoutButton').addEventListener('click', function() {
    localStorage.removeItem('userAccount');
    updateAccountInfo();
});

// Check if there is an account in localStorage on page load
window.onload = function() {
    updateAccountInfo();
};