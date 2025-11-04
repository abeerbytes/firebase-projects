document.getElementById("searchInput").addEventListener("keyup", filterTable);

function filterTable() {
  const input = document.getElementById("searchInput");
  const filter = input.value.toLowerCase();
  const table = document.getElementById("myTable");
  const tr = table.getElementsByTagName("tr");

  for (let i = 1; i < tr.length; i++) {
    const tds = tr[i].getElementsByTagName("td");
    let match = false;

    for (let j = 0; j < tds.length; j++) {
      const td = tds[j];
      if (td && td.textContent.toLowerCase().includes(filter)) {
        match = true;
        break;
      }
    }

    tr[i].style.display = match ? "" : "none";
  }
}
