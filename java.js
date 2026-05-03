document.getElementById('akanForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const dateInput = document.getElementById('birthday').value;
    const gender = document.querySelector('input[name="gender"]:checked')?.value;