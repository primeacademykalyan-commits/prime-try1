document.addEventListener('DOMContentLoaded', () => {
    // 1. Identify current student from the session
    const studentId = sessionStorage.getItem('currentUserId');
    const studentName = sessionStorage.getItem('currentUserName');

    if (!studentId) {
        window.location.href = 'index.html';
        return;
    }

    const container = document.getElementById('assignments-container');
    // Pull the master homework list saved by teachers
    const hwHistory = JSON.parse(localStorage.getItem('primeHWHistory')) || [];

    function renderMyAssignments() {
        if (!container) return;
        
        // 2. Filter: Only show tasks for THIS student or the "Entire Class"
        const myTasks = hwHistory.filter(task => 
            task.assignedTo === studentName || 
            task.assignedTo === "All Students"
        );

        if (myTasks.length === 0) {
            container.innerHTML = '<p style="text-align:center; padding:20px; color:#718096;">No active assignments for you. Great job!</p>';
            return;
        }

        container.innerHTML = myTasks.map(task => `
            <div class="assignment-card">
                <div class="assignment-info">
                    <h4>${task.title}</h4>
                    <p>Subject: <b>${task.subject}</b></p>
                    <p>Due Date: <b>${task.dueDate}</b></p>
                    <div style="margin-top:10px; padding:10px; background:#edf2f7; border-radius:6px;">
                        <p style="font-style:italic; color:#4a5568;">"${task.notes}"</p>
                    </div>
                </div>
            </div>
        `).join('');
    }

    renderMyAssignments();
});