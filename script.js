 function updateClock() {
    const clock = document.getElementById("clock");

    if (clock) {
        clock.textContent = new Date().toLocaleTimeString();
    }
}

updateClock();
setInterval(updateClock, 1000);// Fleet Table Search
const roverSearch = document.getElementById("roverSearch");
const roverTable = document.getElementById("roverTable");
if (roverSearch && roverTable) {
    roverSearch.addEventListener("input", function () {
        const searchValue = roverSearch.value.toLowerCase();
        const rows = roverTable.querySelectorAll("tr");
        rows.forEach(function (row) {
            const rowData = row.textContent.toLowerCase();
            if (rowData.includes(searchValue)) {
                row.style.display = "";
            } else {
                row.style.display = "none";
            }
        });
    });
}