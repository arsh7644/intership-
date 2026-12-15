document.getElementById('loginForm').addEventListener('submit', function (e) {
    e.preventDefault();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return;
    }

    if (password.length < 8) {
        alert("Password must be at least 8 characters long.");
        return;
    }

    // Check against registered/updated user data in localStorage
    const storedUser = JSON.parse(localStorage.getItem('registeredUser'));

    if (storedUser) {
        // If user registered or changed password, validate against stored credentials
        if (storedUser.email === email && storedUser.password !== password) {
            alert("Incorrect password! Please check your new or registered password.");
            return;
        }
        // If email doesn't match stored one (and it's a strict check, though we can allow demo fallback)
    }

    // Set login session flags
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("userEmail", email);

    alert("Login successful!");
    
    // Redirect to Dashboard
    window.location.href = "../Dashboard/index.html";
});