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

    let dayOfWeek = ( ( (CC/4) -2*CC-1) + ((5*YY/4) ) + ((26*(MM+1)/10)) + DD ) % 7;

    const dayIndex = Math.floor(Math.abs(dayOfWeek));

    const maleNames = ["Kwasi", "Kwadwo", "Kwabena", "Kwaku", "Yaw", "Kofi", "Kwame"];
    const femaleNames = ["Akosua", "Adwoa", "Abenaa", "Akua", "Yaa", "Afua", "Ama"];
    const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

    let akanName = (gender === "male") ? maleNames[dayIndex] : femaleNames[dayIndex];

    const resultDiv = document.getElementById('result');
    resultDiv.innerHTML = `You were born on a <span>${days[dayIndex]}</span>.<br> Your Akan name is <strong>${akanName}</strong>!`;

    setTimeout(() => {
        document.getElementById('akanForm').reset();
    }, 5000);
});