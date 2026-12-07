import { API_BASE } from '../config';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import BackButton from '../components/BackButton';
import Spinner from '../components/Spinner';

const dateFormatter = new Intl.DateTimeFormat('fa-IR', {
  dateStyle: 'full',
  timeStyle: 'short',
});

const formatDate = (value) => {
  if (!value) return '—';
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? '—' : dateFormatter.format(date);
};

const ShowBook = () => {
  const [book, setBook] = useState({});
  const [loading, setLoading] = useState(false);
  const { id } = useParams();

  useEffect(() => {
    setLoading(true);
    axios
      .get(`${API_BASE}/books/${id}`)
      .then((response) => {
        setBook(response.data || {});
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
      });
  }, [id]);

  const rows = [
    { label: 'شناسه', value: book._id },
    { label: 'عنوان', value: book.title },
    { label: 'نویسنده', value: book.author },
    { label: 'سال انتشار', value: book.publishYear },
    { label: 'زمان ایجاد', value: formatDate(book.createdAt) },
    { label: 'آخرین ویرایش', value: formatDate(book.updatedAt) },
  ];

  return (
    <div className='p-4 max-w-3xl mx-auto'>
      <BackButton />
      <h1 className='text-3xl font-bold my-4'>جزئیات کتاب</h1>

      {loading ? (
        <Spinner />
      ) : (
        <div className='flex flex-col border-2 border-sky-400 rounded-xl w-full p-6 bg-white'>
          {rows.map((row) => (
            <div
              key={row.label}
              className='flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 border-b border-gray-100 py-3 last:border-0'
            >
              <span className='text-lg text-gray-500 sm:w-40 shrink-0'>
                {row.label}
              </span>
              <span className='break-all'>
                {row.value === undefined || row.value === null || row.value === ''
                  ? '—'
                  : row.value}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ShowBook;
