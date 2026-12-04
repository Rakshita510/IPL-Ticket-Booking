
// Activity 5: Toast Notification
function showToast(message) {
    let toast = document.getElementById("toast");

    if (!toast) {
        toast = document.createElement("div");
        toast.id = "toast";
        document.body.appendChild(toast);

        toast.style.position = "fixed";
        toast.style.top = "50%";
        toast.style.left = "50%";
        toast.style.transform = "translate(-50%, -50%)";
        toast.style.background = "#061b49";
        toast.style.color = "white";
        toast.style.padding = "30px 45px";
        toast.style.borderRadius = "15px";
        toast.style.fontSize = "28px";
        toast.style.fontWeight = "bold";
        toast.style.textAlign = "center";
        toast.style.zIndex = "9999";
        toast.style.boxShadow = "0 5px 20px rgba(0,0,0,0.3)";
        toast.style.display = "none";
    }

    toast.textContent = message;
    toast.style.display = "block";

    clearTimeout(window.toastTimer);

    window.toastTimer = setTimeout(function () {
        toast.style.display = "none";
    }, 3000);
}


// Activity 7: Selector Forms and Live Interaction
document.addEventListener("DOMContentLoaded", function () {

    // Select form controls using DOM selectors
    const matchSelect = document.getElementById("match");
    const standSelect = document.getElementById("stand");
    const quantityInput = document.getElementById("quantity");

    // Select Booking Summary elements
    const summaryMatch = document.getElementById("summaryMatch");
    const summaryStand = document.getElementById("summaryStand");
    const summaryQuantity = document.getElementById("summaryQuantity");
    const totalDisplay = document.getElementById("total");

    // Ticket prices
    const prices = {
        General: 500,
        Premium: 1000,
        VIP: 2000
    };

    // Update Booking Summary
    function updateSummary() {

        const selectedMatch = matchSelect.value;
        const selectedStand = standSelect.value;
        const quantity = Math.max(1, Math.min(10, Number(quantityInput.value) || 1));

        quantityInput.value = quantity;

        const price = prices[selectedStand] || 0;
        const total = price * quantity;

        summaryMatch.textContent = selectedMatch || "Not selected";
        summaryStand.textContent = selectedStand || "Not selected";
        summaryQuantity.textContent = quantity;
        totalDisplay.textContent = "Total: ₹" + total;

        showToast("Booking summary updated!");
    }

    // Add change event listeners
    matchSelect.addEventListener("change", updateSummary);
    standSelect.addEventListener("change", updateSummary);
    quantityInput.addEventListener("change", updateSummary);

});
