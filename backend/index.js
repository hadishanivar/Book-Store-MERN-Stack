import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import express from 'express';
import { PORT, mongoDBURL } from './config.js';
import mongoose from 'mongoose';
import booksRoute from './routes/booksRoute.js';
import cors from 'cors';
import {
  enableMemoryStore,
  isMemoryStore,
  seedMemoryStore,
} from './data/booksRepository.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Middleware for parsing request body
app.use(express.json());

// Middleware for handling CORS POLICY
// Option 1: Allow All Origins with Default of cors(*)
app.use(cors());
// Option 2: Allow Custom Origins
// app.use(
//   cors({
//     origin: 'http://localhost:3000',
//     methods: ['GET', 'POST', 'PUT', 'DELETE'],
//     allowedHeaders: ['Content-Type'],
//   })
// );

app.get('/', (request, response) => {
  return response.status(200).send('Welcome To MERN Stack Tutorial');
});

app.get('/api/health', (request, response) => {
  return response.status(200).json({
    status: 'ok',
    database: isMemoryStore() ? 'in-memory' : 'mongodb',
  });
});

app.use('/books', booksRoute);

// In production the built React app (frontend/dist) is served by this server
const frontendDist = path.join(__dirname, '..', 'frontend', 'dist');
if (fs.existsSync(frontendDist)) {
  app.use(express.static(frontendDist));

  // SPA fallback for client-side routes (React Router)
  app.get(/^(?!\/books|\/api).*$/, (request, response) => {
    return response.sendFile(path.join(frontendDist, 'index.html'));
  });
}

const startServer = () => {
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`App is listening to port: ${PORT}`);
    console.log(
      `Database: ${isMemoryStore() ? 'in-memory (MongoDB unavailable)' : mongoDBURL}`
    );
  });
};

const startWithMemoryStore = (reason) => {
  console.log(`MongoDB unavailable (${reason}).`);
  console.log('Starting with the in-memory data store instead.');
  enableMemoryStore();
  seedMemoryStore([
    { title: 'The 48 Laws of Power', author: 'Robert Greene', publishYear: 1998 },
    { title: 'Atomic Habits', author: 'James Clear', publishYear: 2018 },
    { title: 'The Psychology of Money', author: 'Morgan Housel', publishYear: 2020 },
    { title: 'Rich Dad Poor Dad', author: 'Robert T. Kiyosaki', publishYear: 1997 },
    { title: 'Sapiens', author: 'Yuval Noah Harari', publishYear: 2011 },
  ]);
  startServer();
};

mongoose
  .connect(mongoDBURL, { serverSelectionTimeoutMS: 5000 })
  .then(() => {
    console.log('App connected to database');
    startServer();
  })
  .catch((error) => {
    startWithMemoryStore(error.message);
  });
