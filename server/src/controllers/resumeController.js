const Resume = require('../models/Resume');
const User = require('../models/User');

const createResume = async (req, res, next) => {
  try {
    const resume = await Resume.create({ userId: req.user._id, ...req.body });
    await User.findByIdAndUpdate(req.user._id, { $push: { resumes: resume._id } });
    res.status(201).json(resume);
  } catch (err) { next(err); }
};

const getResumes = async (req, res, next) => {
  try {
    const resumes = await Resume.find({ userId: req.user._id }).sort('-updatedAt');
    res.json(resumes);
  } catch (err) { next(err); }
};

const getResume = async (req, res, next) => {
  try {
    const resume = await Resume.findOne({ _id: req.params.id, userId: req.user._id });
    if (!resume) return res.status(404).json({ message: 'Resume not found' });
    res.json(resume);
  } catch (err) { next(err); }
};

const updateResume = async (req, res, next) => {
  try {
    const resume = await Resume.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      { ...req.body, updatedAt: Date.now() },
      { new: true, runValidators: true }
    );
    if (!resume) return res.status(404).json({ message: 'Resume not found' });
    res.json(resume);
  } catch (err) { next(err); }
};

const deleteResume = async (req, res, next) => {
  try {
    const resume = await Resume.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
    if (!resume) return res.status(404).json({ message: 'Resume not found' });
    await User.findByIdAndUpdate(req.user._id, { $pull: { resumes: resume._id } });
    res.json({ message: 'Resume deleted' });
  } catch (err) { next(err); }
};

const getPublicResume = async (req, res, next) => {
  try {
    const resume = await Resume.findOne({ publicId: req.params.publicId, isPublic: true });
    if (!resume) return res.status(404).json({ message: 'Resume not found or not public' });
    res.json(resume);
  } catch (err) { next(err); }
};

const togglePublic = async (req, res, next) => {
  try {
    const resume = await Resume.findOne({ _id: req.params.id, userId: req.user._id });
    if (!resume) return res.status(404).json({ message: 'Resume not found' });
    resume.isPublic = !resume.isPublic;
    await resume.save();
    res.json({ isPublic: resume.isPublic, publicId: resume.publicId });
  } catch (err) { next(err); }
};

module.exports = { createResume, getResumes, getResume, updateResume, deleteResume, getPublicResume, togglePublic };
