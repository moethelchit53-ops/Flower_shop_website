const confirmButton = document.getElementById("confirm-button");

confirmButton.addEventListener("click", function (event) {
    const amountInput = document.getElementById("amount");
    const bankSelect = document.getElementById("bank-select");
    const accountNumberInput = document.getElementById("account-number");

    if (
        bankSelect.value === "" ||
        accountNumberInput.value.trim() === "" ||
        amountInput.value.trim() === ""
    ) {
        alert("Please fill in all fields.");
        event.preventDefault();
    }
});