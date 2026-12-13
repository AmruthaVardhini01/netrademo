
// Digital Clock
function updateClock() {
    const clock = document.getElementById("clock");

    if (clock) {
        clock.textContent = new Date().toLocaleTimeString();
    }
}

updateClock();
setInterval(updateClock, 1000);


// Fleet Table Search
const roverSearch = document.getElementById("roverSearch");
const roverTable = document.getElementById("roverTable");

if (roverSearch && roverTable) {

    const rows = roverTable.querySelectorAll("tr");

    // Search rover by ID or zone
    roverSearch.addEventListener("input", function () {

        const searchValue = roverSearch.value.toLowerCase();

        rows.forEach(function (row) {

            const rowData = row.textContent.toLowerCase();

            if (rowData.includes(searchValue)) {
                row.style.display = "";
            } else {
                row.style.display = "none";
            }

        });

    });


    // Automatically select rover when mouse moves over it
    rows.forEach(function (row) {

        row.addEventListener("mouseenter", function () {

            rows.forEach(function (r) {
                r.classList.remove("selected-rover");
            });

            row.classList.add("selected-rover");

        });

    });

}
