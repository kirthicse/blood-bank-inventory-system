document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('login-form');
    const feedback = document.getElementById('login-feedback');

    form.addEventListener('submit', (event) => {
        event.preventDefault(); // Prevent form submission

        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;

        if (validateLogin(username, password)) {
            // Simulate successful login
            window.location.href = 'index.html'; // Redirect to the main page
        } else {
            feedback.textContent = 'Invalid username or password. Please try again.';
        }
    });

    function validateLogin(username, password) {
        // For simplicity, we use hardcoded credentials (username: admin, password: admin123)
        return username === 'likitha234' && password === 'eedf34@';
    }
});
