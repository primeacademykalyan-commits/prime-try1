// --- UPDATED contact.js ---
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contact-admin-form');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const requestData = {
                teacher: "Staff Member", // In a real system, you'd pull the logged-in name
                type: document.getElementById('request-type').value,
                subject: document.getElementById('request-subject').value,
                message: document.getElementById('request-message').value,
                timestamp: new Date().toLocaleString()
            };

            const currentInbox = JSON.parse(localStorage.getItem('adminInbox')) || [];
            currentInbox.push(requestData);
            localStorage.setItem('adminInbox', JSON.stringify(currentInbox));

            document.getElementById('success-message').style.display = 'block';
            form.reset();
            setTimeout(() => { document.getElementById('success-message').style.display = 'none'; }, 4000);
        });
    }
});