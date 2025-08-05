const mongoose = require('mongoose');

const formSchema = new mongoose.Schema({
   Username: {
    type: String,
    required: true,
    trim: true
  },
  password: {
    type: String,
    required: true
  },
  Cpassword: {
    type: String,
    required: true
  },
  address: {
    type: String,
    required: false,
    trim: true
  },
  City: {
    type: String,
    required: false,
    trim: true
  },
  number: {
    type: String,
    required: false
  },
  email: {
    type: String,
    required: true,
    unique: true, // Optional but useful
    lowercase: true
  },
  LinkedIn: {
    type: String,
    required: false,
    trim: true
  }
});

module.exports = mongoose.model('FormData', formSchema);