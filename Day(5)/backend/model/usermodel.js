const mongoose = require("mongoose");

const collegeSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    age: {
        type: Number,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    role: {
        type: String,
        enum: ["student", "faculty"],
        required: true
    }
});

const usermodel = mongoose.model("College", collegeSchema);

module.exports = usermodel;