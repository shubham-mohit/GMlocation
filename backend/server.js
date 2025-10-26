const express = require('express');
const connectDB = require('./db');
const dotenv = require('dotenv');
const http = require('http');
const config = dotenv.config({ quiet: true }).parsed;
const router = require('./src/route/router');
const socketIO = require('socket.io');
const { Server } = require('socket.io');
const consumer = require('./consumer');

const app = express();
const server = http.createServer(app);

// Connect to the database
connectDB();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Use the router
app.use('/', router);

const io = new Server(server, { cors: { origin: '*' } });

io.on('connection', (socket) => {
  console.log('New client connected');

  socket.on('disconnect', () => {
    console.log('Client disconnected');
  });
});

server.listen(config.PORT, () => {
  console.log(`Server is running on port ${config.PORT}`);
});
