import { User } from '../models/index.js';

export const userByID = async (req, res, next, id) => {
  try {
    const user = await User.findByPk(id);
    if (!user) return res.status(400).json({ error: 'User not found' });
    req.profile = user;
    next();
  } catch (err) {
    return res.status(400).json({ error: 'Could not retrieve user' });
  }
};

export const create = async (req, res) => {
  try {
    const user = await User.create(req.body);
    res.status(200).json({ message: 'Successfully signed up!' });
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
};

export const list = async (req, res) => {
  try {
    const users = await User.findAll({
      attributes: ['id', 'name', 'email', 'updatedAt', 'createdAt']
    });
    res.json(users);
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
};

export const read = (req, res) => {
  req.profile.hashed_password = undefined;
  req.profile.salt = undefined;
  return res.json(req.profile);
};

export const update = async (req, res) => {
  try {
    const user = req.profile;
    await user.update(req.body);
    user.hashed_password = undefined;
    user.salt = undefined;
    res.json(user);
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
};

export const remove = async (req, res) => {
  try {
    const user = req.profile;
    await user.destroy();
    user.hashed_password = undefined;
    user.salt = undefined;
    res.json(user);
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
};
