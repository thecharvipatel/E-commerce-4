import express from 'express';
import Product from '../models/productModel.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', async (req, res) => {
  const products = await Product.find({});
  res.json(products);
});

router.get('/:id', async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (product) {
    res.json(product);
  } else {
    res.status(404).json({ message: 'Product not found' });
  }
});

router.post('/', protect, admin, async (req, res) => {
  const { name, price, description, image, countInStock, category } = req.body;
  const product = new Product({
    name: name || 'Sample name',
    price: price || 0,
    category: category || 'Sample category',
    user: req.user._id,
    image: image || '/images/sample.jpg',
    description: description || 'Sample description',
    countInStock: countInStock || 0
  });

  const createdProduct = await product.save();
  res.status(201).json(createdProduct);
});

export default router;
