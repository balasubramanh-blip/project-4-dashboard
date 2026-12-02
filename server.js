require('dotenv').config();
const express = require('express');
const path = require('path');

const app = express();

// Environment Variables (Rubric: Environment Variable Setup)
const PORT = process.env.PORT || 3000;
const APP_TITLE = process.env.APP_TITLE || 'Project 4 Live Dashboard';
const ENVIRONMENT = process.env.NODE_ENV || 'development';

// Middleware: Parse incoming JSON payloads
app.use(express.json());

// Middleware: Simple timestamped request logger
app.use((req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.url}`);
  next();
});

// Serve static front-end files from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// In-memory data store (replaces mock API)
let items = [
  { id: 1, title: 'Configure Express Server', category: 'Backend', status: 'Completed' },
  { id: 2, title: 'Integrate Environment Variables', category: 'DevOps', status: 'In Progress' },
  { id: 3, title: 'Deploy to Cloud Platform', category: 'Cloud', status: 'Pending' }
];

// GET /api/config - Exposes non-sensitive environment configuration to the front-end
app.get('/api/config', (req, res) => {
  res.status(200).json({
    appTitle: APP_TITLE,
    environment: ENVIRONMENT
  });
});

// GET /api/items - Retrieve all dashboard items
app.get('/api/items', (req, res) => {
  res.status(200).json({
    success: true,
    count: items.length,
    data: items
  });
});

// POST /api/items - Create a new dashboard item
app.post('/api/items', (req, res) => {
  const { title, category, status } = req.body;

  if (!title || !category) {
    return res.status(400).json({
      success: false,
      error: 'Both "title" and "category" are required.'
    });
  }

  const newItem = {
    id: items.length > 0 ? items[items.length - 1].id + 1 : 1,
    title: title.trim(),
    category: category.trim(),
    status: status || 'Pending'
  };

  items.push(newItem);

  res.status(201).json({
    success: true,
    data: newItem
  });
});

app.listen(PORT, () => {
  console.log(`Server running in ${ENVIRONMENT} mode on port ${PORT}`);
});
