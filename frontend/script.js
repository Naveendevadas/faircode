document.addEventListener("DOMContentLoaded", () => {

  const form = document.getElementById("scoreForm");
  const container = document.getElementById("datacontainer");
  const sortSelect = document.getElementById("sort");

  let allData = [];

  function renderTable(data) {
    let table = `
      <table>
        <thead>
          <tr>
            <th>Id</th>
            <th>Game</th>
            <th>Player</th>
            <th>Score</th>
          </tr>
        </thead>
        <tbody>
    `;

    data.forEach(item => {
      table += `
        <tr>
          <td>${item.id}</td>
          <td>${item.game}</td>
          <td>${item.player}</td>
          <td>${item.score}</td>
        </tr>
      `;
    });

    table += `
        </tbody>
      </table>
    `;

    container.innerHTML = table;
  }

  async function loadData() {
    try {
      const response = await fetch("http://localhost:3000/datas");
      allData = await response.json();
      renderTable(allData);
    } catch (error) {
      console.error("Error loading data:", error);
    }
  }

  loadData();

  sortSelect.addEventListener("change", () => {
    const sortBy = sortSelect.value;
    let sortedData = [...allData];

    switch (sortBy) {
      case "id":
        sortedData.sort((a, b) => a.id - b.id);
        break;
      // case "game":
      //   sortedData.sort((a, b) => a.game - b.game);
      //   break;
      // case "player":
      //   sortedData.sort((a, b) => a.player - b.player);
      //   break;
      case "game":
      case "player":
        sortedData.sort((a, b) =>
          a[sortBy].localeCompare(b[sortBy])
        );
        break;
      case "score":
        sortedData.sort((a, b) => b.score - a.score);
        break;
    }

    renderTable(sortedData);
  });


form.addEventListener("submit", async (e) => {
  e.preventDefault();

  try {
    const id = allData.length > 0 
        ? Math.max(...allData.map(item => item.id)) + 1 
        : 1;

    const data = {
      id,
      game: document.getElementById("game").value,
      player: document.getElementById("player").value,
      score: Number(document.getElementById("score").value)
    };

    await fetch("http://localhost:3000/save-score", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });

    form.reset();
    loadData(); 
  } catch (error) {
    console.error("Error saving score:", error);
  }
});


});
