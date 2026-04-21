import { User } from '../models/index.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export const register = async (req, res) => {
  try {
    const { name, email, password, is_shop_keeper } = req.body;
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) return res.status(400).json({ error: 'Email already exists' });

    const salt = await bcrypt.genSalt(10);
    const hashed_password = await bcrypt.hash(password, salt);

    const user = await User.create({ name, email, hashed_password, salt, is_shop_keeper });
    res.status(201).json({ message: 'Successfully signed up!', user: { id: user.id, name: user.name, email: user.email } });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(401).json({ error: 'User with that email does not exist.' });

    const isMatch = await bcrypt.compare(password, user.hashed_password);
    if (!isMatch) return res.status(401).json({ error: 'Email and password do not match.' });

    const token = jwt.sign({ _id: user.id }, process.env.JWT_SECRET || 'secret123');
    res.cookie('t', token, { expire: new Date() + 9999 });

    res.json({ token, user: { id: user.id, name: user.name, email: user.email, is_shop_keeper: user.is_shop_keeper } });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const signout = (req, res) => {
  res.clearCookie('t');
  res.status(200).json({ message: 'Signout success' });
};
