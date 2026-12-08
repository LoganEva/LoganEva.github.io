const keypad = document.querySelector("#keypad");
const buttons = document.querySelectorAll(".number");
const phoneInput = document.querySelector("#phone-number");
const clearButton = document.querySelector("#clear");
const backspaceButton = document.querySelector("#backspace");
const submitButton = document.querySelector("#submit");
const message = document.querySelector("#message");

let phoneNumber = "";
let keypadMoved = false;
let riddleSolved = false;

function scrambleKeypad() {
    let numbers = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

    for (let i = numbers.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));

        let temp = numbers[i];
        numbers[i] = numbers[j];
        numbers[j] = temp;
    }

    buttons.forEach(function (button, index) {
        button.textContent = numbers[index];
        button.dataset.number = numbers[index];
    });
}

function mathProblem() {
    let answer = prompt("Solve this before continuing: 17 x 13");

    while (answer === null || answer.trim() !== "221") {
        alert("Incorrect. Please try again.");
        answer = prompt("What is 17 x 13?");
    }
}

function movingConfirmation() {
    const popup = document.createElement("dialog");

    popup.innerHTML = `
        <h2>Are you sure?</h2>
        <p>Are you sure you entered the correct numbers?</p>
        <button id="confirmYes">Yes</button>
    `;

    popup.style.width = "400px";
    popup.style.height = "300px";

    document.body.appendChild(popup);
    popup.showModal();

    const yesButton = popup.querySelector("#confirmYes");

    let attempts = 0;

    yesButton.addEventListener("mouseover", function () {
        if (attempts < 10) {
            yesButton.style.position = "absolute";
            yesButton.style.left = Math.random() * 300 + "px";
            yesButton.style.top = Math.random() * 200 + "px";

            attempts++;
        }
    });

    yesButton.addEventListener("click", function () {
        popup.close();
        popup.remove();
    });

    popup.addEventListener("cancel", function (event) {
        event.preventDefault();
    });
}

function askRiddle() {
    while (!riddleSolved) {
        let answer = prompt("What has hands but cannot clap?");

        if (answer !== null &&
            (answer.toLowerCase().trim() === "clock" ||
             answer.toLowerCase().trim() === "a clock")) {
            riddleSolved = true;
        } else {
            alert("Incorrect. Try again.");
        }
    }
}

function moveKeypad() {
    const rect = keypad.getBoundingClientRect();
    const padding = 8;

    if (!keypadMoved) {
        const placeholder = document.createElement("div");
        placeholder.style.height = (rect.height + 40) + "px";
        keypad.before(placeholder);

        keypad.style.position = "fixed";
        keypad.style.margin = "0";
        keypad.style.width = rect.width + "px";
        keypad.style.zIndex = "10";

        keypadMoved = true;
    }

    keypad.style.maxWidth = "calc(100vw - 16px)";
    keypad.style.maxHeight = "calc(100vh - 16px)";
    keypad.style.overflow = "auto";

    const maxX = Math.max(0, window.innerWidth - keypad.offsetWidth - padding * 2);
    const maxY = Math.max(0, window.innerHeight - keypad.offsetHeight - padding * 2);
    const submit = submitButton.getBoundingClientRect();

    let x, y;

    // Move the keypad without covering the submit button if possible.
    for (let i = 0; i < 50; i++) {
        x = padding + Math.random() * maxX;
        y = padding + Math.random() * maxY;

        if (x + keypad.offsetWidth <= submit.left ||
            x >= submit.right ||
            y + keypad.offsetHeight <= submit.top ||
            y >= submit.bottom) {
            break;
        }
    }

    keypad.style.left = x + "px";
    keypad.style.top = y + "px";
}

// Format the phone number.
function updatePhoneNumber() {
    let formatted = phoneNumber;

    if (phoneNumber.length > 3) {
        formatted = "(" + phoneNumber.slice(0, 3) + ") "
            + phoneNumber.slice(3, 6);
    }

    if (phoneNumber.length > 6) {
        formatted += "-" + phoneNumber.slice(6);
    }

    phoneInput.value = formatted;
    message.textContent = "";
}

// Add a number and move the keypad.
buttons.forEach(function (button) {
    button.addEventListener("click", function () {
        if (phoneNumber.length < 10) {
            phoneNumber += button.dataset.number;
            updatePhoneNumber();
            if (phoneNumber.length === 2) {
                movingConfirmation();
            }
            else if (phoneNumber.length === 4 && !riddleSolved) {
                askRiddle();
            }
            else if (phoneNumber.length === 6) {
                mathProblem();
            }
            else if (phoneNumber.length >= 8) {
            scrambleKeypad();
        }
        }

        moveKeypad();
    });
});

// Clear the phone number.
clearButton.addEventListener("click", function () {
    phoneNumber = "";
    riddleSolved = false;
    updatePhoneNumber();
});

// Remove the last number.
backspaceButton.addEventListener("click", function () {
    phoneNumber = phoneNumber.slice(0, -1);
    updatePhoneNumber();
});

// Submit the phone number.
submitButton.addEventListener("click", function () {
    if (phoneNumber.length !== 10) {
        message.textContent = "Please enter a 10-digit phone number.";
        return;
    }

    window.location.href = "congrats.html";
});

// Keep the keypad on screen if the window is resized.
window.addEventListener("resize", function () {
    if (keypadMoved && keypad.isConnected) {
        moveKeypad();
    }
});