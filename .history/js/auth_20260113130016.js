// auth.js
// auth.js
// No need to export unless used elsewhere
function register() {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const role = document.getElementById('role').value;

    if (!email || !password) {
        alert('Please fill all fields');
        return;
    }

    const users = JSON.parse(localStorage.getItem('users')) || [];
    users.push({ email, password, role });
    localStorage.setItem('users', JSON.stringify(users));

    alert('Registration successful!');

    if (role === 'driver') {
        window.location.href = 'driver.html';
    } else {
        window.location.href = 'user.html';
    }
}

// Attach event listener after DOM loads
document.getElementById('registerBtn').addEventListener('click', register);
