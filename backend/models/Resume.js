const mongoose = require('mongoose');

const resumeSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: {
    type: String,
    default: "My Resume"
  },
  personalDetails: {
    name: String,
    email: String,
    phone: String,
    address: String,
    linkedIn: String,
    summary: String
  },
  education: [{
    institution: String,
    degree: String,
    startYear: String,
    endYear: String,
    description: String
  }],
  experience: [{
    company: String,
    role: String,
    startDate: String,
    endDate: String,
    description: String
  }],
  skills: [String],
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

resumeSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Resume', resumeSchema);