// Handle login button click
document.getElementById('loginButton').addEventListener('click', function() {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    // Check if the email exists in localStorage
    const userAccount = JSON.parse(localStorage.getItem('userAccount'));

    if (userAccount && userAccount.email === email) {
        // Redirect to another page or perform login actions here
        alert("Login successful!");
        // window.location.href = "dashboard.html";
    } else {
        // Show error message if email is not registered
        document.getElementById('errorMessage').style.display = 'block';
    }
});