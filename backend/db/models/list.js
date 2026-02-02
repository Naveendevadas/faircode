const mongoose = require('mongoose')

const listScheema = new mongoose.Schema({
    list : String,
})
module.exports = mongoose.model("listScheema", listScheema)