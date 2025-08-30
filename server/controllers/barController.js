const axios = require('axios');

exports.getBars = async (req, res) => {
  try {
    // Use Yelp API or placeholder
    res.json({ bars: [] });
  } catch (err) {
    res.status(500).json({ message: 'Server Error' });
  }
};

exports.addUserToBar = async (req, res) => {
  res.json({ message: 'User added to bar' });
};

exports.removeUserFromBar = async (req, res) => {
  res.json({ message: 'User removed from bar' });
};
