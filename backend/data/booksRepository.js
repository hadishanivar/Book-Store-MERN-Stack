import { Book } from '../models/bookModel.js';

// ---------------------------------------------------------------------------
// Data access layer for books.
//
// The real MongoDB database is used whenever the mongoose connection is up.
// If no database is reachable (e.g. the MongoDB server is not running), the
// app falls back to this small in-memory store so the UI stays usable and the
// server does not crash. The in-memory store is empty after every restart.
// ---------------------------------------------------------------------------

let useMemoryStore = false;
let nextId = 1;
const memoryBooks = [];

const toPlain = (doc) => (doc && typeof doc.toObject === 'function' ? doc.toObject() : doc);

const newMemoryId = () => String(nextId++);

export const seedMemoryStore = (books) => {
  books.forEach((book) => {
    memoryBooks.push({
      _id: newMemoryId(),
      ...book,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  });
};

export const enableMemoryStore = () => {
  useMemoryStore = true;
};

export const isMemoryStore = () => useMemoryStore;

export const booksRepository = {
  findAll() {
    if (useMemoryStore) {
      return [...memoryBooks].reverse();
    }
    return Book.find({}).lean().exec();
  },

  findById(id) {
    if (useMemoryStore) {
      return memoryBooks.find((book) => book._id === id) || null;
    }
    return Book.findById(id).lean().exec();
  },

  create(data) {
    if (useMemoryStore) {
      const book = {
        _id: newMemoryId(),
        ...data,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      memoryBooks.push(book);
      return book;
    }
    return Book.create(data).then(toPlain);
  },

  updateById(id, data) {
    if (useMemoryStore) {
      const book = memoryBooks.find((item) => item._id === id);
      if (!book) return null;
      Object.assign(book, data, { updatedAt: new Date() });
      return book;
    }
    return Book.findByIdAndUpdate(id, data, { new: true }).lean().exec();
  },

  deleteById(id) {
    if (useMemoryStore) {
      const index = memoryBooks.findIndex((book) => book._id === id);
      if (index === -1) return null;
      return memoryBooks.splice(index, 1)[0];
    }
    return Book.findByIdAndDelete(id).lean().exec();
  },
};
