const mongoose = require('mongoose');
const { v4: uuidv4 } = require('uuid');

const resumeSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, default: 'Untitled Resume' },
  publicId: { type: String, default: uuidv4, unique: true },
  isPublic: { type: Boolean, default: false },
  template: { type: String, default: 'modernPro' },
  themeColor: { type: String, default: '#6366f1' },
  personalInfo: {
    firstName: String, lastName: String, email: String, phone: String,
    location: String, website: String, linkedin: String, summary: String,
  },
  education: [{
    school: String, degree: String, field: String,
    startDate: String, endDate: String, gpa: String, description: String, bullets: [String],
  }],
  experience: [{
    company: String, position: String, location: String,
    startDate: String, endDate: String, current: Boolean, description: String, bullets: [String],
  }],
  skills: [{
    category: String, items: [String],
  }],
  projects: [{
    name: String, description: String, bullets: [String], technologies: [String],
    link: String, github: String, startDate: String, endDate: String,
  }],
  certifications: [{
    name: String, issuer: String, issueDate: String,
    expiryDate: String, credentialId: String, url: String, description: String, bullets: [String],
  }],
  achievements: [{
    title: String, description: String, bullets: [String], date: String, issuer: String,
  }],
  languages: [{
    language: String, proficiency: String,
  }],
  atsScore: { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('Resume', resumeSchema);
