require('dotenv').config();
const express = require('express');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const connectDB = require('./config/db');
const { errorHandler } = require('./middleware/error');

connectDB();
const app = express();

app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));
app.use(express.json({ limit: '10mb' }));
// Global rate limit — relaxed for dev; tighten in production
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: process.env.NODE_ENV === 'production' ? 100 : 1000,
  message: 'Too many requests, please try again later.',
  skip: (req) => req.path.startsWith('/api/pdf'), // PDF has its own limit below
});
const pdfLimiter = rateLimit({ windowMs: 60 * 1000, max: 20, message: 'PDF rate limit exceeded' });

app.use(limiter);
app.use('/api/pdf', pdfLimiter);

app.use('/api/auth', require('./routes/auth'));
app.use('/api/resumes', require('./routes/resume'));
app.use('/api/ai', require('./routes/ai'));
app.use('/api/pdf', require('./routes/pdf'));

app.get('/health', (_, res) => res.json({ status: 'ok', timestamp: new Date() }));
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
