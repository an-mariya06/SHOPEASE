const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const User = require("../models/User");

const router = express.Router();


// SIGNUP PAGE
router.get("/signup", (req, res) => {
    res.render("signup");
});


// SIGNUP
router.post("/signup", async (req, res) => {

    const { username, email, password } = req.body;

    // CHECK EXISTING USER
    const existingUser = await User.findOne({ email });

    if (existingUser) {
        return res.send("User already exists");
    }

    // HASH PASSWORD
    const hashedPassword = await bcrypt.hash(password, 10);

    // CREATE USER
    await User.create({
        username,
        email,
        password: hashedPassword
    });

    // SUCCESS MESSAGE
    res.send(`
        <h2>Registration Successful</h2>
        <a href="/login">Go To Login</a>
    `);

});


// LOGIN PAGE
router.get("/login", (req, res) => {
    res.render("login");
});


// LOGIN
router.post("/login", async (req, res) => {

    const { email, password } = req.body;

    // CHECK USER
    const user = await User.findOne({ email });

    // IF USER NOT FOUND
    if (!user) {

        return res.send(`
            <h2>User not found</h2>
            <p>Register first</p>
            <a href="/signup">Go To Signup</a>
        `);

    }

    // PASSWORD CHECK
    const match = await bcrypt.compare(password, user.password);

    if (!match) {
        return res.send("Wrong Password");
    }

    // CREATE TOKEN
    const token = jwt.sign(
        { id: user._id },
        process.env.JWT_SECRET
    );

    res.setHeader("Set-Cookie", `token=${token}`);

    res.redirect("/home");

});


// LOGOUT
router.get("/logout", (req, res) => {

    res.setHeader("Set-Cookie", "token=");

    res.redirect("/login");

});

module.exports = router;