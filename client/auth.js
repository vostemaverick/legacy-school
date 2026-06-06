const apiBase = '';

const showMessage = (element, message) => {
  element.textContent = message;
  element.classList.add('alert');
};

const loginForm = document.getElementById('login-form');
if (loginForm) {
  const loginError = document.getElementById('login-error');
  loginForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    loginError.textContent = '';
    const email = event.target.email.value.trim();
    const password = event.target.password.value.trim();

    try {
      const response = await fetch(`${apiBase}/login`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({ email, password })
      });
      const data = await response.json();
      if (!response.ok) {
        showMessage(loginError, data.message || 'Login failed.');
        return;
      }
      const role = data.role || 'dashboard';
      window.location.href = `dashboard.html?role=${encodeURIComponent(role)}`;
    } catch (error) {
      showMessage(loginError, 'Unable to reach server. Start the backend and try again.');
    }
  });
}

const registerForm = document.getElementById('register-form');
if (registerForm) {
  const registerError = document.getElementById('register-error');
  const registerSuccess = document.getElementById('register-success');

  registerForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    registerError.textContent = '';
    registerError.style.display = 'none';
    registerSuccess.textContent = '';
    registerSuccess.style.display = 'none';
    const name = event.target.name.value.trim();
    const email = event.target.email.value.trim();
    const password = event.target.password.value.trim();
    const role = event.target.role.value;

    try {
      const response = await fetch(`${apiBase}/register`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({ name, email, password, role })
      });
      const data = await response.json();
      if (!response.ok) {
        registerError.style.display = 'block';
        showMessage(registerError, data.message || 'Registration failed.');
        return;
      }
      registerSuccess.style.display = 'block';
      registerSuccess.textContent = data.message || 'Registration successful. Please sign in.';
      event.target.reset();
    } catch (error) {
      registerError.style.display = 'block';
      showMessage(registerError, 'Unable to reach server. Start the backend and try again.');
    }
  });
}

const dashboardMessage = document.getElementById('dashboard-message');
const roleLink = document.getElementById('role-link');
const roleDescription = document.getElementById('role-description');
if (dashboardMessage && roleLink && roleDescription) {
  const params = new URLSearchParams(window.location.search);
  const role = params.get('role');
  const userRole = role ? role.toLowerCase() : 'visitor';
  let roleName = 'Visitor';
  let targetPage = 'login.html';
  let description = 'Please sign in to continue to your dashboard.';

  if (userRole === 'admin') {
    roleName = 'Administrator';
    targetPage = 'admin.html';
    description = 'Manage school users, teachers, and system settings from the admin panel.';
  } else if (userRole === 'teacher') {
    roleName = 'Teacher';
    targetPage = 'teacher.html';
    description = 'Review classes, upload resources, and track student progress.';
  } else if (userRole === 'student') {
    roleName = 'Student';
    targetPage = 'student.html';
    description = 'View assignments, grades, and classroom updates to stay on track.';
  }

  dashboardMessage.textContent = `Welcome to your dashboard, ${roleName}.`;
  roleDescription.textContent = description;
  roleLink.textContent = `Go to ${roleName} page`;
  roleLink.href = targetPage;
}
