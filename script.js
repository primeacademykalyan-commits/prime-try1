document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');
    const errorMsg = document.getElementById('error-msg');

    const masterUsers = {
        "admin": { pass: "1234", role: "admin", url: "admin_dash.html", name: "Administrator" },
        "teacher": { pass: "1234", role: "teacher", url: "teacher_dash.html", name: "Kalyan Staff" }
    };

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const userVal = document.getElementById('username').value;
            const passVal = document.getElementById('password').value;
            const savedUsers = JSON.parse(localStorage.getItem('primeUsers')) || [];
            
            let user = masterUsers[userVal];
            let displayName = user ? user.name : "";
            let displayId = userVal;

            if (!user) {
                const found = savedUsers.find(u => u.id === userVal || u.name.toLowerCase() === userVal.toLowerCase());
                if (found) {
                    user = {
                        pass: found.password || "1234",
                        url: found.role === "Teacher" ? "teacher_dash.html" : "student_dash.html"
                    };
                    displayName = found.name;
                    displayId = found.id;
                }
            }

            if (user && user.pass === passVal) {
                // Save specific identity for data filtering
                sessionStorage.setItem('currentUserName', displayName);
                sessionStorage.setItem('currentUserId', displayId);
                window.location.href = user.url; 
            } else {
                errorMsg.classList.remove('hidden');
            }
        });
    }
});