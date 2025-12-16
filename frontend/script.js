document.addEventListener("DOMContentLoaded", () => {

  const form = document.getElementById("scoreForm");
  const container = document.getElementById('datacontainer');
  async function Datas() {
    try {
      const response = await fetch('http://localhost:3000/datas');
      const parsed_datas = await response.json();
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
      parsed_datas.forEach(item => {
        table += `
            <tr>
              <td>${item.id}</td>   
              <td>${item.game}</td>
              <td>${item.player}</td>
              <td>${item.score}</td>
            </tr>
          `;
      });
      container.innerHTML = table;

    } catch (error) {
      console.error("Error loading data:", error);
    }
  }
  Datas();


  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:3000/datas");
      const currentData = await response.json();

      const id = currentData.length + 1;
      const game = document.getElementById("game").value;
      const player = document.getElementById("player").value;
      const score = document.getElementById("score").value;

      const data = { id, game, player, score };

      await fetch("http://localhost:3000/save-score", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });

      form.reset();
      Datas();

    } catch (error) {
      console.error("error:", error);
    }
  });


});