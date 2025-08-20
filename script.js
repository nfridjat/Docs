
function showDocument(docId) {
    document.querySelectorAll('.document-section').forEach(section => {
        section.style.display = 'none';
    });
    document.getElementById(docId).style.display = 'block';
}

function showDashboard() {
    document.querySelectorAll('.document-section').forEach(section => {
        section.style.display = 'none';
    });
    document.getElementById('dashboard').style.display = 'block';
}

function markAsRead(docId) {
    document.getElementById('status-' + docId).textContent = '✅ Consulté';
    document.getElementById('dashboard-' + docId).textContent = '✅ Consulté';
}
