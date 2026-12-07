import { AiOutlineClose } from 'react-icons/ai';
import { PiBookOpenTextLight } from 'react-icons/pi';
import { BiUserCircle } from 'react-icons/bi';

const BookModal = ({ book, onClose }) => {
  return (
    <div
      className='fixed bg-black bg-opacity-60 top-0 left-0 right-0 bottom-0 z-50 flex justify-center items-center p-4'
      onClick={onClose}
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className='w-[600px] max-w-full min-h-[400px] bg-white rounded-xl p-6 flex flex-col relative text-right'
      >
        <AiOutlineClose
          title='بستن'
          className='absolute left-6 top-6 text-3xl text-red-600 cursor-pointer'
          onClick={onClose}
        />

        <div className='flex items-center gap-x-2'>
          <PiBookOpenTextLight className='text-red-400 text-2xl' />
          <h2 className='text-xl font-bold'>{book.title}</h2>
          <h2 className='mr-auto px-3 py-1 bg-red-100 text-red-700 text-sm rounded-lg'>
            {book.publishYear}
          </h2>
        </div>

        <div className='flex justify-start items-center gap-x-2 mt-2'>
          <BiUserCircle className='text-red-300 text-2xl' />
          <h2 className='text-gray-600'>نویسنده: {book.author}</h2>
        </div>

        <div className='mt-4 text-sm text-gray-400 break-all'>
          شناسه: {book._id}
        </div>

        <hr className='my-4 border-gray-200' />

        <h3 className='font-bold mb-2'>درباره‌ی این کتاب</h3>
        <p className='text-gray-600 leading-8 text-justify'>
          این کتاب نوشته‌ی <span className='font-semibold'>{book.author}</span>{' '}
          است و در سال {book.publishYear} منتشر شده است. این بخش محل نمایش
          توضیحات، خلاصه یا نقد کتاب است — می‌توانید بعداً آن را به فیلد توضیحات
          در دیتابیس وصل کنید.
        </p>
      </div>
    </div>
  );
};

export default BookModal;
