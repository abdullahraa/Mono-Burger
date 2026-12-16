const category = document.getElementById("category");

if (category) {
    category.addEventListener("change", function() {
        const rows = document.querySelectorAll("#menu tr");

        rows.forEach(function(row) {
            if (category.value === "all") {
                row.hidden = false;
            } else {
                row.hidden = row.dataset.category !== category.value;
            }
        });
    });
}

const form = document.getElementById("contactForm");

if (form) {
    form.addEventListener("submit", function(event) {
        event.preventDefault();
        alert("Thank you! This is a demo form.");
    });
}