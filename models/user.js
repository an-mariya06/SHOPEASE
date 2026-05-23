const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    username: String,
    email: String,
    password: String,
    cart: [
        {
            name: String,
            price: Number
        }
    ]
});

module.exports = mongoose.model("User", userSchema);