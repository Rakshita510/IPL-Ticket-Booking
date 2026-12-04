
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


// Activity 7 and Activity 8
document.addEventListener("DOMContentLoaded", function () {

    // Activity 7: Booking Form Elements
    const matchSelect = document.getElementById("match");
    const standSelect = document.getElementById("stand");
    const quantityInput = document.getElementById("quantity");

    const summaryMatch = document.getElementById("summaryMatch");
    const summaryStand = document.getElementById("summaryStand");
    const summaryQuantity = document.getElementById("summaryQuantity");
    const totalDisplay = document.getElementById("total");

    const prices = {
        General: 500,
        Premium: 1000,
        VIP: 2000
    };

    // Update Booking Summary
    function updateSummary() {
        const selectedMatch = matchSelect.value;
        const selectedStand = standSelect.value;
        const quantity = Math.max(
            1,
            Math.min(10, Number(quantityInput.value) || 1)
        );

        quantityInput.value = quantity;

        const price = prices[selectedStand] || 0;
        const total = price * quantity;

        summaryMatch.textContent = selectedMatch || "Not selected";
        summaryStand.textContent = selectedStand || "Not selected";
        summaryQuantity.textContent = quantity;
        totalDisplay.textContent = "Total: ₹" + total;

        showToast("Booking summary updated!");
    }

    matchSelect.addEventListener("change", updateSummary);
    standSelect.addEventListener("change", updateSummary);
    quantityInput.addEventListener("change", updateSummary);


    // Activity 8: Hamburger Menu
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    menuToggle.addEventListener("click", function () {
        navLinks.classList.toggle("active");

        if (navLinks.classList.contains("active")) {
            menuToggle.textContent = "✕";
        } else {
            menuToggle.textContent = "☰";
        }
    });

    // Close mobile menu after clicking a navigation link
    navLinks.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.classList.remove("active");
            menuToggle.textContent = "☰";
        });
    });


    // Activity 8: Filter Matches by Team
    const teamFilter = document.getElementById("teamFilter");
    const matchContainer = document.getElementById("matchContainer");
    const matchCards = document.querySelectorAll(".match-card");

    teamFilter.addEventListener("change", function () {
        const selectedTeam = teamFilter.value;

        matchCards.forEach(function (card) {
            const teams = card.dataset.teams.split(" ");

            if (selectedTeam === "all" || teams.includes(selectedTeam)) {
                card.style.display = "";
            } else {
                card.style.display = "none";
            }
        });

        showToast("Match filter updated!");
    });


    // Activity 8: Grid View
    const gridView = document.getElementById("gridView");
    const listView = document.getElementById("listView");

    gridView.addEventListener("click", function () {
        matchContainer.classList.remove("list-view");
        showToast("Grid view selected!");
    });


    // Activity 8: List View
    listView.addEventListener("click", function () {
        matchContainer.classList.add("list-view");
        showToast("List view selected!");
    });

});
