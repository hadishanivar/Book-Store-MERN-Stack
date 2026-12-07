import { API_BASE } from '../config';
import { useEffect, useState } from 'react';
import axios from 'axios';
import Spinner from '../components/Spinner';
import { Link } from 'react-router-dom';
import { MdOutlineAddBox } from 'react-icons/md';
import BooksTable from '../components/home/BooksTable';
import BooksCard from '../components/home/BooksCard';

const Home = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showType, setShowType] = useState('table');

  useEffect(() => {
    setLoading(true);
    axios
      .get(`${API_BASE}/books`)
      .then((response) => {
        setBooks(response.data.data);
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
      });
  }, []);

  return (
    <div className='p-4 max-w-7xl mx-auto'>
      <div className='flex justify-center items-center gap-x-4'>
        <button
          className={`px-4 py-1 rounded-lg transition ${
            showType === 'table'
              ? 'bg-sky-600 text-white'
              : 'bg-sky-200 hover:bg-sky-300'
          }`}
          onClick={() => setShowType('table')}
        >
          جدول
        </button>
        <button
          className={`px-4 py-1 rounded-lg transition ${
            showType === 'card'
              ? 'bg-sky-600 text-white'
              : 'bg-sky-200 hover:bg-sky-300'
          }`}
          onClick={() => setShowType('card')}
        >
          کارت
        </button>
      </div>

      <div className='flex justify-between items-center my-8'>
        <div>
          <h1 className='text-3xl font-bold'>فهرست کتاب‌ها</h1>
          <p className='text-gray-500 mt-2 text-sm'>
            {books.length} کتاب در فروشگاه ثبت شده است
          </p>
        </div>
        <Link
          to='/books/create'
          title='افزودن کتاب جدید'
          className='flex items-center gap-x-2 bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 rounded-lg transition'
        >
          <MdOutlineAddBox className='text-2xl' />
          <span>افزودن کتاب</span>
        </Link>
      </div>

      {loading ? (
        <Spinner />
      ) : showType === 'table' ? (
        <BooksTable books={books} />
      ) : (
        <BooksCard books={books} />
      )}
    </div>
  );
};

export default Home;
