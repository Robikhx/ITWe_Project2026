const printBtn = document.getElementById("printBtn");
const routeFilter = document.getElementById("routeFilter");
const routeCards = document.querySelectorAll(".route-card");
const noResultsMsg = document.getElementById("noResultsMsg");

// Trigger browser print dialog using Paged Media rules
printBtn.addEventListener("click", () => {
    window.print();
});

// Live search filtering across transit cards
routeFilter.addEventListener("input", (event) => {
    const query = event.target.value.toLowerCase().trim();
    let visibleCount = 0;

    for (const card of routeCards) {
        const cardText = card.textContent.toLowerCase();
        const isMatch = cardText.includes(query);

        card.style.display = isMatch ? "" : "none";
        if (isMatch) {
            visibleCount++;
        }
    }

    noResultsMsg.hidden = visibleCount > 0;
});