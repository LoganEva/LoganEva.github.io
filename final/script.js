const buttons = document.querySelectorAll(".number");
const phoneInput = document.querySelector("#phone-number");
const clearButton = document.querySelector("#clear");
const backspaceButton = document.querySelector("#backspace");
const submitButton = document.querySelector("#submit");
const message = document.querySelector("#message");

let phoneNumber = "";

// Add numbers to the input.
buttons.forEach(function (button) {
    button.addEventListener("click", function () {
        if (phoneNumber.length < 10) {
            phoneNumber += button.dataset.number;
            phoneInput.value = phoneNumber;
            message.textContent = "";
        }
    });
});

// Clear the phone number.
clearButton.addEventListener("click", function () {
    phoneNumber = "";
    phoneInput.value = phoneNumber;
    message.textContent = "";
});

// Delete the last number.
backspaceButton.addEventListener("click", function () {
    phoneNumber = phoneNumber.slice(0, -1);
    phoneInput.value = phoneNumber;
    message.textContent = "";
});

// Submit the phone number.
submitButton.addEventListener("click", function () {
    if (phoneNumber.length === 10) {
        window.location.href = "congrats.html";
    } else {
        message.textContent = "Please enter a 10-digit phone number.";
    }
});