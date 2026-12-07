import express from 'express';
import { booksRepository as books } from '../data/booksRepository.js';

const router = express.Router();

// Route for Save a new Book
router.post('/', async (request, response) => {
  try {
    if (
      !request.body.title ||
      !request.body.author ||
      !request.body.publishYear
    ) {
      return response.status(400).send({
        message: 'همه‌ی فیلدهای لازم را بفرستید: عنوان، نویسنده، سال انتشار',
      });
    }
    const newBook = {
      title: request.body.title,
      author: request.body.author,
      publishYear: request.body.publishYear,
    };

    const book = await books.create(newBook);

    return response.status(201).send(book);
  } catch (error) {
    console.log(error.message);
    response.status(500).send({ message: error.message });
  }
});

// Route for Get All Books from database
router.get('/', async (request, response) => {
  try {
    const allBooks = await books.findAll();

    return response.status(200).json({
      count: allBooks.length,
      data: allBooks,
    });
  } catch (error) {
    console.log(error.message);
    response.status(500).send({ message: error.message });
  }
});

// Route for Get One Book from database by id
router.get('/:id', async (request, response) => {
  try {
    const { id } = request.params;

    const book = await books.findById(id);

    return response.status(200).json(book);
  } catch (error) {
    console.log(error.message);
    response.status(500).send({ message: error.message });
  }
});

// Route for Update a Book
router.put('/:id', async (request, response) => {
  try {
    if (
      !request.body.title ||
      !request.body.author ||
      !request.body.publishYear
    ) {
      return response.status(400).send({
        message: 'همه‌ی فیلدهای لازم را بفرستید: عنوان، نویسنده، سال انتشار',
      });
    }

    const { id } = request.params;

    const result = await books.updateById(id, request.body);

    if (!result) {
      return response.status(404).json({ message: 'کتاب پیدا نشد' });
    }

    return response.status(200).send({ message: 'کتاب با موفقیت ویرایش شد' });
  } catch (error) {
    console.log(error.message);
    response.status(500).send({ message: error.message });
  }
});

// Route for Delete a book
router.delete('/:id', async (request, response) => {
  try {
    const { id } = request.params;

    const result = await books.deleteById(id);

    if (!result) {
      return response.status(404).json({ message: 'کتاب پیدا نشد' });
    }

    return response.status(200).send({ message: 'کتاب با موفقیت حذف شد' });
  } catch (error) {
    console.log(error.message);
    response.status(500).send({ message: error.message });
  }
});

export default router;
