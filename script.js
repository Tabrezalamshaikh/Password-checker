
function checkPassword() {

    let password = document.getElementById("password").value;

    let hasLower = /[a-z]/.test(password);
    let hasUpper = /[A-Z]/.test(password);
    let hasNumber = /[0-9]/.test(password);
    let hasSpecial = /[^a-zA-Z0-9]/.test(password);

    let score = 0;

    if (password.length >= 8) score++;
    if (hasLower) score++;
    if (hasUpper) score++;
    if (hasNumber) score++;
    if (hasSpecial) score++;

    updateStrength(score);

    let result = document.getElementById("result");

    if (score <= 2) {
        result.innerText = "Weak Password";
    }
    else if (score <= 4) {
        result.innerText = "Medium Password";
    }
    else {
        result.innerText = "Strong Password";
    }
}


function generatePassword() {

    let chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%";

    let password = "";

    let randomValues = new Uint32Array(12);
    crypto.getRandomValues(randomValues);

    for (let i = 0; i < 12; i++) {
        password += chars[randomValues[i] % chars.length];
    }

    document.getElementById("password").value = password;

    checkPassword();
}


function togglePassword() {

    let input = document.getElementById("password");

    if (input.type === "password") {
        input.type = "text";
    }
    else {
        input.type = "password";
    }

}


function updateStrength(score) {

    let bar = document.getElementById("strength");

    if (score <= 2) {
        bar.style.width = "25%";
        bar.style.background = "red";
    }
    else if (score <= 4) {
        bar.style.width = "60%";
        bar.style.background = "orange";
    }
    else {
        bar.style.width = "100%";
        bar.style.background = "green";
    }

}
