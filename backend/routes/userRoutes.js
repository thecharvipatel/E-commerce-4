import express from 'express';
import User from '../models/userModel.js';
import generateToken from '../utils/generateToken.js';

const router = express.Router();

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });

  if (user && (await user.matchPassword(password))) {
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      isAdmin: user.isAdmin,
      token: generateToken(user._id)
    });
  } else {
    res.status(401).json({ message: 'Invalid email or password' });
  }
});

router.post('/register', async (req, res) => {
  const { name, email, password } = req.body;
  const userExists = await User.findOne({ email });

  if (userExists) {
    return res.status(400).json({ message: 'User already exists' });
  }

  const user = await User.create({
    name,
    email,
    password
  });

  if (user) {
    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      isAdmin: user.isAdmin,
      token: generateToken(user._id)
    });
  } else {
    res.status(400).json({ message: 'Invalid user data' });
  }
});

router.post('/seed', async (req, res) => {
  const adminExists = await User.findOne({ email: 'admin@electro.com' });
  if (adminExists) {
    return res.json({ message: 'Admin already exists' });
  }
  const user = await User.create({
    name: 'Admin User',
    email: 'admin@electro.com',
    password: 'admin123',
    isAdmin: true
  });
  res.status(201).json(user);
});

export default router;
