import { API_BASE } from '../config';
import { useState } from 'react';
import BackButton from '../components/BackButton';
import Spinner from '../components/Spinner';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useSnackbar } from 'notistack';

const CreateBooks = () => {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [publishYear, setPublishYear] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();

  const handleSaveBook = () => {
    if (!title.trim() || !author.trim() || !publishYear) {
      enqueueSnackbar('لطفاً همه‌ی فیلدهای لازم را پر کنید', {
        variant: 'warning',
      });
      return;
    }

    const data = {
      title: title.trim(),
      author: author.trim(),
      publishYear,
    };
    setLoading(true);
    axios
      .post(`${API_BASE}/books`, data)
      .then(() => {
        setLoading(false);
        enqueueSnackbar('کتاب با موفقیت ایجاد شد', { variant: 'success' });
        navigate('/');
      })
      .catch((error) => {
        setLoading(false);
        enqueueSnackbar('خطا در ایجاد کتاب', { variant: 'error' });
        console.log(error);
      });
  };

  return (
    <div className='p-4 max-w-3xl mx-auto'>
      <BackButton />
      <h1 className='text-3xl font-bold my-4'>ایجاد کتاب</h1>
      {loading ? <Spinner /> : ''}

      <div className='flex flex-col border-2 border-sky-400 rounded-xl w-full p-6 mx-auto bg-white'>
        <div className='my-4'>
          <label className='block text-lg mb-2 text-gray-600'>عنوان</label>
          <input
            type='text'
            value={title}
            placeholder='مثلاً: صد سال تنهایی'
            onChange={(e) => setTitle(e.target.value)}
            className='border-2 border-gray-300 focus:border-sky-500 focus:outline-none px-4 py-2 w-full rounded-lg'
          />
        </div>

        <div className='my-4'>
          <label className='block text-lg mb-2 text-gray-600'>نویسنده</label>
          <input
            type='text'
            value={author}
            placeholder='مثلاً: گابریل گارسیا مارکز'
            onChange={(e) => setAuthor(e.target.value)}
            className='border-2 border-gray-300 focus:border-sky-500 focus:outline-none px-4 py-2 w-full rounded-lg'
          />
        </div>

        <div className='my-4'>
          <label className='block text-lg mb-2 text-gray-600'>سال انتشار</label>
          <input
            type='number'
            value={publishYear}
            placeholder='مثلاً: 1346'
            onChange={(e) => setPublishYear(e.target.value)}
            className='border-2 border-gray-300 focus:border-sky-500 focus:outline-none px-4 py-2 w-full rounded-lg'
          />
        </div>

        <button
          className='p-3 mt-4 bg-sky-600 hover:bg-sky-700 text-white rounded-lg transition'
          onClick={handleSaveBook}
        >
          ذخیره
        </button>
      </div>
    </div>
  );
};

export default CreateBooks;
