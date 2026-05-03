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

    const CC = parseInt(year.toString().slice(0, 2));
    const YY = parseInt(year.toString().slice(2, 4));

    if (DD <= 0 || DD > 31 || MM <= 0 || MM > 12) {
        alert("Invalid Date or Month entered!");
        return;
    }