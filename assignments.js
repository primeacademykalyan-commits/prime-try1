document.addEventListener('DOMContentLoaded', () => {
    // 1. Identify User Identity from Session
    const studentName = sessionStorage.getItem('currentUserName');
    const currentId = sessionStorage.getItem('currentUserId');
    
    // 2. Fetch shared Roster and Assignments from LocalStorage
    const allUsers = JSON.parse(localStorage.getItem('primeUsers')) || [];
    let assignments = JSON.parse(localStorage.getItem('primeHWHistory')) || [];
    
    // 3. Determine Role and Filter Students
    const isStudent = allUsers.find(u => u.id === currentId)?.role === "Student";
    const activeStudents = allUsers.filter(user => user.role === "Student");

    const form = document.getElementById('assignment-form');
    const container = document.getElementById('assignments-container');
    const studentSelect = document.getElementById('assign-student');

    // 4. POPULATE DROPDOWN (For Teachers)
    if (studentSelect) {
        // Keep the default "Entire Class" option
        studentSelect.innerHTML = '<option value="All Students">Entire Class (All Students)</option>';
        
        // Add each student from the Admin's Roster to the dropdown
        activeStudents.forEach(student => {
            const option = document.createElement('option');
            option.value = student.name;
            option.textContent = `${student.name} (#${student.id})`;
            studentSelect.appendChild(option);
        });
    }

    // 5. RENDER ASSIGNMENT LIST
    function renderAssignments() {
        if (!container) return;
        container.innerHTML = '';

        let filteredTasks = assignments;
        if (isStudent) {
            // Students only see tasks assigned specifically to them or the whole class
            filteredTasks = assignments.filter(task => 
                task.assignedTo === studentName || task.assignedTo === "All Students"
            );
        }

        if (filteredTasks.length === 0) {
            container.innerHTML = '<p style="color: #718096; text-align: center; padding: 20px;">No active assignments.</p>';
            return;
        }

        filteredTasks.forEach(task => {
            const card = document.createElement('div');
            card.className = 'assignment-card';
            card.innerHTML = `
                <div class="assignment-info">
                    <h4>${task.title}</h4>
                    <p>Due: <b>${task.dueDate}</b></p>
                    <span class="badge badge-student">👤 ${task.assignedTo}</span>
                    <p style="margin-top:10px;">"${task.notes}"</p>
                </div>
                ${!isStudent ? `<button class="delete-btn" onclick="deleteAssignment(${task.id})">Delete</button>` : ''}`;
            container.appendChild(card);
        });
    }

    // 6. HANDLE FORM SUBMISSION (For Teachers)
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const newAssignment = {
                id: Date.now(),
                title: document.getElementById('assign-title').value,
                subject: document.getElementById('assign-subject').value,
                assignedTo: document.getElementById('assign-student').value, 
                dueDate: document.getElementById('assign-date').value,
                notes: document.getElementById('assign-notes').value || "No additional instructions."
            };

            assignments.unshift(newAssignment); 
            localStorage.setItem('primeHWHistory', JSON.stringify(assignments)); // Save to shared storage
            renderAssignments();
            form.reset();
        });
    }

    // 7. HANDLE DELETION
    window.deleteAssignment = (id) => {
        assignments = assignments.filter(task => task.id !== id);
        localStorage.setItem('primeHWHistory', JSON.stringify(assignments));
        renderAssignments();
    };

    renderAssignments();
});