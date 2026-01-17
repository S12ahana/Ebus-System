// auth.js
// Register and Login handling

// Register function
async function register() {
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const role = document.getElementById("role").value;

    if (!email || !password) {
        alert("Fill all fields");
        return;
    }

    // Firebase does not allow "." in keys
    const userId = email.replace(/\./g, "_");

    try {
        await set(ref(db, "users/" + userId), {
            email: email,
            password: password,
            role: role
        });

        alert("Registered successfully! Please login.");
        window.location.href = "index.html";

    } catch (error) {
        console.error(error);
        alert("Registration failed");
    }
}

window.register = register;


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
