const mongoose = require('mongoose');

const ScoreSchema = new mongoose.Schema(
  {
    id:{
      type:Number
    },
    list: {
      type: String,
      required: true,
    },
    player: {
      type: String,
      required: true,
    },
    score: {
      type: Number,
      required: true,
      min: 0,
    },
  },
);

module.exports = mongoose.model('Score', ScoreSchema);
