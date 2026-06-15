const User = require('../models/User');
const Subscription = require('../models/Subscription');
const Invoice = require('../models/Invoice');

// @desc    Get all users (Admin only)
// @route   GET /api/users
// @access  Private/Admin
const getUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single user by ID
// @route   GET /api/users/:id
// @access  Private/Admin
const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update user details. Admins can edit anything (incl. role).
//          Managers can edit name/company/plan for 'user'-role accounts only,
//          and cannot change roles.
// @route   PUT /api/users/:id
// @access  Private/Admin/Manager
const updateUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    if (req.user.role === 'manager') {
      if (user.role !== 'user') {
        return res.status(403).json({ message: 'Managers can only edit standard user accounts' });
      }
      if (req.body.role && req.body.role !== user.role) {
        return res.status(403).json({ message: 'Managers cannot change user roles' });
      }
    }

    user.name = req.body.name || user.name;
    user.company = req.body.company ?? user.company;
    user.plan = req.body.plan || user.plan;

    // Only admins can change roles
    if (req.user.role === 'admin' && req.body.role) {
      user.role = req.body.role;
    }

    const updatedUser = await user.save();
    res.json({
      _id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      role: updatedUser.role,
      company: updatedUser.company,
      plan: updatedUser.plan,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete user (Admin: anyone except self; Manager: only 'user' role accounts)
// @route   DELETE /api/users/:id
// @access  Private/Admin/Manager
const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    // Prevent self-deletion
    if (user._id.toString() === req.user._id.toString()) {
      return res.status(400).json({ message: 'You cannot remove your own account' });
    }

    // Managers can only remove accounts with role 'user'
    if (req.user.role === 'manager' && user.role !== 'user') {
      return res.status(403).json({ message: 'Managers can only remove standard user accounts' });
    }

    await Subscription.deleteOne({ user: user._id });
    await Invoice.deleteMany({ user: user._id });
    await user.deleteOne();
    res.json({ message: 'User removed successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update own profile
// @route   PUT /api/users/profile
// @access  Private
const updateProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    user.name = req.body.name || user.name;
    user.company = req.body.company || user.company;
    if (req.body.password) {
      if (req.body.password.length < 6) {
        return res.status(400).json({ message: 'Password must be at least 6 characters' });
      }
      user.password = req.body.password;
    }

    const updatedUser = await user.save();
    res.json({
      _id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      role: updatedUser.role,
      company: updatedUser.company,
      plan: updatedUser.plan,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getUsers, getUserById, updateUser, deleteUser, updateProfile };
