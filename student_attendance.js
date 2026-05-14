document.addEventListener('DOMContentLoaded', () => {
    const studentId = sessionStorage.getItem('currentUserId');
    const studentName = sessionStorage.getItem('currentUserName');

    if (document.getElementById('student-name-header')) document.getElementById('student-name-header').textContent = studentName;
    if (document.getElementById('student-id-header')) document.getElementById('student-id-header').textContent = studentId;

    const logBody = document.getElementById('student-log');
    const totalNum = document.getElementById('sum-total');
    const presentNum = document.getElementById('sum-present');
    const absentNum = document.getElementById('sum-absent');

    const savedData = localStorage.getItem('primeAttendanceHistory');
    const attendanceHistory = savedData ? JSON.parse(savedData) : [];

    let pCount = 0;
    let aCount = 0;

    if (attendanceHistory.length > 0) {
        if (logBody) logBody.innerHTML = ''; 
        attendanceHistory.forEach(record => {
            // FILTER: Only show entries matching this student's ID
            const myEntry = record.detailedList ? record.detailedList.find(s => s.id === studentId) : null;
            
            if (myEntry) {
                const status = myEntry.status;
                status === "Present" ? pCount++ : aCount++;

                const row = document.createElement('tr');
                row.innerHTML = `
                    <td><b>${record.date}</b></td>
                    <td>Regular Session</td>
                    <td style="color: ${status === 'Present' ? '#2f855a' : '#c53030'}; font-weight: bold;">${status}</td>`;
                logBody.appendChild(row);
            }
        });

        if (totalNum) totalNum.textContent = pCount + aCount;
        if (presentNum) presentNum.textContent = pCount;
        if (absentNum) absentNum.textContent = aCount;
    }
    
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
        cancelBtn.addEventListener('click', () => modal.classList.add('hidden'));
    }

    if (confirmBtn) {
        confirmBtn.addEventListener('click', () => window.location.href = 'index.html');
    }
}); 

