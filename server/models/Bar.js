const mongoose = require('mongoose');
const BarSchema = new mongoose.Schema({
  name: String,
  attendees: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }]
});
module.exports = mongoose.model('Bar', BarSchema);
