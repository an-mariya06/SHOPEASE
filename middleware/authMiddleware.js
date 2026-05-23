const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
    const token = req.headers.cookie?.split("=")[1];

    if (!token) {
        return res.redirect("/login");
    }

    try {
        const verified = jwt.verify(token, process.env.JWT_SECRET);
        req.user = verified;
        next();
    } catch (err) {
        res.redirect("/login");
    }
};