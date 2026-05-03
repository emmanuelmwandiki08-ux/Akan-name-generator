document.getElementById('akanForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const dateInput = document.getElementById('birthday').value;
    const gender = document.querySelector('input[name="gender"]:checked')?.value;

    if (!dateInput || !gender) {
        alert("Please fill in all fields correctly.");
        return;
    }