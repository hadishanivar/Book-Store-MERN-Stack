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
  return response.status(200).send('به فروشگاه کتاب خوش آمدید');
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

  // SPA fallback for client-side routes (React Router).
  // API routes are declared before this middleware, so real API calls are
  // already handled; anything left over (e.g. /books/details/:id) gets the SPA.
  app.get(/^\/(?!api\/).*/, (request, response) => {
    return response.sendFile(path.join(frontendDist, 'index.html'));
  });
}

const startServer = () => {
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`سرور روی پورت ${PORT} در حال اجراست`);
    console.log(
      `دیتابیس: ${isMemoryStore() ? 'حافظه‌ی موقت (MongoDB در دسترس نیست)' : mongoDBURL}`
    );
  });
};

const startWithMemoryStore = (reason) => {
  console.log(`دیتابیس MongoDB در دسترس نیست (${reason})`);
  console.log('اجرای برنامه با حافظه‌ی موقت (in-memory)');
  enableMemoryStore();
  seedMemoryStore([
    { title: 'صد سال تنهایی', author: 'گابریل گارسیا مارکز', publishYear: 1967 },
    { title: 'کیمیاگر', author: 'پائولو کوئیلو', publishYear: 1988 },
    { title: 'بوف کور', author: 'صادق هدایت', publishYear: 1937 },
    { title: 'کلیدر', author: 'محمود دولت‌آبادی', publishYear: 1984 },
    { title: 'سووشون', author: 'سیمین دانشور', publishYear: 1969 },
    { title: 'ملت عشق', author: 'الیف شافاک', publishYear: 2009 },
  ]);
  startServer();
};

mongoose
  .connect(mongoDBURL, { serverSelectionTimeoutMS: 5000 })
  .then(() => {
    console.log('اتصال به دیتابیس برقرار شد');
    startServer();
  })
  .catch((error) => {
    startWithMemoryStore(error.message);
  });
