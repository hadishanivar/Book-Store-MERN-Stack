import { Link } from 'react-router-dom';
import { AiOutlineEdit } from 'react-icons/ai';
import { BsInfoCircle } from 'react-icons/bs';
import { MdOutlineDelete } from 'react-icons/md';

const BooksTable = ({ books }) => {
  if (books.length === 0) {
    return (
      <p className='text-center text-gray-500 my-10'>
        هنوز کتابی ثبت نشده است.
      </p>
    );
  }

  return (
    <div className='overflow-x-auto'>
      <table className='w-full border-separate border-spacing-2'>
        <thead>
          <tr>
            <th className='border border-slate-400 rounded-md p-2'>ردیف</th>
            <th className='border border-slate-400 rounded-md p-2'>عنوان</th>
            <th className='border border-slate-400 rounded-md p-2 max-md:hidden'>
              نویسنده
            </th>
            <th className='border border-slate-400 rounded-md p-2 max-md:hidden'>
              سال انتشار
            </th>
            <th className='border border-slate-400 rounded-md p-2'>عملیات</th>
          </tr>
        </thead>
        <tbody>
          {books.map((book, index) => (
            <tr key={book._id} className='h-10 hover:bg-sky-50'>
              <td className='border border-slate-300 rounded-md text-center'>
                {index + 1}
              </td>
              <td className='border border-slate-300 rounded-md text-center'>
                {book.title}
              </td>
              <td className='border border-slate-300 rounded-md text-center max-md:hidden'>
                {book.author}
              </td>
              <td className='border border-slate-300 rounded-md text-center max-md:hidden'>
                {book.publishYear}
              </td>
              <td className='border border-slate-300 rounded-md text-center'>
                <div className='flex justify-center gap-x-4'>
                  <Link to={`/books/details/${book._id}`} title='جزئیات کتاب'>
                    <BsInfoCircle className='text-2xl text-green-800' />
                  </Link>
                  <Link to={`/books/edit/${book._id}`} title='ویرایش کتاب'>
                    <AiOutlineEdit className='text-2xl text-yellow-600' />
                  </Link>
                  <Link to={`/books/delete/${book._id}`} title='حذف کتاب'>
                    <MdOutlineDelete className='text-2xl text-red-600' />
                  </Link>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default BooksTable;
