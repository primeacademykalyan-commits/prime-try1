document.addEventListener('DOMContentLoaded', () => {
    // 1. DYNAMIC DATA FETCHING
    // We pull the shared user list and filter for "Student" role only
    const allUsers = JSON.parse(localStorage.getItem('primeUsers')) || [];
    
    // Map the Admin's data to the format needed for the attendance toggle
    let students = allUsers
        .filter(user => user.role === "Student")
        .map(s => ({
            id: s.id,
            name: s.name,
            status: "Present" // Default state when loading the register
        }));

    let savedData = localStorage.getItem('primeAttendanceHistory');
    let attendanceHistory = savedData ? JSON.parse(savedData) : [];

    const listBody = document.getElementById('attendance-list');
    const dateInput = document.getElementById('attendance-date');
    const presentLabel = document.getElementById('present-count');
    const absentLabel = document.getElementById('absent-count');
    const historyContainer = document.getElementById('history-container');
    const saveBtn = document.getElementById('save-attendance');
    const btnMark = document.getElementById('btn-mark');
    const btnHistory = document.getElementById('btn-history');
    const sectionMark = document.getElementById('section-mark');
    const sectionHistory = document.getElementById('section-history');

    if (dateInput) dateInput.value = new Date().toISOString().split('T')[0];

    // --- TAB SWITCHING ---
    btnMark.onclick = () => {
        btnMark.classList.add('active'); btnHistory.classList.remove('active');
        sectionMark.classList.remove('hidden'); sectionHistory.classList.add('hidden');
    };

    btnHistory.onclick = () => {
        btnHistory.classList.add('active'); btnMark.classList.remove('active');
        sectionHistory.classList.remove('hidden'); sectionMark.classList.add('hidden');
        renderHistory(); 
    };

    // --- RENDER CURRENT REGISTER ---
    function renderRegisterList() {
        if (!listBody) return;
        listBody.innerHTML = '';
        
        // Handle case where no students exist yet
        if (students.length === 0) {
            listBody.innerHTML = '<tr><td colspan="3" style="text-align:center; padding:20px; color:#718096;">No students found in Admin Roster.</td></tr>';
            return;
        }

        let present = 0, absent = 0;
        students.forEach((student, index) => {
            student.status === "Present" ? present++ : absent++;
            const isPresent = student.status === "Present";
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>#${student.id}</td>
                <td><b>${student.name}</b></td>
                <td><button class="attendance-toggle ${isPresent ? 'toggle-present' : 'toggle-absent'}" data-idx="${index}">${student.status}</button></td>`;
            listBody.appendChild(row);
        });
        
        if(presentLabel) presentLabel.innerText = present; 
        if(absentLabel) absentLabel.innerText = absent;

        document.querySelectorAll('.attendance-toggle').forEach(btn => {
            btn.onclick = () => {
                const idx = btn.dataset.idx;
                students[idx].status = students[idx].status === "Present" ? "Absent" : "Present";
                renderRegisterList();
            };
        });
    }

    // --- SAVE FUNCTIONALITY ---
    if(saveBtn) {
        saveBtn.onclick = () => {
            if (students.length === 0) {
                alert("Cannot save an empty register.");
                return;
            }
            
            const record = { 
                date: dateInput.value, 
                present: students.filter(s => s.status === 'Present').length, 
                absent: students.filter(s => s.status === 'Absent').length,
                detailedList: JSON.parse(JSON.stringify(students)) 
            };
            
            const existingIdx = attendanceHistory.findIndex(r => r.date === record.date);
            if (existingIdx > -1) attendanceHistory[existingIdx] = record;
            else attendanceHistory.unshift(record);
            
            localStorage.setItem('primeAttendanceHistory', JSON.stringify(attendanceHistory));
            alert(`Attendance for ${record.date} Saved!`);
        };
    }

    // --- RENDER HISTORY ---
    function renderHistory() {
        if(!historyContainer) return;
        historyContainer.innerHTML = attendanceHistory.length ? '' : '<p style="text-align:center; padding:20px; color:#718096; border: 1px dashed #cbd5e0; border-radius: 8px;">No records saved yet.</p>';
        
        attendanceHistory.forEach((record, index) => {
            const dateStr = new Date(record.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
            let studentLines = record.detailedList.map(s => `
                <div class="student-history-line">
                    <b>${s.name}</b> <span style="color:#718096; font-size:0.8rem;">(#${s.id})</span>
                    <span class="${s.status === 'Present' ? 'status-present' : 'status-absent'}">${s.status}</span>
                </div>`).join('');

            const card = document.createElement('div');
            card.className = 'history-card';
            card.innerHTML = `
                <div class="history-header" data-index="${index}">
                    <div class="history-summary-left">
                        <div class="history-date">📅 ${dateStr} ▼</div>
                        <div class="history-stats-mini"><span style="color:#2f855a;">${record.present} Present</span> | <span style="color:#c53030;">${record.absent} Absent</span></div>
                    </div>
                    <div class="history-details-right" id="details-${index}">${studentLines}</div>
                </div>`;
            historyContainer.appendChild(card);
        });

        document.querySelectorAll('.history-header').forEach(header => {
            header.onclick = () => document.getElementById(`details-${header.dataset.index}`).classList.toggle('expanded');
        });
    }

    renderRegisterList();

    // Standard Sidebar/Logout logic
    const menuToggle = document.getElementById('menu-toggle');
    const sidebar = document.querySelector('.sidebar');
    if (menuToggle && sidebar) menuToggle.onclick = (e) => { e.stopPropagation(); sidebar.classList.toggle('active'); };

    const logoutBtn = document.querySelector('.logout-btn');
    const modal = document.getElementById('logout-modal');
    if (logoutBtn && modal) {
        logoutBtn.onclick = (e) => { e.preventDefault(); modal.classList.remove('hidden'); };
        document.getElementById('cancel-logout').onclick = () => modal.classList.add('hidden');
        document.getElementById('confirm-logout').onclick = () => window.location.href = 'index.html';
    }
});