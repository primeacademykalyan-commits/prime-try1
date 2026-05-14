// 1. Global functions for HTML buttons
window.removeUser = function(userId) {
    if(confirm("Are you sure? This user will no longer be able to log in.")) {
        let currentUsers = JSON.parse(localStorage.getItem('primeUsers')) || [];
        currentUsers = currentUsers.filter(u => u.id !== userId);
        localStorage.setItem('primeUsers', JSON.stringify(currentUsers));
        location.reload(); 
    }
};

window.resetUserPassword = function(userId) {
    const newPass = prompt("Enter new password for this user:", "1234");
    if (newPass) {
        let currentUsers = JSON.parse(localStorage.getItem('primeUsers')) || [];
        const userIdx = currentUsers.findIndex(u => u.id === userId);
        if (userIdx > -1) {
            currentUsers[userIdx].password = newPass;
            localStorage.setItem('primeUsers', JSON.stringify(currentUsers));
            alert("Password updated successfully!");
        }
    }
};

// --- NEW: Global function to resolve/delete teacher requests ---
window.resolveRequest = function(index) {
    let messages = JSON.parse(localStorage.getItem('adminInbox')) || [];
    messages.splice(index, 1);
    localStorage.setItem('adminInbox', JSON.stringify(messages));
    renderInbox(); // Refresh the list immediately
};

// --- NEW: Function to display messages in the inbox ---
function renderInbox() {
    const inboxListBody = document.getElementById('admin-inbox-list');
    const messages = JSON.parse(localStorage.getItem('adminInbox')) || [];
    
    if (!inboxListBody) return;
    
    inboxListBody.innerHTML = messages.length ? '' : '<tr><td colspan="4" style="text-align:center; padding:20px; color:#718096;">No support requests found.</td></tr>';

    messages.forEach((msg, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><b>${msg.teacher}</b><br><small>${msg.timestamp}</small></td>
            <td>${msg.type}</td>
            <td>${msg.subject}</td>
            <td>
                <button class="btn-action btn-reset" onclick="alert('Message: ${msg.message}')">View</button>
                <button class="btn-action btn-remove" onclick="resolveRequest(${index})">Resolve</button>
            </td>`;
        inboxListBody.appendChild(row);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    // 2. Default data setup
    const defaultStudents = [
        { id: "101", name: "Rahul Sharma", role: "Student", password: "1234" },
        { id: "102", name: "Ananya Patel", role: "Student", password: "1234" },
        { id: "103", name: "Sahil Khan", role: "Student", password: "1234" },
        { id: "104", name: "Priya Das", role: "Student", password: "1234" },
        { id: "105", name: "Vikram Singh", role: "Student", password: "1234" }
    ];

    if (!localStorage.getItem('primeUsers')) {
        localStorage.setItem('primeUsers', JSON.stringify(defaultStudents));
    }

    const userListBody = document.getElementById('admin-user-list');
    const userForm = document.getElementById('user-form');
    const noticeForm = document.getElementById('notice-form');

    // 3. Render Table Functions
    function renderUserTable() {
        if(!userListBody) return;
        userListBody.innerHTML = '';
        const allUsers = JSON.parse(localStorage.getItem('primeUsers')) || [];
        allUsers.forEach((user) => {
            const row = document.createElement('tr');
            row.innerHTML = `<td>#${user.id}</td><td><b>${user.name}</b></td><td>${user.role}</td><td><button class="btn-action btn-reset" onclick="resetUserPassword('${user.id}')">Reset</button><button class="btn-action btn-remove" onclick="removeUser('${user.id}')">Delete</button></td>`;
            userListBody.appendChild(row);
        });
    }

    // 4. NOTICE BOARD PUBLISHER
    if (noticeForm) {
        noticeForm.onsubmit = (e) => {
            e.preventDefault();
            const noticeData = {
                title: document.getElementById('notice-title').value,
                message: document.getElementById('notice-message').value,
                datePosted: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
                active: true
            };
            localStorage.setItem('adminNotice', JSON.stringify(noticeData));
            alert("Notice Published! Teachers can see it now.");
            noticeForm.reset();
        };
    }

    function renderMasterAttendance() {
        const listContainer = document.getElementById('master-history-list');
        const history = JSON.parse(localStorage.getItem('primeAttendanceHistory')) || [];
        if (!listContainer) return;

        if (history.length === 0) {
            listContainer.innerHTML = '<p style="text-align:center; padding:20px; color:#718096;">No attendance records found.</p>';
            return;
        }

        listContainer.innerHTML = history.map(record => `
            <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:8px; margin-bottom:10px; padding:15px;">
                <div style="display:flex; justify-content:space-between;">
                    <span style="font-weight:bold;">${record.date}</span>
                    <span><span style="color:#2f855a;">${record.present} P</span> | <span style="color:#c53030;">${record.absent} A</span></span>
                </div>
                <div style="font-size:0.8rem; margin-top:5px; color:#4a5568;">
                    ${record.detailedList.map(s => `${s.name}: ${s.status}`).join(' • ')}
                </div>
            </div>
        `).join('');
    }

    // 5. Form Submission (User Enrollment)
    if(userForm) {
        userForm.onsubmit = (e) => {
            e.preventDefault();
            const newUser = {
                id: document.getElementById('user-id').value,
                name: document.getElementById('user-name').value,
                role: document.getElementById('user-role').value,
                password: document.getElementById('user-pass').value
            };
            const currentUsers = JSON.parse(localStorage.getItem('primeUsers')) || [];
            currentUsers.push(newUser);
            localStorage.setItem('primeUsers', JSON.stringify(currentUsers));
            userForm.reset();
            renderUserTable();
        };
    }

    // 6. Tab Switching (Updated to include renderInbox)
    document.querySelectorAll('.tab-link').forEach(link => {
        link.onclick = (e) => {
            e.preventDefault();
            document.querySelectorAll('.tab-link').forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            
            const target = link.getAttribute('data-target');
            document.getElementById('section-dash').classList.add('hidden');
            document.getElementById('section-inbox').classList.add('hidden');
            document.getElementById('section-attendance').classList.add('hidden');
            
            const targetEl = document.getElementById(target);
            if(targetEl) {
                targetEl.classList.remove('hidden');
                if(target === 'section-attendance') renderMasterAttendance();
                if(target === 'section-inbox') renderInbox(); // Refresh inbox on click
            }
        };
    });

    renderUserTable();
});

// 4. Logout Verification Logic
const logoutBtn = document.querySelector('.logout-btn');
const modal = document.getElementById('logout-modal');
const cancelBtn = document.getElementById('cancel-logout');
const confirmBtn = document.getElementById('confirm-logout');

if (logoutBtn && modal) {
    logoutBtn.addEventListener('click', (e) => {
        e.preventDefault();
        modal.classList.remove('hidden');
    });
}

if (cancelBtn) {
    cancelBtn.addEventListener('click', () => {
        modal.classList.add('hidden');
    });
}

if (confirmBtn) {
    confirmBtn.addEventListener('click', () => {
        window.location.href = 'index.html';
    });
}   