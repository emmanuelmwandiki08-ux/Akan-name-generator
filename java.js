document.getElementById('akanForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const dateInput = document.getElementById('birthday').value;
    const gender = document.querySelector('input[name="gender"]:checked')?.value;

    if (!dateInput || !gender) {
        alert("Please fill in all fields correctly.");
        return;
    }

    const birthDate = new Date(dateInput);
    const DD = birthDate.getDate();
    const MM = birthDate.getMonth() + 1; 
    const year = birthDate.getFullYear();