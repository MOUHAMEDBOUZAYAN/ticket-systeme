const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    maxlength: 50
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true,
    maxlength: 100
  },
  password: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: ['user', 'support', 'admin'],
    default: 'user'
  }
}, {
  timestamps: true // Crée automatiquement created_at et updated_at
});

// Exclure le password lors de la conversion en JSON
userSchema.methods.toJSON = function() {
  const obj = this.toObject();
  delete obj.password;
  return obj;
};

module.exports = mongoose.model('User', userSchema);

