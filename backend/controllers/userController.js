const User = require('../models/User');

exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    res.status(200).json(user);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    const { name, email, phone, avatar, preferredLanguage } = req.body;
    
    const updateData = { name, email, phone, avatar };
    if (preferredLanguage) {
      updateData.preferredLanguage = preferredLanguage;
    }
    
    const user = await User.findByIdAndUpdate(
      req.user._id,
      updateData,
      { new: true, runValidators: true }
    );
    
    res.status(200).json(user);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.updatePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    
    const user = await User.findById(req.user._id).select('+password');
    
    const isMatch = await user.comparePassword(currentPassword);
    if (!isMatch) {
      return res.status(400).json({ message: 'Current password is incorrect' });
    }
    
    user.password = newPassword;
    await user.save();
    
    res.status(200).json({ message: 'Password updated successfully' });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.updateLanguage = async (req, res) => {
  try {
    const { language } = req.body;
    
    if (!['en', 'hi', 'ja'].includes(language)) {
      return res.status(400).json({ message: 'Invalid language' });
    }
    
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { preferredLanguage: language },
      { new: true }
    );
    
    res.status(200).json({ preferredLanguage: user.preferredLanguage });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Made with Bob
