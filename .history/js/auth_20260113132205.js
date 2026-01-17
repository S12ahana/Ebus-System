// auth.js
// Register and Login handling

// Register function
function register() {
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();
    const role = document.getElementById('role')?.value || 'user'; // role exists only on register page

    if (!email || !password) {
        alert('Please fill all fields');
        return;
    }

    // Get existing users from localStorage
    const users = JSON.parse(localStorage.getItem('users')) || [];

    // Check if email already exists
    const exists = users.find(u => u.email === email);
    if (exists) {
        alert('Email already registered. Please login.');
        return;
    }

    users.push({ email, password, role });
    localStorage.setItem('users', JSON.stringify(users));
    alert('Registration successful! Please login.');
    
    // Redirect to login page
    window.location.href = 'index.html';
}

// Login function
function login() {
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();

    if (!email || !password) {
        alert('Please fill all fields');
        return;
    }

    const users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        // Save logged-in user in localStorage
        localStorage.setItem('currentUser', JSON.stringify(user));

        alert('Login successful!');

        // Redirect based on role
        if (user.role === 'driver') {
            window.location.href = 'driver.html';
        } else {
            window.location.href = 'user.html'; // e.g., Search Bus page
        }
    } else {
        alert('Invalid credentials. Please try again.');
    }
}

// Make functions global so HTML can access them
window.register = register;
window.login = login;
