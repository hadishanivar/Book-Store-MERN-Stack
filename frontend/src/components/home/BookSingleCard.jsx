import { Link } from 'react-router-dom';
import { PiBookOpenTextLight } from 'react-icons/pi';
import { BiUserCircle, BiShow } from 'react-icons/bi';
import { AiOutlineEdit } from 'react-icons/ai';
import { BsInfoCircle } from 'react-icons/bs';
import { MdOutlineDelete } from 'react-icons/md';
import { useState } from 'react';
import BookModal from './BookModal';

const BookSingleCard = ({ book }) => {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className='border-2 border-gray-300 rounded-lg px-4 py-6 m-4 relative bg-white hover:shadow-xl hover:border-sky-400 transition'>
      <h2 className='absolute top-3 left-3 px-3 py-1 bg-red-100 text-red-700 text-sm rounded-lg'>
        {book.publishYear}
      </h2>

      <div className='flex justify-start items-center gap-x-2 mt-6'>
        <PiBookOpenTextLight className='text-red-300 text-2xl shrink-0' />
        <h2 className='my-1 font-bold text-lg'>{book.title}</h2>
      </div>
      <div className='flex justify-start items-center gap-x-2'>
        <BiUserCircle className='text-red-300 text-2xl shrink-0' />
        <h2 className='my-1 text-gray-600'>{book.author}</h2>
      </div>
      <h4 className='my-2 text-gray-400 text-xs break-all'>شناسه: {book._id}</h4>

      <div className='flex justify-between items-center gap-x-2 mt-4 pt-4 border-t border-gray-100'>
        <BiShow
          title='نمایش اطلاعات'
          className='text-3xl text-blue-800 hover:text-black cursor-pointer'
          onClick={() => setShowModal(true)}
        />
        <Link to={`/books/details/${book._id}`} title='جزئیات کتاب'>
          <BsInfoCircle className='text-2xl text-green-800 hover:text-black' />
        </Link>
        <Link to={`/books/edit/${book._id}`} title='ویرایش کتاب'>
          <AiOutlineEdit className='text-2xl text-yellow-600 hover:text-black' />
        </Link>
        <Link to={`/books/delete/${book._id}`} title='حذف کتاب'>
          <MdOutlineDelete className='text-2xl text-red-600 hover:text-black' />
        </Link>
      </div>

      {showModal && (
        <BookModal book={book} onClose={() => setShowModal(false)} />
      )}
    </div>
  );
};

export default BookSingleCard;
