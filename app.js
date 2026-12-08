const monthlyButton = document.getElementById("monthly");
const yearlyButton = document.getElementById("yearly");

const prices = document.querySelectorAll(".price");
const units = document.querySelectorAll(".unit");

// Function to change billing period
function setPeriod(period) {

    // Update prices
    prices.forEach(function(price) {
        price.textContent = price.dataset[period];
    });

    // Update billing labels
    units.forEach(function(unit) {
        unit.textContent =
            period === "monthly" ? "per month" : "per year";
    });

    // Update button appearance
    monthlyButton.classList.toggle(
        "active", period === "monthly"
    );

    yearlyButton.classList.toggle(
        "active", period === "yearly"
    );

    // Update accessibility status
    monthlyButton.setAttribute(
        "aria-pressed", String(period === "monthly")
    );

    yearlyButton.setAttribute(
        "aria-pressed", String(period === "yearly")
    );
}

// Monthly button click
monthlyButton.addEventListener("click", function() {
    setPeriod("monthly");
});

// Yearly button click
yearlyButton.addEventListener("click", function() {
    setPeriod("yearly");
});

// Default billing period
setPeriod("monthly");