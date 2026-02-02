import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [list, setList] = useState("");
  const [player, setPlayer] = useState("");
  const [score, setScore] = useState("");
  const [sortBy, setSortBy] = useState("_id");
  const [allData, setAllData] = useState([]);
  const [selectList, setSelectList] = useState("")

  const loadData = async () => {
    try {
      let url = "http://localhost:3001/scores/get"
      if (selectList) {
        url += `?list=${selectList}`
      }

      const response = await fetch(url);
      const data = await response.json();
      setAllData(data);
    } catch (error) {
      console.error("Error loading data:", error);
    }
  };


  useEffect(() => {
    loadData();
  }, [selectList]);

  const sortedData = [...allData].sort((a, b) => {
    switch (sortBy) {
      case "_id":
        return b._id.localeCompare(a._id);
      case "list":
      case "player":
        return (a[sortBy] || "").localeCompare(b[sortBy] || "");
      case "score":
        return b.score - a.score;
      default:
        return 0;
    }
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = {
      list,
      player,
      score: Number(score),
    };

    try {
      await fetch("http://localhost:3001/scores/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      setList("");
      setPlayer("");
      setScore("");
      loadData();
    } catch (error) {
      console.error("Error saving score:", error);
    }
  };

  return (
    <>
      <div className="header">
        <h1>LOCAL GAME SCORE</h1>
      </div>

      {/* FORM */}
      <form onSubmit={handleSubmit}>
        <label>Game</label>
        <select value={list} onChange={(e) => setList(e.target.value)} required>
          <option value="" disabled hidden>
            Select a game
          </option>
          <option value="chess">Chess</option>
          <option value="football">Football</option>
          <option value="cricket">Cricket</option>
          <option value="carrom">Carrom</option>
          <option value="tennies">Tennies</option>
        </select>

        <label>Player</label>
        <input
          placeholder="Enter player name"
          value={player}
          onChange={(e) => setPlayer(e.target.value)}
          required
        />

        <label>Score</label>
        <input
          type="number"
          placeholder="Enter score"
          value={score}
          onChange={(e) => setScore(e.target.value)}
          required
        />

        <button type="submit">Submit</button>
      </form>



      <div className="sort">
        <label>Sort By</label>
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="_id">Id</option>
          <option value="list">Game</option>
          <option value="player">Player</option>
          <option value="score">Score</option>
        </select>
      </div>



      <div className="dom">
        <table>
          <thead>
            <tr>
              <th>Id</th>
              <th>game
                <div className="">
                  <select value={selectList} onChange={(e) => setSelectList(e.target.value)}>
                    <option value="">All data</option>
                    <option value="chess">chess</option>
                    <option value="cricket">cricket</option>
                    <option value="carrom">carrom</option>
                    <option value="football">football</option>
                    <option value="tennies">Tennies</option>
                  </select>
                </div></th>
              <th>Player</th>
              <th>Score</th>
            </tr>
          </thead>
          <tbody>
            {sortedData.map((item) => (
              <tr key={item._id}>
                <td>{item._id}</td>
                <td>{item.list}</td>
                <td>{item.player}</td>
                <td>{item.score}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default App;
