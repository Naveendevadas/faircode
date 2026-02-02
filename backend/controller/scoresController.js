const Score = require('../db/models/scores');
exports.addGame = async (req, res) => {
  try {
    const { list, player, score } = req.body;

    if (!list || !player || score === undefined) {
      return res.status(400).json({
        message: "list, player, and score are required",
      });
    }

    const newGame = new Score({ list, player, score });
    await newGame.save();

    res.status(201).json({
      message: "Game added successfully",
      data: newGame,
    });
  } catch (error) {
    console.error("Error adding game:", error.message);
    res.status(500).json({ error: error.message });
  }
};

exports.getGame = async (req, res) => {
  try {
    let {list} = req.query;
    let filter={}
    if (list) {
      filter.list=list
    }

    const games = await Score.find(filter).sort({ createdAt: -1 });
    res.status(200).json(games);
  } catch (error) {
    console.error("Error fetching games:", error.message);
    res.status(500).json({ error: error.message });
  }
};
