// Server
import 'dotenv/config';
import express from 'express';
import cors from 'cors';

import routesUsers from './routes/users.js';
import routesTasks from './routes/tasks.js';
import connectDB from './connection/connectDB.js';

// Instance of express
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/users', routesUsers);
app.use('/tasks', routesTasks);

app.get('/', (req, res) => {
  res.send('Servidor funcionando :D');
});

const PORT = process.env.PORT || 3000;

// Connect database and start server
const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log('Servidor activo en el puerto ' + PORT);
    });
  } catch (e) {
    console.error('Error al iniciar el servidor:', e);
  }
};

startServer();
