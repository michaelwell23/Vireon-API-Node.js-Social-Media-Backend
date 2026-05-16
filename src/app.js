require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const errorMiddleware = require('./shared/middlewares/error.middleware');
const routes = require('./routes');

const app = express();

app.use(express.json());
app.use(cors());

app.use(routes);
app.use(errorMiddleware);

app.use((req, res, next) => {
  req.io = app.get('io');
  next();
});

app.use(
  '/files',
  express.static(path.resolve(__dirname, '..', 'uploads', 'resized')),
);

module.exports = app;
