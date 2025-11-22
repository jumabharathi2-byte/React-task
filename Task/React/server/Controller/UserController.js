
// server/controller/userController.js
const User = require("../Model/UserModel");

// POST: Create user
const createUser = async (req, res) => {
  try {
    const newUser = new User(req.body);
    await newUser.save();
    res.status(201).json({ message: "User added successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET: Get all users
const getUsers = async (req, res) => {
  try {
    const users = await User.find({}, { password: 0 }); // hide password
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 🟡 PUT: Update user by ID
const updateUser = async (req, res) => {
  try {
    const { id } = req.params; // get id from URL
    const updatedUser = await User.findByIdAndUpdate(id, req.body, { new: true });
    if (!updatedUser) return res.status(404).json({ message: "User not found" });
    res.json({ message: "User updated successfully", user: updatedUser });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 🔴 DELETE: Delete user by ID
const deleteUser = async (req, res) => {
  try {
    const { id } = req.params; // get id from URL
    const deletedUser = await User.findByIdAndDelete(id);
    if (!deletedUser) return res.status(404).json({ message: "User not found" });
    res.json({ message: "User deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { createUser, getUsers, updateUser, deleteUser };
