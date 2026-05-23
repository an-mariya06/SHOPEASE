const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const morgan = require("morgan");

dotenv.config();

const app = express();

app.use(express.urlencoded({ extended: true }));

app.use(morgan("dev"));
app.use(express.static('public'));

app.set("view engine", "ejs");

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.use("/", require("./routes/authRoutes"));
app.use("/", require("./routes/productRoutes"));

app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`);
});