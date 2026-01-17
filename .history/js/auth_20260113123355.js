// auth.js
export function register() {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const role = document.getElementById('role').value;

    if (!email || !password) {
        alert('Please fill all fields');
        return;
    }

    // Save user details in localStorage (for demo purposes)
    const users = JSON.parse(localStorage.getItem('users')) || [];
    users.push({ email, password, role });
    localStorage.setItem('users', JSON.stringify(users));

    alert('Registration successful!');

    // Redirect based on role
    if (role === 'driver') {
        window.location.href = 'driver.html';
    } else {
        window.location.href = 'user.html';
    }
}
