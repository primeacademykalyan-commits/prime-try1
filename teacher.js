document.addEventListener('DOMContentLoaded', () => {
    // 1. Dynamic Date Display
    const dateDisplay = document.getElementById('display-date');
    if(dateDisplay) {
        const today = new Date();
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        dateDisplay.textContent = today.toLocaleDateString('en-US', options);
    }

    // 2. DYNAMIC ADMIN NOTICE BOARD
    const noticeContainer = document.getElementById('admin-notice-container');
    
    // Pull the notice saved by Admin from browser memory
    const savedNotice = JSON.parse(localStorage.getItem('adminNotice'));
    
    if (noticeContainer && savedNotice && savedNotice.active) {
        noticeContainer.innerHTML = `
            <div class="admin-notice">
                <div class="notice-icon">📢</div>
                <div class="notice-content">
                    <h3>${savedNotice.title}</h3>
                    <p>${savedNotice.message}</p>
                    <div class="notice-meta">Posted by Admin Office • ${savedNotice.datePosted}</div>
                </div>
            </div>
        `;
    } else if (noticeContainer) {
        noticeContainer.innerHTML = `<p style="color: #718096; font-style: italic; padding: 20px;">No new notices from administration.</p>`;
    }

    // 3. Sidebar Mobile Toggle
    const menuToggle = document.getElementById('menu-toggle');
    const sidebar = document.querySelector('.sidebar');
    if (menuToggle && sidebar) {
        menuToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            sidebar.classList.toggle('active');
        });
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