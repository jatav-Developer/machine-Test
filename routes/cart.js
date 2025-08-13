const express = require('express');
const Cart = require('../models/Cart');

const router = express.Router();

// Add Product to cart
router.post('/', async (req, res) => {
    const { productId } = req.body;
    const userId = req.userId; 
    const item = new Cart({ userId, product: productId });
    await item.save();
    res.json({ message: 'Added to cart' });
});

// Fetch Product to cart
router.get('/', async (req, res) => {
    const userId = req.userId;
    const cart = await Cart.find({ userId }).populate('product');
    res.render('cart', { cart });
});    

module.exports = router;