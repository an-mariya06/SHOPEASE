const express = require("express");

const Product = require("../models/Product");
const User = require("../models/User");
const Cart = require("../models/Cart");

const auth = require("../middleware/authMiddleware");

const router = express.Router();


// HOME PAGE
router.get("/home", auth, async (req, res) => {

    let products = await Product.find();

    if (products.length === 0) {

        await Product.insertMany([
            {
                name: "Laptop",
                price: 50000
            },
            {
                name: "Phone",
                price: 20000
            },
            {
                name: "Headphones",
                price: 3000
            }
        ]);

        products = await Product.find();
    }

    res.render("home", { products });

});


// ADD TO CART
router.get("/add-to-cart/:id", auth, async (req, res) => {

    const product = await Product.findById(req.params.id);

    const existingItem = await Cart.findOne({
        userId: req.user.id,
        productId: product._id
    });

    // UPDATE quantity
    if (existingItem) {

        existingItem.quantity += 1;

        await existingItem.save();

    } else {

        // CREATE new cart item
        await Cart.create({

            userId: req.user.id,

            productId: product._id,

            name: product.name,

            price: product.price,

            quantity: 1

        });
    }

    res.redirect("/cart");

});


// VIEW CART
router.get("/cart", auth, async (req, res) => {

    const cartItems = await Cart.find({
        userId: req.user.id
    });

    res.render("cart", { cart: cartItems });

});


// DELETE ITEM
router.get("/remove/:id", auth, async (req, res) => {

    await Cart.findByIdAndDelete(req.params.id);

    res.redirect("/cart");

});


// INCREASE QUANTITY
router.get("/increase/:id", auth, async (req, res) => {

    const item = await Cart.findById(req.params.id);

    item.quantity += 1;

    await item.save();

    res.redirect("/cart");

});


// DECREASE QUANTITY
router.get("/decrease/:id", auth, async (req, res) => {

    const item = await Cart.findById(req.params.id);

    if (item.quantity > 1) {

        item.quantity -= 1;

        await item.save();

    } else {

        await Cart.findByIdAndDelete(req.params.id);

    }

    res.redirect("/cart");

});

module.exports = router;