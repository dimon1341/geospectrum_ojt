const mongoose = require("mongoose");

const Schema = mongoose.Schema;

const sampleSchema = new Schema({
    "name": {type: String},
    "year": {type: String}, 
    "course": {type: String},
    "message": {type: String} 
})

const Sample = mongoose.model("sample", sampleSchema);

module.exports = Sample;