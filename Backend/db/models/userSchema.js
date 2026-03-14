const mongoose = require('mongoose');

const userSchema = mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, trim: true },
  password: { type: String, required: true },
  role: { type: String, default: 'USER', enum: ['USER'] },
});

const User = mongoose.model('User', userSchema);

module.exports = User;
